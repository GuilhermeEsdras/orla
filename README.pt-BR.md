<div align="center">
  <a href="https://orla-by-esdras.vercel.app">
    <img src="docs/assets/banner.png" alt="ORLA refrigerante botânico zero açúcar em experiência interativa 3D" width="100%" />
  </a>

  <p><a href="README.md">English</a> · <strong>Português (Brasil)</strong></p>

  <h1>🫧 ORLA</h1>

  <p>
    Uma experiência interativa em 3D para um refrigerante botânico zero açúcar feito com frutas brasileiras.<br />
    Gire a lata, troque de sabor para ver a onda líquida subir e empurre as frutas flutuantes com o cursor.
  </p>

  <p>
    <a href="https://orla-by-esdras.vercel.app"><img alt="Demo ao Vivo" src="https://img.shields.io/badge/Demo_ao_Vivo-b8620a?style=for-the-badge" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Arquitetura" src="https://img.shields.io/badge/Arquitetura-168a52?style=for-the-badge" /></a>
    <a href="https://esdras.tech"><img alt="Esdras Tech" src="https://img.shields.io/badge/Esdras_Tech-6e2494?style=for-the-badge" /></a>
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
    <a href="#-o-que-é-a-orla"><kbd>Visão Geral</kbd></a> &nbsp;
    <a href="#-como-funciona-por-baixo-dos-panos"><kbd>Engenharia</kbd></a> &nbsp;
    <a href="#-arquitetura--diagramas"><kbd>Arquitetura</kbd></a> &nbsp;
    <a href="#-rode-localmente"><kbd>Rodar Localmente</kbd></a> &nbsp;
    <a href="#-documentação"><kbd>Docs</kbd></a>
  </p>

  <hr />
</div>

## 🌴 O que é a ORLA?

A **ORLA** é uma marca conceitual de refrigerante botânico zero açúcar nascida em João Pessoa (PB). Criamos esta página para trazer sensação de frescor, toque e fluidez direto no navegador, sem abrir mão de carregamento rápido nem de acessibilidade.

