<div align="center">
  <a href="https://orla-nu-coral.vercel.app">
    <img src="docs/assets/banner.png" alt="ORLA — Refrigerante botânico zero açúcar. Experiência interativa 3D em Three.js, GSAP e TanStack Start." width="100%" />
  </a>

  <p><a href="README.md">English</a> · <strong>Português (Brasil)</strong></p>

  <h1>ORLA · Experiência Interativa 3D</h1>

  <p>
    Landing page editorial com lata 3D procedural em <strong>Three.js</strong>, coreografia líquida em <strong>GSAP</strong>,
    física de partículas com resolução de colisão AABB e entrega SSR em <strong>TanStack Start + Nitro</strong>.
  </p>

  <p>
    <a href="https://orla-nu-coral.vercel.app"><img alt="Demo ao Vivo" src="https://img.shields.io/badge/Demo_ao_Vivo-b8620a?style=for-the-badge" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Arquitetura" src="https://img.shields.io/badge/Arquitetura-168a52?style=for-the-badge" /></a>
    <a href="https://lab.esdras.tech"><img alt="Vitrine Lab" src="https://img.shields.io/badge/Lab-6e2494?style=for-the-badge" /></a>
  </p>

  <p>
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" />
    <img alt="Three.js WebGL" src="https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white" />
    <img alt="GSAP 3" src="https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square" />
    <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
    <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
    <img alt="Vitest 4" src="https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&logo=vitest&logoColor=white" />
    <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/License-MIT-b8620a?style=flat-square" /></a>
  </p>

  <p>
    <a href="#visão-geral"><kbd>Visão Geral</kbd></a> &nbsp;
    <a href="#engenharia-visual"><kbd>Engenharia Visual</kbd></a> &nbsp;
    <a href="#arquitetura--diagramas"><kbd>Arquitetura</kbd></a> &nbsp;
    <a href="#executando-localmente"><kbd>Rodar Localmente</kbd></a> &nbsp;
    <a href="#documentação"><kbd>Docs</kbd></a>
  </p>

  <hr />
</div>

## Visão Geral

O **ORLA** é um projeto de engenharia front-end e computação gráfica web para uma marca conceitual de refrigerante botânico zero açúcar nascida em João Pessoa (PB).

O objetivo é demonstrar que uma experiência editorial **WebGL 3D de alto impacto visual** pode coexistir com padrões sólidos de engenharia web:

- **SEO e primeiro paint instantâneo** via SSR em **TanStack Start + Nitro** hospedado na Vercel (`gru1`).
- **Zero modelos `.glb` ou `.hdr` externos** — toda a geometria da lata 350 ml, iluminação de estúdio e rótulos PBR são sintetizados proceduralmente em tempo real.
- **Loop de 60 FPS desacoplado do React** — Three.js e GSAP rodam em módulos ES independentes com teardown determinístico (`AbortController` + `.dispose()`), sem disparar re-renderizações de Virtual DOM.
- **Acessibilidade e fallback progressivo** — navegação completa por teclado, focus trap em diálogos WAI-ARIA, suporte a `prefers-reduced-motion` e fallback fotográfico automático sem WebGL.

---

## Sabores & Sistema Cromático

Cada sabor transforma em sincronia o gradiente atmosférico radial, as luzes de recorte (rim lights) da lata 3D, a cor metálica do anel lacre, o rótulo PBR e o elenco de frutas e folhas em 3 planos de profundidade:

<table>
  <thead>
    <tr>
      <th align="left">Sabor</th>
      <th align="center">Atalho</th>
      <th align="left">Atmosfera (Gradiente Radial)</th>
      <th align="center">Contorno &amp; Anel 3D</th>
      <th align="left">Assets Dedicados</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Maracujá</strong></td>
      <td align="center"><kbd>1</kbd></td>
      <td><code>#b8620a</code> → <code>#4a2204</code> → <code>#120701</code></td>
      <td align="center"><img src="docs/assets/swatch-maracuja.svg" alt="#ffb830" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td><strong>Limão &amp; Hortelã</strong></td>
      <td align="center"><kbd>2</kbd></td>
      <td><code>#168a52</code> → <code>#073d23</code> → <code>#021009</code></td>
      <td align="center"><img src="docs/assets/swatch-limao.svg" alt="#a8f56e" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td><strong>Açaí</strong></td>
      <td align="center"><kbd>3</kbd></td>
      <td><code>#6e2494</code> → <code>#2a0b3d</code> → <code>#09020f</code></td>
      <td align="center"><img src="docs/assets/swatch-acai.svg" alt="#d49bff" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
  </tbody>
</table>

---

## Engenharia Visual

