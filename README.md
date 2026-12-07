<div align="center">
  <a href="https://esdras.tech">
    <img src="docs/assets/banner.png" alt="ORLA — Refrigerante botânico zero açúcar. Experiência interativa 3D em Three.js, GSAP e TanStack Start por Esdras Tech Solutions." width="100%" />
  </a>

  <p><b>Português (Brasil)</b> · <a href="README.en.md">English</a></p>

  <h1>ORLA · Experiência Interativa 3D</h1>

  <p>
    Landing page editorial com lata 3D procedural em <strong>Three.js</strong>, coreografia líquida em <strong>GSAP</strong>,
    física de partículas com resolução de colisão AABB e entrega SSR em <strong>TanStack Start + Nitro</strong>.<br />
    Projeto oficial Open Source de portfólio da <a href="https://esdras.tech"><strong>Esdras Tech Solutions</strong></a>.
  </p>

  <p>
    <a href="https://esdras.tech"><img alt="Esdras Tech Solutions" src="https://img.shields.io/badge/Esdras_Tech-esdras.tech-b8620a?style=for-the-badge&logoColor=white" /></a>
    <a href="https://lab.esdras.tech"><img alt="Esdras Tech Lab" src="https://img.shields.io/badge/Vitrine-lab.esdras.tech-168a52?style=for-the-badge&logoColor=white" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Arquitetura" src="https://img.shields.io/badge/Docs-Arquitetura-6e2494?style=for-the-badge&logoColor=white" /></a>
    <a href="docs/DEPLOY.md"><img alt="Deploy Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" /></a>
  </p>

  <p>
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" />
    <img alt="TanStack Start" src="https://img.shields.io/badge/TanStack_Start-SSR-FF4154?style=flat-square&logo=reactquery&logoColor=white" />
    <img alt="Three.js" src="https://img.shields.io/badge/Three.js-WebGL_PBR-000000?style=flat-square&logo=threedotjs&logoColor=white" />
    <img alt="GSAP 3" src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
    <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
    <img alt="Vitest" src="https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&logo=vitest&logoColor=white" />
    <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/License-MIT-f5efe6?style=flat-square&labelColor=14110f" /></a>
  </p>

  <p>
    <a href="#-visão-geral"><kbd>✨ Visão Geral</kbd></a> &nbsp;
    <a href="#-engenharia-visual--desafios-resolvidos"><kbd>⚙️ Engenharia Visual</kbd></a> &nbsp;
    <a href="#-arquitetura--diagramas"><kbd>🧩 Arquitetura</kbd></a> &nbsp;
    <a href="#-executando-localmente"><kbd>🚀 Rodar Localmente</kbd></a> &nbsp;
    <a href="#-esdras-tech-solutions"><kbd>🏢 Esdras Tech</kbd></a>
  </p>

  <hr />
</div>

## ✨ Visão Geral

