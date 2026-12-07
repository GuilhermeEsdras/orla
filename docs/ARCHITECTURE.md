# Arquitetura Técnica — ORLA

Este documento detalha a arquitetura de engenharia, o pipeline de renderização WebGL/PBR, o sistema de físicas de partículas e o modelo híbrido SSR + módulos ES nativos adotados no projeto **ORLA**, mantido pela [Esdras Tech Solutions](https://esdras.tech).

---

## 1. Visão Geral Híbrida (SSR + Módulos ES Independentes)

O ORLA separa explicitamente **entrega semântica inicial (SSR)** de **renderização 3D e coreografia em tempo real (client-side)**:

```mermaid
flowchart TB
    subgraph Server["SSR / Edge (TanStack Start + Nitro)"]
        ServerEntry["src/server.ts\nCaptura de erro SSR + fallback HTML"]
        StartMW["src/start.ts\nMiddleware de erro + CSRF"]
        Root["src/routes/__root.tsx\nShell HTML, fontes Fontsource e CSS"]
        Index["src/routes/index.tsx\nMarcação semântica, SEO e atributos [data-livre]"]
        ServerEntry --> StartMW --> Root --> Index
    end

    subgraph SSOT["Fonte Única de Verdade"]
        Sabores["src/sabores.js\nEMPRESA, SABORES, TEXTOS, IMG (33 WebPs)"]
    end

    subgraph Client["Motor Interativo Client-Side (Dynamic Import)"]
        Main["src/main.js\nOrquestração, GSAP, Onda Líquida, A11y"]
        Rotulo["src/rotulo.js\nCanvas 2D 2048×1024 + metalnessMap"]
        Lata["src/lata.js\nThree.js PBR, PMREM Studio, Projeção 3D→2D"]
        Frutas["src/frutas.js\n3 Camadas Parallax, Repulsão, Solver AABB"]
        Bolhas["src/bolhas.js\nPRNG Mulberry32 + CSS Custom Properties"]
        Main --> Rotulo --> Lata
        Main --> Frutas
        Main --> Bolhas
        Lata -. "caixaTexto() / caixaLata()" .-> Frutas
    end

    Index -->|"useEffect -> import('../main.js')"| Main
    Sabores --> Index
    Sabores --> Main
    Sabores --> Rotulo
    Sabores --> Frutas
```

### Por que essa fronteira existe?

1. **First Contentful Paint (FCP) e SEO imediatos**: o HTML chega completo do servidor com tipografia, textos, links de conversão e estrutura acessível antes mesmo do bundle WebGL ser baixado.
2. **Zero acoplamento de render loop ao React**: Three.js e GSAP operam diretamente sobre o DOM e o contexto WebGL via `gsap.ticker`, evitando re-renderizações de Virtual DOM a 60–120 FPS.
3. **Teardown determinístico**: `iniciar()` retorna `destruir()`, encerrando `AbortController`, `IntersectionObserver`, `gsap.ticker`, timers e recursos WebGL (`.dispose()`) com segurança em React 19 StrictMode.

---

## 2. Pipeline 3D Procedural (`src/lata.js` + `src/rotulo.js`)

Nenhum arquivo `.glb` ou `.hdr` externo é baixado. Toda a malha metálica, iluminação de estúdio e rótulo PBR são gerados em memória no cliente:

```mermaid
flowchart LR
    WebP["Artwork WebP\n(rotulo-*.webp)"] --> C2D["Canvas 2D Albedo\n2048×1024 + Vinheta + Tipografia"]
    C2D --> TexMap["CanvasTexture\n(sRGB · anisotropy 8)"]
    C2D --> CMetal["Canvas 2D Metalness\nFundo #5a5a5a · Texto #1c1c1c"]
    CMetal --> TexMetal["CanvasTexture\n(metalnessMap)"]

    TexMap --> MatCorpo["MeshStandardMaterial\nCorpo da Lata"]
    TexMetal --> MatCorpo

    PMREM["PMREMGenerator\nDomo + 4 Softboxes + Zenital"] --> Env["scene.environment"]
    AluTex["Canvas 512×512\nAlumínio Escovado"] --> MatAlu["MeshStandardMaterial\nTampa · Fundo · Rebite"]

    Env --> Renderer["WebGLRenderer\nACESFilmic · DPR Adaptativo"]
    MatCorpo --> Renderer
    MatAlu --> Renderer
```

### 2.1 Compensação de Aspecto Cilíndrico (`SX`)

O corpo cilíndrico tem raio `r = 0.33` e altura `h = 0.89`, resultando em uma superfície planificada de `2πr × h ≈ 2.073 × 0.89` (razão `≈ 2.33:1`). Como a textura Canvas 2D é `2048×1024` (razão `2:1`), renderizar tipografia diretamente causaria estiramento horizontal. O fator:

$$
S_X = \frac{h / H}{(2\pi r) / W} = \frac{0.89 / 1024}{(2\pi \cdot 0.33) / 2048} \approx 0.858
$$

comprime o eixo X via `ctx.setTransform(SX, 0, 0, 1, cx * (1 - SX), 0)` antes de desenhar o selo, a marca e o nome do sabor, garantindo proporção tipográfica exata sobre a curvatura do cilindro.

### 2.2 Hierarquia de 5 Grupos de Transformação

```text
Scene
 └── flutua      (offset horizontal [data-livre] + flutuação senoidal + mergulho)
      └── cursor (yaw/pitch suavizado seguindo o ponteiro ou órbita idle)
           └── inclina (rotação editorial fixa de -25° no eixo Z + tombo na troca)
                └── gira (giro de entrada + arraste elástico por mouse/teclado)
                     └── lata (escala uniforme + squash-and-stretch na aterrissagem)
```

Separar cada responsabilidade em um `THREE.Group` dedicado evita interferência entre eixos (gimbal lock) e permite combinar GSAP timelines com interação de ponteiro em tempo real.

---

## 3. Layout Consciente de Colisão (`[data-livre]` + Solver AABB)

Em páginas com 3D em tela cheia, um desafio clássico é impedir que a lata ou partículas cubram títulos, botões ou o seletor de sabores em resoluções variadas (notebooks 1366×768 até ultrawide).

O ORLA resolve isso em duas camadas coordenadas:

1. **Enquadramento da lata (`enquadrar` em `src/lata.js`)**:
   - Consulta todos os elementos marcados com `data-livre` dentro da faixa vertical útil (`8%` a `92%` do palco).
   - Calcula o corredor central disponível entre a borda direita da coluna esquerda (`limiteEsq`) e a borda esquerda da coluna direita (`limiteDir`).
   - Desloca o grupo `flutua` para o centro exato desse corredor e, se o vão for menor que a projeção da lata, recua a câmera proporcionalmente (`k ∈ [0.55, 1]`).

2. **Desvio das frutas (`desviar` em `src/frutas.js`)**:
   - Coleta os `DOMRect` de todos os elementos `[data-livre]` somados à projeção 3D→2D do rótulo da lata (`lata.caixaTexto()` via `Vector3.project(camera)`).
   - Para cada fruta das camadas `frente` e `fundo`, executa até 4 iterações de resolução AABB: ao detectar sobreposição, calcula os 4 vetores mínimos de escape (`esquerda`, `direita`, `cima`, `baixo`) e aplica o deslocamento de menor magnitude.

---

## 4. Transição Sincronizada de Sabor

Ao selecionar um novo sabor (clique, setas direcionais ou teclas `1`, `2`, `3`), quatro trilhas assíncronas são disparadas em paralelo e sincronizadas via `Promise.all`:

```mermaid
sequenceDiagram
    participant U as Usuário
    participant M as main.js
    participant L as lata.js (3D)
    participant O as Onda Líquida (SVG/CSS)
    participant F as frutas.js

    U->>M: Seleciona sabor (clique / 1-2-3 / setas)
    M->>M: Splash tátil + Atualiza CTA WhatsApp + Destaque
    par Coreografia paralela
        M->>L: trocar(indice, corContorno)
        Note over L: Antecipação -> Mergulho -> Troca textura -> Retorno back.out -> Squash & Stretch
    and
        M->>O: animarOndaLiquida(sabor) (+300ms)
        Note over O: 32 pontos senoidais -> clip-path polygon + linha SVG sincronizada
    and
        M->>F: trocar(sabor)
        Note over F: Queda escalonada -> Pré-carregamento -> Solver AABB -> Subida elástica
    end
    M->>F: desviar() (ajuste fino pós-transição)
```

---

## 5. Performance, Acessibilidade e Degradação Graciosa

- **DPR Adaptativo**: a cada janela de 2 segundos, `lata.js` mede o FPS efetivo; se cair abaixo de 40 FPS em telas HiDPI, reduz gradualmente o `devicePixelRatio` em passos de `0.25` até `1.0`.
- **Pausa de GPU**: `visibilitychange` e `IntersectionObserver` suspendem `renderer.render()` quando a aba fica oculta ou o palco sai do viewport.
- **Fallback sem WebGL**: `suportaWebGL()` detecta contextos indisponíveis (ou falha de inicialização) e alterna automaticamente para as fotografias estáticas `lata-*.webp` com transição GSAP.
- **`prefers-reduced-motion: reduce`**: desativa bolhas contínuas, paralaxe, repulsão, mergulho 3D e onda líquida, substituindo por transições sutis de opacidade.
- **WAI-ARIA**: `role="radiogroup"` / `role="radio"` no seletor, `aria-live="polite"` no bloco de destaque, skip link (`#pular`), navegação por teclado completa e focus trap nos diálogos modais (`role="dialog"`, `aria-modal="true"`).