<table>
  <thead>
    <tr>
      <th align="left" width="28%">Desafio Técnico</th>
      <th align="left">Como o ORLA resolve</th>
      <th align="left" width="18%">Módulo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Malha 3D leve sem <code>.glb</code></strong></td>
      <td>Sintetiza corpo cilíndrico (128 segmentos), tampa e base côncava via <code>LatheGeometry</code>, anel lacre chanfrado via <code>ExtrudeGeometry</code> e alumínio escovado procedural.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Iluminação PBR sem HDRI</strong></td>
      <td>Monta uma cena de estúdio com domo gradiente, 4 softboxes verticais e luz zenital compilados com <code>PMREMGenerator</code> + tone mapping <code>ACESFilmic</code>.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Tipografia sem distorção em cilindro</strong></td>
      <td>Compõe texturas <code>2048×1024</code> (<code>map</code> sRGB + <code>metalnessMap</code> fosco/acetinado) com compensação horizontal <code>SX ≈ 0.858</code> para proporção exata na curvatura UV.</td>
      <td><a href="src/rotulo.js"><code>src/rotulo.js</code></a></td>
    </tr>
    <tr>
      <td><strong>3D nunca cobre textos da UI</strong></td>
      <td>Lê caixas <code>[data-livre]</code> do DOM para centralizar a lata no vão livre e usa solver AABB iterativo + projeção 3D→2D (<code>Vector3.project</code>) para afastar frutas do texto e do rótulo.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/frutas.js"><code>src/frutas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Transição líquida fluida a 60 FPS</strong></td>
      <td>Calcula 32 pontos senoidais por frame combinados em <code>clip-path: polygon(...)</code> e contorno SVG sincronizado, orquestrados em paralelo com o mergulho elástico da lata.</td>
      <td><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Bolhas sem custo de CPU</strong></td>
      <td>PRNG determinístico <strong>Mulberry32</strong> + distribuição pseudo-gaussiana gera 60 partículas uma única vez; toda a física ascendente roda em animações CSS compositor-only.</td>
      <td><a href="src/bolhas.js"><code>src/bolhas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Performance &amp; bateria estáveis</strong></td>
      <td>Downgrade adaptativo de <code>devicePixelRatio</code> se FPS &lt; 40, pausa automática via <code>IntersectionObserver</code> + <code>visibilitychange</code> e teardown completo via <code>AbortController</code> + <code>.dispose()</code>.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
  </tbody>
</table>

---

## Arquitetura & Diagramas

### Arquitetura Híbrida (SSR + Módulos ES Independentes)

```mermaid
flowchart TB
    subgraph SSR["Servidor SSR · TanStack Start + Nitro"]
        Server["src/server.ts\nWrapper SSR + Error Capture"]
        Start["src/start.ts\nMiddleware de Erro + CSRF"]
        Root["src/routes/__root.tsx\nShell HTML · Fontes · CSS"]
        Page["src/routes/index.tsx\nMarcação Semântica · SEO · [data-livre]"]
        Server --> Start --> Root --> Page
    end

    subgraph SSOT["Fonte Única de Verdade"]
        Catalog["src/sabores.js\nSABORES · TEXTOS · 33 WebPs Locais"]
    end

    subgraph Engine["Camada Client-Side · Dynamic Import"]
        Main["src/main.js\nOrquestrador GSAP · Onda Líquida · A11y"]
        Label["src/rotulo.js\nCanvas 2D PBR + metalnessMap"]
        Can["src/lata.js\nThree.js · PMREM · Projeção 3D→2D"]
        Fruits["src/frutas.js\n3 Camadas Parallax · Repulsão · Solver AABB"]
        Bubbles["src/bolhas.js\nPRNG Mulberry32 · 100% CSS"]
        Main --> Label --> Can
        Main --> Fruits
        Main --> Bubbles
        Can -. "Bounding Box 2D" .-> Fruits
    end

    Page -->|"useEffect -> import('../main.js')"| Main
    Catalog --> Page
    Catalog --> Main
    Catalog --> Label
    Catalog --> Fruits
```

### Pipeline Procedural da Lata 3D

```mermaid
flowchart LR
    Art["rotulo-*.webp"] --> Albedo["Canvas 2D Albedo\n2048×1024 + Vinheta + Tipografia"]
    Art --> Metal["Canvas 2D Metalness\nAcetinado #5a5a5a · Texto Fosco #1c1c1c"]
    Albedo --> CanMat["MeshStandardMaterial\nCorpo Cilíndrico"]
    Metal --> CanMat
    Studio["PMREMGenerator\n4 Softboxes + Luz Zenital"] --> Env["scene.environment"]
    Alu["Alumínio Escovado\nCanvas 512×512"] --> CapMat["Tampa · Fundo · Rebite"]
    Env --> WebGL["WebGLRenderer\nACESFilmic · DPR Adaptativo"]
    CanMat --> WebGL
    CapMat --> WebGL
```