Abra a [versão no ar](https://orla-by-esdras.vercel.app) e experimente:

- 🖱️ **Arraste a lata de 350 ml** para os lados e solte para ver o retorno elástico suave.
- 🌊 **Troque o sabor** (ou aperte `1`, `2`, `3`) para disparar a onda líquida subindo na tela, o mergulho da lata e a chuva de frutas.
- 🍃 **Passe o mouse perto das frutas** em primeiro plano para afastá-las pelo palco com física suave.
- ⌨️ **Navegue só pelo teclado** ou ative o _Movimento Reduzido_ no sistema para ver as transições discretas entrarem em ação automaticamente.

---

## 🎨 Três Sabores, Três Atmosferas

Cada sabor muda toda a cena ao mesmo tempo: o gradiente radial do fundo, as luzes de recorte na lata 3D, a cor do anel lacre, o rótulo PBR e as três camadas de frutas e folhas em parallax.

<table>
  <thead>
    <tr>
      <th align="left">Sabor</th>
      <th align="center">Tecla</th>
      <th align="left">Gradiente de Fundo</th>
      <th align="center">Cor de Recorte &amp; Anel</th>
      <th align="left">Kit de Assets</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🟠 <strong>Maracujá</strong></td>
      <td align="center"><kbd>1</kbd></td>
      <td><code>#b8620a</code> → <code>#4a2204</code> → <code>#120701</code></td>
      <td align="center"><img src="docs/assets/swatch-maracuja.svg" alt="#ffb830" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td>🟢 <strong>Limão &amp; Hortelã</strong></td>
      <td align="center"><kbd>2</kbd></td>
      <td><code>#168a52</code> → <code>#073d23</code> → <code>#021009</code></td>
      <td align="center"><img src="docs/assets/swatch-limao.svg" alt="#a8f56e" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
    <tr>
      <td>🟣 <strong>Açaí</strong></td>
      <td align="center"><kbd>3</kbd></td>
      <td><code>#6e2494</code> → <code>#2a0b3d</code> → <code>#09020f</code></td>
      <td align="center"><img src="docs/assets/swatch-acai.svg" alt="#d49bff" width="128" height="22" /></td>
      <td>1 rótulo · 1 lata fallback · 6 frutas · 3 folhas</td>
    </tr>
  </tbody>
</table>

---

## ⚡ Como funciona por baixo dos panos

Boa parte das páginas 3D peca por baixar arquivos `.glb` gigantes, deixar elementos tamparem títulos em telas menores ou sobrecarregar o React com re-renders a 60 FPS. Na ORLA, resolvemos cada ponto de forma direta:

<table>
  <thead>
    <tr>
      <th align="left" width="28%">Desafio</th>
      <th align="left">Como resolvemos</th>
      <th align="left" width="18%">Módulo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Lata 3D leve sem <code>.glb</code></strong></td>
      <td>A lata de 350 ml nasce em código: corpo cilíndrico de 128 segmentos, tampa e base côncava torneadas (<code>LatheGeometry</code>), anel lacre chanfrado (<code>ExtrudeGeometry</code>) e textura de alumínio escovado em canvas 512×512.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Luz de estúdio sem HDRI</strong></td>
      <td>Montamos um mini estúdio virtual (domo gradiente, 4 softboxes verticais e luz superior) compilado na hora com <code>PMREMGenerator</code> e tone mapping <code>ACESFilmic</code>.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Rótulo nítido na curva do cilindro</strong></td>
      <td>Os rótulos são pintados em tempo real em canvas <code>2048×1024</code> (cor sRGB + <code>metalnessMap</code> acetinado/fosco) com compensação horizontal <code>SX ≈ 0.858</code> para não distorcer a tipografia.</td>
      <td><a href="src/rotulo.js"><code>src/rotulo.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Texto sempre legível</strong></td>
      <td>Blocos marcados com <code>[data-livre]</code> funcionam como zonas livres. A lata se encaixa no corredor central e um solver AABB de 4 passos afasta as frutas do texto e da projeção 2D do rótulo.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/frutas.js"><code>src/frutas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Onda líquida fluida a 60 FPS</strong></td>
      <td>Na troca de sabor, 32 pontos senoidais por quadro animam um <code>clip-path</code> poligonal junto de uma linha SVG brilhante enquanto a lata mergulha e retorna com efeito elástico.</td>
      <td><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Bolhas sem peso na CPU</strong></td>
      <td>O gerador determinístico <strong>Mulberry32</strong> cria 60 bolhas concentradas no centro uma única vez. Depois disso, tudo roda em animações CSS direto no compositor.</td>
      <td><a href="src/bolhas.js"><code>src/bolhas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Cuidado com GPU e bateria</strong></td>
      <td>Se o FPS cair abaixo de 40, o <code>devicePixelRatio</code> reduz gradualmente até 1.0. A renderização pausa fora da tela ou com aba oculta, e o teardown libera todos os recursos da GPU.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
  </tbody>
</table>

---

## 🧩 Arquitetura & Diagramas

### SSR Híbrido + Motor de Motion Desacoplado

O servidor entrega o HTML semântico, SEO e fontes locais logo no primeiro byte. No navegador, `src/main.js` carrega sob demanda e conduz o Three.js e o GSAP fora do ciclo de re-renderização do React.

```mermaid
flowchart TB
    subgraph SSR["Camada SSR · TanStack Start + Nitro"]
        Server["src/server.ts\nEntrada SSR + Recuperação de Erro"]
        Start["src/start.ts\nMiddleware de Erro + CSRF"]
        Root["src/routes/__root.tsx\nShell HTML · Fontes · CSS"]
        Page["src/routes/index.tsx\nHTML Semântico · SEO · [data-livre]"]
        Server --> Start --> Root --> Page
    end

    subgraph SSOT["Fonte Única de Verdade"]
        Catalog["src/sabores.js\nSabores · Textos · 33 WebPs Locais"]
    end

    subgraph Engine["Motor Client-Side · Import Dinâmico"]
        Main["src/main.js\nOrquestrador GSAP · Onda Líquida · A11y"]
        Label["src/rotulo.js\nCanvas 2D PBR + metalnessMap"]
        Can["src/lata.js\nThree.js · PMREM · Caixa 3D para 2D"]
        Fruits["src/frutas.js\nParallax 3 Camadas · Repulsão · AABB"]
        Bubbles["src/bolhas.js\nPRNG Mulberry32 · 100% CSS"]
        Main --> Label --> Can
        Main --> Fruits
        Main --> Bubbles
        Can -. "Caixa 2D" .-> Fruits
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
    Studio["PMREMGenerator\n4 Softboxes + Luz Superior"] --> Env["scene.environment"]
    Alu["Alumínio Escovado\nCanvas 512×512"] --> CapMat["Tampa · Base · Rebite"]
    Env --> WebGL["WebGLRenderer\nACESFilmic · DPR Adaptativo"]
    CanMat --> WebGL
    CapMat --> WebGL
```

### Composição da Cena por Camada (Desktop)

```mermaid
xychart-beta
    title "Elementos Ativos na Cena por Camada (Desktop)"
    x-axis ["Bolhas Tras", "Bolhas Frente", "Frutas Frente", "Frutas Fundo", "Folhas", "Malhas 3D", "Luzes Estudio"]
    y-axis "Quantidade" 0 --> 50
    bar [46, 14, 6, 3, 4, 5, 5]
```

<details>
<summary><strong>📐 Notas matemáticas (Compensação UV, PRNG Mulberry32 e Solver AABB)</strong></summary>

1. **Compensação horizontal do rótulo cilíndrico (`src/rotulo.js`)**:
   - Razão real do cilindro: $(2\pi r) / h = (2\pi \cdot 0.33) / 0.89 \approx 2.33$
   - Razão da textura Canvas 2D: $W / H = 2048 / 1024 = 2.00$
   - Fator aplicado antes de desenhar a tipografia: $S_X = \frac{h/H}{(2\pi r)/W} \approx 0.858$

2. **Concentração natural das bolhas (`src/bolhas.js`)**:
   - Média de 3 amostras uniformes do PRNG **Mulberry32** (Irwin-Hall $n=3$): $x = (u_1 + u_2 + u_3) / 3$, concentrando o gás perto da lata central.

3. **Repulsão do cursor e colisão AABB (`src/frutas.js`)**:
   - Frutas da frente dentro de $d < 400\text{px}$ do cursor recebem empurrão radial $F = (1 - d/400) \cdot 80\text{px}$, suavizado por interpolação exponencial (`lerp = 0.1`) com leve rotação.
   - Até 4 iterações resolvem sobreposições contra todos os blocos `[data-livre]` e contra a projeção 2D do rótulo da lata.

</details>

---

## 🛠️ Stack Tecnológica

| Camada                | Tecnologias                                                        | Papel no projeto                                                       |
| :-------------------- | :----------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **Framework & SSR**   | React 19, TanStack Start, TanStack Router, TanStack Query          | Roteamento por arquivos, HTML SSR, SEO e estado isolado por requisição |
| **3D & Gráficos**     | Three.js (WebGL2), Canvas 2D API, SVG dinâmico                     | Lata procedural, rótulos PBR, estúdio PMREM e crista da onda líquida   |
| **Animação & Física** | GSAP 3, CSS Custom Properties, CSS `clip-path`                     | Coreografia de entrada, física elástica e bolhas no compositor         |
| **Estilo & Fontes**   | Tailwind CSS v4, CSS nativo, Fontsource (`Syne`, `Geist Variable`) | Tokens dinâmicos por sabor, glassmorphism e fontes self-hosted         |
| **Build & Deploy**    | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             | Build rápido, code-splitting e cache imutável na edge                  |
| **Qualidade & CI**    | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  | Tipagem estrita, formatação, linting e testes unitários                |

---

## ⌨️ Controles & Acessibilidade

| Ação                   | Mouse / Toque                                      | Teclado                                                    | Acessibilidade                                      |
| :--------------------- | :------------------------------------------------- | :--------------------------------------------------------- | :-------------------------------------------------- |
| **Girar a lata 3D**    | Arrastar horizontalmente sobre a lata              | Focar `<canvas>` + <kbd>←</kbd> / <kbd>→</kbd>             | Retorno elástico + `aria-label` descritivo          |
| **Trocar sabor**       | Clicar nas esferas de fruta                        | <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ou setas no seletor | `role="radiogroup"` + `aria-live="polite"`          |
| **Painéis extras**     | Clicar em _Botânicos_, _Onde Encontrar_ ou _Sobre_ | <kbd>Tab</kbd> / <kbd>Shift+Tab</kbd> / <kbd>Esc</kbd>     | `role="dialog"`, `aria-modal="true"` e focus trap   |
| **Movimento reduzido** | Automático                                         | Preferência do sistema (`prefers-reduced-motion`)          | Troca mergulhos, bolhas e parallax por fades suaves |
| **Sem WebGL**          | Automático                                         | Automático                                                 | Alterna sem quebra para renders `lata-*.webp`       |

---

## 📁 Estrutura do Projeto

```text
orla/
├── .github/workflows/ci.yml    # Pipeline CI: typecheck, lint, format, test e build
├── docs/
│   ├── assets/                 # Banner de capa e swatches SVG dos sabores
│   ├── ARCHITECTURE.md         # Detalhes arquiteturais, fórmulas e diagramas
│   ├── DECISIONS.md            # Decisões técnicas registradas (ADRs)
│   └── DEPLOY.md               # Configuração Vercel e checklist de produção
├── public/                     # Favicon, imagem Open Graph e robots.txt
├── src/
│   ├── assets/                 # 33 ativos WebP locais (rótulos, latas, frutas e folhas)
│   ├── lib/                    # Captura de stack SSR e página 500 estilizada
│   ├── routes/                 # Shell TanStack Start e landing page
│   ├── test/                   # Testes Vitest (rotas, catálogo, PRNG e SSR)
│   ├── bolhas.js               # PRNG Mulberry32 + bolhas 100% CSS
│   ├── frutas.js               # Parallax em 3 planos, repulsão e solver AABB
│   ├── lata.js                 # Lata procedural Three.js + PMREM + DPR adaptativo
│   ├── main.js                 # Orquestrador GSAP, onda líquida e focus trap
│   ├── rotulo.js               # Gerador de rótulos PBR em Canvas 2D
│   ├── sabores.js              # Catálogo central de sabores, links e glob de WebPs
│   ├── router.tsx              # Factory isolada de Router + QueryClient por requisição
│   ├── server.ts               # Entrypoint SSR com normalização de erros h3
│   └── start.ts                # Middlewares globais de erro e CSRF
├── vercel.json                 # Configuração Vercel (TanStack Start, gru1, headers)
├── vite.config.ts              # Vite 8 + TanStack Start + Nitro + React 19
└── package.json                # Scripts e metadados do pacote
```

---

## 🚀 Rode Localmente

Você vai precisar de **[Bun](https://bun.sh) v1.2+** e **Node.js v22+**.

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

Depois abra `http://localhost:3000`.

### Scripts & Verificações

| Comando                | O que faz                                                                                     |
| :--------------------- | :-------------------------------------------------------------------------------------------- |
| `bun run dev`          | Sobe o servidor de desenvolvimento Vite + TanStack Start na porta `3000`                      |
| `bun run build`        | Gera o build de produção (Client + SSR + Nitro) em `.output/`                                 |
| `bun run preview`      | Pré-visualiza localmente o build de produção                                                  |
| `bun run typecheck`    | Roda validação estrita de tipos com `tsc --noEmit`                                            |
| `bun run lint`         | Roda ESLint 9 em TS/TSX/JS com React Hooks e Prettier                                         |
| `bun run format:check` | Confere a formatação via Prettier                                                             |
| `bun run test`         | Executa a suíte unitária com Vitest                                                           |
| `bun run check`        | Executa todas as verificações em sequência (`typecheck → lint → format:check → test → build`) |
| `bun run clean`        | Limpa diretórios locais de build, cache e cobertura                                           |

---

## 📚 Documentação

| Guia                                 | Conteúdo                                                             |
| :----------------------------------- | :------------------------------------------------------------------- |
| [Arquitetura](docs/ARCHITECTURE.md)  | Divisão SSR/client, pipeline PBR, compensação UV e solver AABB       |
| [Decisões (ADRs)](docs/DECISIONS.md) | Por que 3D procedural, Canvas 2D, bolhas Mulberry32 e WebPs locais   |
| [Deploy](docs/DEPLOY.md)             | Configuração Vercel, região `gru1`, headers de segurança e checklist |
| [Contribuindo](CONTRIBUTING.md)      | Padrão de branches, Conventional Commits e fluxo de PR               |
| [Segurança](SECURITY.md)             | Política de reporte responsável de vulnerabilidades                  |
| [Changelog](CHANGELOG.md)            | Histórico de versões e entregas                                      |

---

## 📄 Licença

[MIT](LICENSE) · Feito por **[Guilherme Esdras](https://developer.esdras.tech)** na **[Esdras Tech Solutions](https://esdras.tech)**.

<p align="center">
  <a href="https://orla-by-esdras.vercel.app">Demo ao Vivo</a> ·
  <a href="https://esdras.tech">esdras.tech</a> ·
  <a href="https://developer.esdras.tech">developer.esdras.tech</a> ·
  <a href="https://www.linkedin.com/company/esdras-tech">LinkedIn</a> ·
  <a href="mailto:contato@esdras.tech">contato@esdras.tech</a>
</p>