O **ORLA** é um projeto demonstrativo de engenharia front-end e computação gráfica web criado pela **[Esdras Tech Solutions](https://esdras.tech)** para uma marca conceitual de refrigerante botânico zero açúcar nascida em João Pessoa (PB).

O objetivo do projeto é provar que uma experiência editorial **WebGL 3D de alto impacto visual** pode coexistir com:

- **SEO e primeiro paint instantâneo** via SSR no **TanStack Start + Nitro**;
- **Zero modelos `.glb` ou `.hdr` pesados** — toda a geometria da lata, iluminação de estúdio e rótulos PBR são sintetizados em tempo real;
- **Arquitetura limpa e desacoplada** — o loop 3D/motion vive em módulos ES nativos fora da árvore de re-renderização do React;
- **Acessibilidade de primeira classe** — navegação completa por teclado, foco confinado em diálogos WAI-ARIA, suporte a `prefers-reduced-motion` e fallback fotográfico automático quando WebGL não está disponível.

---

## 🎨 Sabores & Sistema Cromático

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
      <td><strong>🟠 Maracujá</strong></td>
      <td align="center"><kbd>1</kbd></td>
      <td><code>#b8620a</code> → <code>#4a2204</code> → <code>#120701</code></td>
      <td align="center"><img alt="#ffb830" src="https://img.shields.io/badge/%20-%23ffb830-ffb830?style=flat-square" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td><strong>🟢 Limão &amp; Hortelã</strong></td>
      <td align="center"><kbd>2</kbd></td>
      <td><code>#168a52</code> → <code>#073d23</code> → <code>#021009</code></td>
      <td align="center"><img alt="#a8f56e" src="https://img.shields.io/badge/%20-%23a8f56e-a8f56e?style=flat-square" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td><strong>🟣 Açaí</strong></td>
      <td align="center"><kbd>3</kbd></td>
      <td><code>#6e2494</code> → <code>#2a0b3d</code> → <code>#09020f</code></td>
      <td align="center"><img alt="#d49bff" src="https://img.shields.io/badge/%20-%23d49bff-d49bff?style=flat-square" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
  </tbody>
</table>

---

## ⚙️ Engenharia Visual & Desafios Resolvidos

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

## 🧩 Arquitetura & Diagramas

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
        Catalog["src/sabores.js\nEMPRESA · SABORES · TEXTOS · 33 WebPs"]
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

### Distribuição do Inventário Visual & Camadas da Cena

```mermaid
xychart-beta
    title "Elementos Ativos na Cena por Camada (Desktop)"
    x-axis ["Bolhas Tras", "Bolhas Frente", "Frutas Frente", "Frutas Fundo", "Folhas", "Malhas 3D", "Softboxes PMREM"]
    y-axis "Quantidade de Elementos" 0 --> 50
    bar [46, 14, 6, 3, 4, 5, 5]
```

<details>
<summary><strong>📐 Aprofundamento matemático (Compensação UV, PRNG Mulberry32 e Solver AABB)</strong></summary>

1. **Compensação horizontal do rótulo cilíndrico (`src/rotulo.js`)**:
   - Razão real do cilindro: $\frac{2\pi r}{h} = \frac{2\pi \cdot 0.33}{0.89} \approx 2.33$
   - Razão da textura Canvas 2D: $\frac{W}{H} = \frac{2048}{1024} = 2.00$
   - Fator de correção aplicado antes da tipografia: $S_X = \frac{h/H}{(2\pi r)/W} \approx 0.858$

2. **Distribuição pseudo-gaussiana das bolhas (`src/bolhas.js`)**:
   - Utiliza a soma normalizada de 3 amostras uniformes do PRNG **Mulberry32** (distribuição Irwin-Hall $n=3$): $x = \frac{u_1 + u_2 + u_3}{3}$, concentrando o fluxo ascendente em torno da lata sem bordas artificiais.

3. **Repulsão radial & solver AABB (`src/frutas.js`)**:
   - Campo de repulsão do ponteiro nas frutas de primeiro plano para distância $d < 400\text{px}$:
     $F = (1 - d/400) \cdot 80\text{px}$, amortecido por interpolação exponencial (`lerp = 0.1`) com torque proporcional ao deslocamento lateral.
   - Resolução de colisão em até 4 iterações contra todos os `DOMRect` de `[data-livre]` mais a projeção 2D da caixa do rótulo da lata 3D.

</details>

---

## 🛠️ Stack Tecnológica

| Camada                  | Tecnologias                                                        | Papel no projeto                                                                      |
| :---------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **Framework & SSR**     | React 19, TanStack Start, TanStack Router, TanStack Query          | Roteamento file-based, SSR streaming, SEO e isolamento de estado por requisição       |
| **Motor 3D & Gráficos** | Three.js (WebGL2), Canvas 2D API, SVG dinâmico                     | Geometria procedural da lata, PBR `metalnessMap`, estúdio `PMREM` e onda líquida      |
| **Animação & Física**   | GSAP 3, CSS Custom Properties, CSS `clip-path`                     | Coreografia de entrada, transição líquida, física elástica e bolhas compositor-only   |
| **Estilo & Tipografia** | Tailwind CSS v4, CSS nativo, Fontsource (`Syne`, `Geist Variable`) | Tokens cromáticos dinâmicos, glassmorphism e fontes self-hosted com zero FOUT externo |
| **Build & Hosting**     | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             | Bundle ultra-rápido, code-splitting client/server e edge caching imutável             |
| **Qualidade & CI**      | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  | Verificação estática, padronização automática e testes unitários automatizados        |

---

## ⌨️ Interações, Atalhos & Acessibilidade

| Ação                     | Mouse / Toque                                      | Teclado                                                    | Acessibilidade                                             |
| :----------------------- | :------------------------------------------------- | :--------------------------------------------------------- | :--------------------------------------------------------- |
| **Girar lata 3D**        | Arrastar horizontalmente sobre a lata              | Focar `<canvas>` + <kbd>←</kbd> / <kbd>→</kbd>             | Retorno elástico suave + `aria-label` descritivo           |
| **Trocar sabor**         | Clicar nas esferas de fruta                        | <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ou setas no seletor | `role="radiogroup"` + anúncio via `aria-live="polite"`     |
| **Painéis informativos** | Clicar em _Botânicos_, _Onde Encontrar_ ou _Sobre_ | <kbd>Tab</kbd> / <kbd>Shift+Tab</kbd> / <kbd>Esc</kbd>     | `role="dialog"`, `aria-modal="true"` e focus trap completo |
| **Movimento reduzido**   | —                                                  | Preferência do sistema (`prefers-reduced-motion`)          | Substitui mergulhos/bolhas/parallax por crossfades sutis   |
| **Sem WebGL**            | Automático                                         | Automático                                                 | Fallback transparente para fotografias `lata-*.webp`       |

---

## 📁 Estrutura do Repositório

```text
orla/
├── .github/
│   ├── workflows/ci.yml        # Pipeline CI: typecheck, lint, format, test e build
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── assets/banner.png       # Arte editorial de capa do repositório
│   ├── ARCHITECTURE.md         # Deep-dive arquitetural, fórmulas e diagramas
│   ├── DECISIONS.md            # ADRs (Architecture Decision Records)
│   └── DEPLOY.md               # Guia de produção e configuração Vercel
├── public/
│   ├── favicon.svg             # Símbolo vetorial da marca ORLA
│   ├── og-cover.png            # Imagem Open Graph / Twitter Card
│   └── robots.txt
├── src/
│   ├── assets/                 # 33 ativos WebP locais (rótulos, latas, frutas e folhas)
│   ├── lib/
│   │   ├── error-capture.ts    # Recuperação de pilha e cadeia de causas SSR
│   │   └── error-page.ts       # Fallback HTML estilizado para erros 500
│   ├── routes/
│   │   ├── __root.tsx          # Shell HTML, fontes, SEO e telas 404/Erro
│   │   └── index.tsx           # Landing page SSR + atributos [data-livre]
│   ├── test/                   # Suíte unitária Vitest (rotas, catálogo, PRNG, SSR)
│   ├── bolhas.js               # PRNG Mulberry32 + partículas 100% CSS
│   ├── frutas.js               # Parallax em 3 planos, repulsão e solver AABB
│   ├── lata.js                 # Motor 3D procedural Three.js + PMREM + DPR adaptativo
│   ├── main.js                 # Orquestrador de animações, onda líquida e A11y
│   ├── rotulo.js               # Gerador Canvas 2D PBR (albedo + metalnessMap)
│   ├── sabores.js              # SSOT: dados Esdras Tech, sabores e glob de WebPs
│   ├── router.tsx              # Factory isolada de Router + QueryClient por requisição
│   ├── server.ts               # Entrypoint SSR com normalização de erros h3
│   ├── start.ts                # Middlewares globais de erro e proteção CSRF
│   ├── style.css               # Design visual completo, animações e responsividade
│   └── styles.css              # Entrada Tailwind CSS v4
├── vercel.json                 # Configuração Vercel (TanStack Start, gru1, headers)
├── vite.config.ts              # Vite 8 + TanStack Start + Nitro + React 19
└── package.json                # Scripts canônicos e metadados Open Source
```

---

## 🚀 Executando Localmente

Pré-requisitos: **[Bun](https://bun.sh) v1.2+** e **Node.js v22+**.

```bash
# 1. Clone o repositório
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla

# 2. Instale as dependências com lockfile travado
bun install --frozen-lockfile

# 3. Inicie o servidor de desenvolvimento (http://localhost:3000)
bun run dev
```

### 🛡️ Scripts & Gates de Qualidade

| Comando                | Descrição                                                                                  |
| :--------------------- | :----------------------------------------------------------------------------------------- |
| `bun run dev`          | Sobe o servidor de desenvolvimento Vite + TanStack Start em `:3000`                        |
| `bun run build`        | Gera build completo de produção (Client + SSR + Nitro) em `.output/`                       |
| `bun run preview`      | Pré-visualiza localmente o build de produção                                               |
| `bun run typecheck`    | Validação estrita de tipos com `tsc --noEmit`                                              |
| `bun run lint`         | Análise estática ESLint 9 (TS/TSX/JS + React Hooks + Prettier)                             |
| `bun run format:check` | Verifica padronização de formatação via Prettier                                           |
| `bun run test`         | Executa a suíte unitária com Vitest + jsdom                                                |
| `bun run check`        | Executa **todos os gates em sequência** (`typecheck → lint → format:check → test → build`) |
| `bun run clean`        | Remove diretórios de build, cache e cobertura local                                        |

---

## 📚 Documentação

| Documento                                             | Conteúdo                                                                                 |
| :---------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| [📐 Arquitetura Técnica](docs/ARCHITECTURE.md)        | Fronteira SSR/Client, pipeline PBR, compensação UV, solver AABB e sequência de transição |
| [🧭 Decisões Arquiteturais (ADRs)](docs/DECISIONS.md) | Justificativas técnicas de 3D procedural, Canvas2D, Mulberry32 e independência de vendor |
| [☁️ Guia de Deploy (Vercel)](docs/DEPLOY.md)          | Configuração `vercel.json`, região `gru1`, headers de segurança e checklist pós-deploy   |
| [🤝 Guia de Contribuição](CONTRIBUTING.md)            | Fluxo de branches, Conventional Commits e validação obrigatória                          |
| [🔐 Política de Segurança](SECURITY.md)               | Canal privado para divulgação responsável de vulnerabilidades                            |
| [📜 Changelog](CHANGELOG.md)                          | Histórico de versões e entregas do projeto                                               |

---

## 🏢 Esdras Tech Solutions

<div align="center">
  <p>
    <strong>Transformamos sua ideia em uma solução digital, sem complicação.</strong><br />
    Engenharia de software, interfaces interativas e produtos digitais sob medida — de João Pessoa (PB) para todo o Brasil.
  </p>

  <table>
    <thead>
      <tr>
        <th align="center">Canal</th>
        <th align="left">Endereço Oficial</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td align="center">🌐 <strong>Site Oficial</strong></td>
        <td><a href="https://esdras.tech">esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">🧪 <strong>Vitrine &amp; Demos (Lab)</strong></td>
        <td><a href="https://lab.esdras.tech">lab.esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">👨‍💻 <strong>Portfólio de Engenharia</strong></td>
        <td><a href="https://developer.esdras.tech">developer.esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">🔗 <strong>Links &amp; Bio</strong></td>
        <td><a href="https://bio.esdras.tech">bio.esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">💬 <strong>WhatsApp Comercial</strong></td>
        <td><a href="https://wa.me/5583991553939">(83) 9 9155-3939</a></td>
      </tr>
      <tr>
        <td align="center">✉️ <strong>E-mail</strong></td>
        <td><a href="mailto:contato@esdras.tech">contato@esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">📸 <strong>Instagram</strong></td>
        <td><a href="https://instagram.com/esdras.tech">@esdras.tech</a></td>
      </tr>
      <tr>
        <td align="center">💼 <strong>LinkedIn</strong></td>
        <td><a href="https://www.linkedin.com/company/esdras-tech">linkedin.com/company/esdras-tech</a></td>
      </tr>
      <tr>
        <td align="center">🐙 <strong>GitHub</strong></td>
        <td><a href="https://github.com/GuilhermeEsdras">github.com/GuilhermeEsdras</a></td>
      </tr>
    </tbody>
  </table>

  <br />

  <p>
    Distribuído sob a licença <a href="LICENSE"><strong>MIT</strong></a> ·
    Desenvolvido por <a href="https://developer.esdras.tech"><strong>Guilherme Esdras</strong></a> ·
    <strong>© 2026 Esdras Tech Solutions</strong>
  </p>
</div>