### Elementos Ativos na Cena por Camada (Desktop)

```mermaid
xychart-beta
    title "Elementos Ativos na Cena por Camada (Desktop)"
    x-axis ["Bolhas Tras", "Bolhas Frente", "Frutas Frente", "Frutas Fundo", "Folhas", "Malhas 3D", "Luzes PMREM"]
    y-axis "Quantidade" 0 --> 50
    bar [46, 14, 6, 3, 4, 5, 5]
```

<details>
<summary><strong>Aprofundamento matemático (Compensação UV, PRNG Mulberry32 e Solver AABB)</strong></summary>

1. **Compensação horizontal do rótulo cilíndrico (`src/rotulo.js`)**:
   - Razão real do cilindro: $(2\pi r) / h = (2\pi \cdot 0.33) / 0.89 \approx 2.33$
   - Razão da textura Canvas 2D: $W / H = 2048 / 1024 = 2.00$
   - Fator de correção aplicado antes da tipografia: $S_X = \frac{h/H}{(2\pi r)/W} \approx 0.858$

2. **Distribuição pseudo-gaussiana das bolhas (`src/bolhas.js`)**:
   - Utiliza a soma normalizada de 3 amostras uniformes do PRNG **Mulberry32** (distribuição Irwin-Hall $n=3$): $x = (u_1 + u_2 + u_3) / 3$, concentrando o fluxo ascendente em torno da lata sem bordas artificiais.

3. **Repulsão radial & solver AABB (`src/frutas.js`)**:
   - Campo de repulsão do ponteiro nas frutas de primeiro plano para distância $d < 400\text{px}$:
     $F = (1 - d/400) \cdot 80\text{px}$, amortecido por interpolação exponencial (`lerp = 0.1`) com torque proporcional ao deslocamento lateral.
   - Resolução de colisão em até 4 iterações contra todos os `DOMRect` de `[data-livre]` mais a projeção 2D da caixa do rótulo da lata 3D.

</details>

---

## Stack Tecnológica

| Camada                  | Tecnologias                                                        | Papel no projeto                                                                    |
| :---------------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **Framework & SSR**     | React 19, TanStack Start, TanStack Router, TanStack Query          | Roteamento file-based, SSR streaming, SEO e estado isolado por requisição           |
| **Motor 3D & Gráficos** | Three.js (WebGL2), Canvas 2D API, SVG dinâmico                     | Geometria procedural da lata, PBR `metalnessMap`, estúdio `PMREM` e onda líquida    |
| **Animação & Física**   | GSAP 3, CSS Custom Properties, CSS `clip-path`                     | Coreografia de entrada, transição líquida, física elástica e bolhas compositor-only |
| **Estilo & Tipografia** | Tailwind CSS v4, CSS nativo, Fontsource (`Syne`, `Geist Variable`) | Tokens cromáticos dinâmicos, glassmorphism e fontes self-hosted                     |
| **Build & Hosting**     | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             | Bundle rápido, code-splitting client/server e cache imutável na edge                |
| **Qualidade & CI**      | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  | Verificação estática, padronização automática e testes unitários                    |

---

## Interações, Atalhos & Acessibilidade

| Ação                     | Mouse / Toque                                      | Teclado                                                    | Acessibilidade                                             |
| :----------------------- | :------------------------------------------------- | :--------------------------------------------------------- | :--------------------------------------------------------- |
| **Girar lata 3D**        | Arrastar horizontalmente sobre a lata              | Focar `<canvas>` + <kbd>←</kbd> / <kbd>→</kbd>             | Retorno elástico suave + `aria-label` descritivo           |
| **Trocar sabor**         | Clicar nas esferas de fruta                        | <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ou setas no seletor | `role="radiogroup"` + anúncio via `aria-live="polite"`     |
| **Painéis informativos** | Clicar em _Botânicos_, _Onde Encontrar_ ou _Sobre_ | <kbd>Tab</kbd> / <kbd>Shift+Tab</kbd> / <kbd>Esc</kbd>     | `role="dialog"`, `aria-modal="true"` e focus trap completo |
| **Movimento reduzido**   | —                                                  | Preferência do sistema (`prefers-reduced-motion`)          | Substitui mergulhos/bolhas/parallax por crossfades sutis   |
| **Sem WebGL**            | Automático                                         | Automático                                                 | Fallback transparente para fotografias `lata-*.webp`       |

---

## Estrutura do Repositório

```text
orla/
├── .github/workflows/ci.yml    # Pipeline CI: typecheck, lint, format, test e build
├── docs/
│   ├── assets/                 # Banner editorial e swatches SVG dos sabores
│   ├── ARCHITECTURE.md         # Deep-dive arquitetural, fórmulas e diagramas
│   ├── DECISIONS.md            # ADRs (Architecture Decision Records)
│   └── DEPLOY.md               # Guia de produção e configuração Vercel
├── public/                     # Favicon, imagem Open Graph e robots.txt
├── src/
│   ├── assets/                 # 33 ativos WebP locais (rótulos, latas, frutas e folhas)
│   ├── lib/                    # Recuperação de pilha SSR e fallback HTML 500
│   ├── routes/                 # Shell raiz TanStack Start e landing page
│   ├── test/                   # Suíte unitária Vitest (rotas, catálogo, PRNG, SSR)
│   ├── bolhas.js               # PRNG Mulberry32 + partículas 100% CSS
│   ├── frutas.js               # Parallax em 3 planos, repulsão e solver AABB
│   ├── lata.js                 # Motor 3D procedural Three.js + PMREM + DPR adaptativo
│   ├── main.js                 # Orquestrador de animações, onda líquida e A11y
│   ├── rotulo.js               # Gerador Canvas 2D PBR (albedo + metalnessMap)
│   ├── sabores.js              # SSOT: catálogo de sabores, links e glob de WebPs
│   ├── router.tsx              # Factory isolada de Router + QueryClient por requisição
│   ├── server.ts               # Entrypoint SSR com normalização de erros h3
│   └── start.ts                # Middlewares globais de erro e proteção CSRF
├── vercel.json                 # Configuração Vercel (TanStack Start, gru1, headers)
├── vite.config.ts              # Vite 8 + TanStack Start + Nitro + React 19
└── package.json                # Scripts canônicos e metadados Open Source
```

---

## Executando Localmente

Pré-requisitos: **[Bun](https://bun.sh) v1.2+** e **Node.js v22+**.

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

Acesse `http://localhost:3000`.

### Scripts & Gates de Qualidade

| Comando                | Descrição                                                                              |
| :--------------------- | :------------------------------------------------------------------------------------- |
| `bun run dev`          | Sobe o servidor de desenvolvimento Vite + TanStack Start em `:3000`                    |
| `bun run build`        | Gera build completo de produção (Client + SSR + Nitro) em `.output/`                   |
| `bun run preview`      | Pré-visualiza localmente o build de produção                                           |
| `bun run typecheck`    | Validação estrita de tipos com `tsc --noEmit`                                          |
| `bun run lint`         | Análise estática ESLint 9 (TS/TSX/JS + React Hooks + Prettier)                         |
| `bun run format:check` | Verifica padronização de formatação via Prettier                                       |
| `bun run test`         | Executa a suíte unitária com Vitest + jsdom                                            |
| `bun run check`        | Executa todos os gates em sequência (`typecheck → lint → format:check → test → build`) |
| `bun run clean`        | Remove diretórios de build, cache e cobertura local                                    |

---

## Documentação

| Documento                                          | Conteúdo                                                                                  |
| :------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| [Arquitetura Técnica](docs/ARCHITECTURE.md)        | Fronteira SSR/Client, pipeline PBR, compensação UV, solver AABB e sequência de transição  |
| [Decisões Arquiteturais (ADRs)](docs/DECISIONS.md) | Justificativas técnicas de 3D procedural, Canvas 2D, Mulberry32 e independência de vendor |
| [Guia de Deploy (Vercel)](docs/DEPLOY.md)          | Configuração `vercel.json`, região `gru1`, headers de segurança e checklist pós-deploy    |
| [Guia de Contribuição](CONTRIBUTING.md)            | Fluxo de branches, Conventional Commits e validação obrigatória                           |
| [Política de Segurança](SECURITY.md)               | Canal privado para divulgação responsável de vulnerabilidades                             |
| [Changelog](CHANGELOG.md)                          | Histórico de versões e entregas do projeto                                                |

---

## Licença & Autoria

[MIT](LICENSE) · Desenvolvido por **[Guilherme Esdras](https://developer.esdras.tech)** na **[Esdras Tech Solutions](https://esdras.tech)**.

<p align="center">
  <a href="https://orla-nu-coral.vercel.app">Demo ao Vivo</a> ·
  <a href="https://esdras.tech">esdras.tech</a> ·
  <a href="https://lab.esdras.tech">lab.esdras.tech</a> ·
  <a href="https://developer.esdras.tech">developer.esdras.tech</a> ·
  <a href="https://www.linkedin.com/company/esdras-tech">LinkedIn</a> ·
  <a href="mailto:contato@esdras.tech">contato@esdras.tech</a>
</p>
