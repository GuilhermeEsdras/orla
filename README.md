<div align="center">
  <a href="https://orla-by-esdras.vercel.app">
    <img src="docs/assets/banner.png" alt="ORLA zero-sugar Brazilian botanical sparkling drink interactive 3D showcase" width="100%" />
  </a>

  <p><strong>English</strong> · <a href="README.pt-BR.md">Português (Brasil)</a></p>

  <h1>🫧 ORLA</h1>

  <p>
    An interactive 3D web experience for a Brazilian zero-sugar botanical soda.<br />
    Spin the can, switch flavors to watch the liquid wave rise, and push floating fruits out of the way.
  </p>

  <p>
    <a href="https://orla-by-esdras.vercel.app"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-b8620a?style=for-the-badge" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Architecture" src="https://img.shields.io/badge/Architecture-168a52?style=for-the-badge" /></a>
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
    <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-b8620a?style=flat-square" /></a>
  </p>

  <p>
    <a href="#-what-is-orla"><kbd>Overview</kbd></a> &nbsp;
    <a href="#-how-it-works-under-the-hood"><kbd>Under the Hood</kbd></a> &nbsp;
    <a href="#-architecture--diagrams"><kbd>Architecture</kbd></a> &nbsp;
    <a href="#-run-it-locally"><kbd>Run Locally</kbd></a> &nbsp;
    <a href="#-documentation"><kbd>Docs</kbd></a>
  </p>

  <hr />
</div>

## 🌴 What is ORLA?

**ORLA** is a concept brand for a zero-sugar sparkling drink made with Brazilian fruit extracts from the coast of Paraíba, Brazil. We built this page to feel crisp, tactile, and alive right in the browser, without sacrificing fast load times or accessibility.

Open the [live site](https://orla-by-esdras.vercel.app) and try a few things:

- 🖱️ **Grab and spin the 350 ml can** horizontally, then let go to feel the elastic spring snap it back.
- 🌊 **Pick a new flavor** (or press `1`, `2`, `3`) to trigger a rising liquid wave, a diving can swap, and falling botanicals.
- 🍃 **Move your cursor near the floating fruit** in the foreground to gently nudge them across the stage.
- ⌨️ **Navigate purely by keyboard**, or enable _Reduced Motion_ on your OS to see the calm crossfade mode kick in automatically.

---

## 🎨 Three Flavors, Three Moods

Every flavor rewires the entire scene in sync: radial background lighting, metallic rim highlights on the can, the pull-tab color, the dynamic PBR label, and three parallax layers of fruits and leaves.

<table>
  <thead>
    <tr>
      <th align="left">Flavor</th>
      <th align="center">Key</th>
      <th align="left">Backdrop Gradient</th>
      <th align="center">Rim &amp; Tab Accent</th>
      <th align="left">Asset Kit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🟠 <strong>Maracujá (Passion Fruit)</strong></td>
      <td align="center"><kbd>1</kbd></td>
      <td><code>#b8620a</code> → <code>#4a2204</code> → <code>#120701</code></td>
      <td align="center"><img src="docs/assets/swatch-maracuja.svg" alt="#ffb830" width="128" height="22" /></td>
      <td>1 label · 1 fallback render · 6 fruits · 3 leaves</td>
    </tr>
    <tr>
      <td>🟢 <strong>Limão &amp; Hortelã (Lime &amp; Mint)</strong></td>
      <td align="center"><kbd>2</kbd></td>
      <td><code>#168a52</code> → <code>#073d23</code> → <code>#021009</code></td>
      <td align="center"><img src="docs/assets/swatch-limao.svg" alt="#a8f56e" width="128" height="22" /></td>
      <td>1 label · 1 fallback render · 6 fruits · 3 leaves</td>
    </tr>
    <tr>
      <td>🟣 <strong>Açaí</strong></td>
      <td align="center"><kbd>3</kbd></td>
      <td><code>#6e2494</code> → <code>#2a0b3d</code> → <code>#09020f</code></td>
      <td align="center"><img src="docs/assets/swatch-acai.svg" alt="#d49bff" width="128" height="22" /></td>
      <td>1 label · 1 fallback render · 6 fruits · 3 leaves</td>
    </tr>
  </tbody>
</table>

---

## ⚡ How It Works Under the Hood

Most 3D landing pages ship heavy `.glb` files, let floating graphics cover headlines on smaller laptops, or choke React with 60 FPS state updates. Here is how ORLA handles each part cleanly:

<table>
  <thead>
    <tr>
      <th align="left" width="28%">Challenge</th>
      <th align="left">Approach</th>
      <th align="left" width="18%">Module</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Zero external <code>.glb</code> models</strong></td>
      <td>The entire 350 ml can is generated in code: a 128-segment cylinder body, lathed lid and concave base (<code>LatheGeometry</code>), beveled pull-tab (<code>ExtrudeGeometry</code>), and brushed aluminum grain on a 512×512 canvas.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Studio lighting without HDRIs</strong></td>
      <td>A lightweight virtual studio (gradient dome, 4 vertical softboxes, and an overhead key light) is baked on startup with <code>PMREMGenerator</code> and <code>ACESFilmic</code> tone mapping.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Crisp cylindrical typography</strong></td>
      <td>Labels are painted live onto <code>2048×1024</code> canvases (sRGB color + satin/matte <code>metalnessMap</code>) with horizontal UV compensation (<code>SX ≈ 0.858</code>) so letters stay razor sharp around the curve.</td>
      <td><a href="src/rotulo.js"><code>src/rotulo.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Text always stays readable</strong></td>
      <td>Elements tagged with <code>[data-livre]</code> act as keep-out zones. The can centers itself in the open corridor, while a 4-pass AABB solver nudges fruits away from both copy and the 2D projection of the can label.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/frutas.js"><code>src/frutas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Smooth 60 FPS liquid wave</strong></td>
      <td>Flavor swaps compute 32 sinusoidal wave points per frame to drive a synchronized <code>clip-path</code> polygon and glowing SVG crest while the can dives and bounces back.</td>
      <td><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Bubbles with near-zero CPU</strong></td>
      <td>A deterministic <strong>Mulberry32</strong> PRNG with pseudo-Gaussian centering spawns 60 bubbles once at boot. From there, CSS compositor animations handle every rise and sway.</td>
      <td><a href="src/bolhas.js"><code>src/bolhas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Kind to battery and GPUs</strong></td>
      <td>If FPS drops under 40, pixel ratio steps down automatically toward 1.0. Rendering pauses whenever the tab is hidden or off-screen, and teardown disposes every GPU buffer cleanly.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
  </tbody>
</table>

---

## 🧩 Architecture & Diagrams

### Hybrid SSR + Framework-Free Motion Engine

The server renders semantic HTML, SEO metadata, and self-hosted fonts first. Once hydrated on the client, `src/main.js` loads dynamically and runs the WebGL and GSAP loop completely outside React's render tree.

```mermaid
flowchart TB
    subgraph SSR["SSR Layer · TanStack Start + Nitro"]
        Server["src/server.ts\nSSR Entry + Error Recovery"]
        Start["src/start.ts\nError + CSRF Middleware"]
        Root["src/routes/__root.tsx\nHTML Shell · Fonts · Styles"]
        Page["src/routes/index.tsx\nSemantic Markup · SEO · [data-livre]"]
        Server --> Start --> Root --> Page
    end

    subgraph SSOT["Single Source of Truth"]
        Catalog["src/sabores.js\nFlavors · Copy · 33 Local WebPs"]
    end

    subgraph Engine["Client Engine · Dynamic Import"]
        Main["src/main.js\nGSAP Timeline · Liquid Wave · A11y"]
        Label["src/rotulo.js\nCanvas 2D PBR + metalnessMap"]
        Can["src/lata.js\nThree.js · PMREM · 3D to 2D Box"]
        Fruits["src/frutas.js\n3-Layer Parallax · Repulsion · AABB"]
        Bubbles["src/bolhas.js\nMulberry32 PRNG · CSS Only"]
        Main --> Label --> Can
        Main --> Fruits
        Main --> Bubbles
        Can -. "2D Bounding Box" .-> Fruits
    end

    Page -->|"useEffect -> import('../main.js')"| Main
    Catalog --> Page
    Catalog --> Main
    Catalog --> Label
    Catalog --> Fruits
```

### Procedural 3D Can Pipeline

```mermaid
flowchart LR
    Art["rotulo-*.webp"] --> Albedo["Canvas 2D Albedo\n2048×1024 + Vignette + Type"]
    Art --> Metal["Canvas 2D Metalness\nSatin #5a5a5a · Matte Type #1c1c1c"]
    Albedo --> CanMat["MeshStandardMaterial\nCylinder Body"]
    Metal --> CanMat
    Studio["PMREMGenerator\n4 Softboxes + Overhead Key"] --> Env["scene.environment"]
    Alu["Brushed Aluminum\nCanvas 512×512"] --> CapMat["Lid · Base · Rivet"]
    Env --> WebGL["WebGLRenderer\nACESFilmic · Adaptive DPR"]
    CanMat --> WebGL
    CapMat --> WebGL
```

### Scene Composition by Layer (Desktop)

```mermaid
xychart-beta
    title "Active Scene Elements per Layer (Desktop)"
    x-axis ["Back Bubbles", "Front Bubbles", "Front Fruits", "Back Fruits", "Leaves", "3D Meshes", "Studio Lights"]
    y-axis "Count" 0 --> 50
    bar [46, 14, 6, 3, 4, 5, 5]
```

<details>
<summary><strong>📐 Quick math notes (UV compensation, Mulberry32 PRNG, and AABB solver)</strong></summary>

1. **Cylindrical UV aspect fix (`src/rotulo.js`)**:
   - Unwrapped cylinder ratio: $(2\pi r) / h = (2\pi \cdot 0.33) / 0.89 \approx 2.33$
   - Canvas texture ratio: $W / H = 2048 / 1024 = 2.00$
   - Horizontal scale factor before drawing text: $S_X = \frac{h/H}{(2\pi r)/W} \approx 0.858$

2. **Centered bubble spread (`src/bolhas.js`)**:
   - Averages three uniform **Mulberry32** draws (Irwin-Hall $n=3$): $x = (u_1 + u_2 + u_3) / 3$, naturally clustering carbonation around the center can.

3. **Cursor repulsion & AABB collision (`src/frutas.js`)**:
   - Foreground fruits within $d < 400\text{px}$ of the pointer receive radial push $F = (1 - d/400) \cdot 80\text{px}$, eased with exponential smoothing (`lerp = 0.1`) and subtle spin torque.
   - Up to 4 separation passes resolve overlaps against every `[data-livre]` element plus the projected 2D box of the can label.

</details>

---

## 🛠️ Tech Stack

| Layer                | Technologies                                                       | Purpose                                                            |
| :------------------- | :----------------------------------------------------------------- | :----------------------------------------------------------------- |
| **Framework & SSR**  | React 19, TanStack Start, TanStack Router, TanStack Query          | File-based routing, SSR HTML, SEO metadata, isolated request state |
| **3D & Graphics**    | Three.js (WebGL2), Canvas 2D API, Dynamic SVG                      | Procedural aluminum can, PBR labels, PMREM studio, liquid crest    |
| **Motion & Physics** | GSAP 3, CSS Custom Properties, CSS `clip-path`                     | Entrance choreography, spring physics, compositor-only bubbles     |
| **Styling & Fonts**  | Tailwind CSS v4, Native CSS, Fontsource (`Syne`, `Geist Variable`) | Dynamic flavor tokens, glassmorphism, self-hosted fonts            |
| **Build & Deploy**   | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             | Fast builds, client/server splitting, immutable edge asset caching |
| **Quality & CI**     | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  | Type checks, formatting, linting, automated unit tests             |

---

## ⌨️ Controls & Accessibility

| Interaction        | Mouse / Touch                                   | Keyboard                                                     | Accessibility                                         |
| :----------------- | :---------------------------------------------- | :----------------------------------------------------------- | :---------------------------------------------------- |
| **Spin 3D can**    | Drag left or right on the can                   | Focus `<canvas>` + <kbd>←</kbd> / <kbd>→</kbd>               | Elastic spring return + descriptive `aria-label`      |
| **Change flavor**  | Click any fruit bubble                          | <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> or arrows on selector | `role="radiogroup"` + `aria-live="polite"` updates    |
| **Info panels**    | Click _Botânicos_, _Onde Encontrar_, or _Sobre_ | <kbd>Tab</kbd> / <kbd>Shift+Tab</kbd> / <kbd>Esc</kbd>       | `role="dialog"`, `aria-modal="true"`, full focus trap |
| **Reduced motion** | Automatic                                       | OS setting (`prefers-reduced-motion`)                        | Swaps dives, bubbles, and parallax for gentle fades   |
| **No WebGL**       | Automatic                                       | Automatic                                                    | Falls back smoothly to `lata-*.webp` studio renders   |

---

## 📁 Project Structure

```text
orla/
├── .github/workflows/ci.yml    # CI pipeline: typecheck, lint, format, test & build
├── docs/
│   ├── assets/                 # Cover banner and flavor swatch SVGs
│   ├── ARCHITECTURE.md         # Architecture deep-dive, math & diagrams
│   ├── DECISIONS.md            # Architecture Decision Records (ADRs)
│   └── DEPLOY.md               # Vercel setup & production checklist
├── public/                     # Favicon, Open Graph image & robots.txt
├── src/
│   ├── assets/                 # 33 local WebP assets (labels, cans, fruits, leaves)
│   ├── lib/                    # SSR error stack recovery & styled 500 page
│   ├── routes/                 # TanStack Start root shell and landing page
│   ├── test/                   # Vitest unit tests (routing, catalog, PRNG, SSR)
│   ├── bolhas.js               # Mulberry32 PRNG + CSS carbonation bubbles
│   ├── frutas.js               # 3-layer parallax, pointer repulsion & AABB solver
│   ├── lata.js                 # Procedural Three.js can + PMREM + adaptive DPR
│   ├── main.js                 # GSAP orchestrator, liquid wave & modal focus trap
│   ├── rotulo.js               # Canvas 2D PBR label generator (albedo + metalness)
│   ├── sabores.js              # SSOT: flavor catalog, links & WebP glob map
│   ├── router.tsx              # Per-request Router + QueryClient factory
│   ├── server.ts               # SSR server entry with h3 error normalization
│   └── start.ts                # Global error and CSRF middlewares
├── vercel.json                 # Vercel config (TanStack Start, gru1, headers)
├── vite.config.ts              # Vite 8 + TanStack Start + Nitro + React 19
└── package.json                # Scripts & package metadata
```

---

## 🚀 Run It Locally

You will need **[Bun](https://bun.sh) v1.2+** and **Node.js v22+**.

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

Then open `http://localhost:3000`.

### Scripts & Quality Checks

| Command                | What it does                                                                |
| :--------------------- | :-------------------------------------------------------------------------- |
| `bun run dev`          | Starts Vite + TanStack Start dev server on port `3000`                      |
| `bun run build`        | Builds production client, SSR, and Nitro server into `.output/`             |
| `bun run preview`      | Serves the production build locally                                         |
| `bun run typecheck`    | Runs strict TypeScript checks (`tsc --noEmit`)                              |
| `bun run lint`         | Runs ESLint 9 across TS/TSX/JS with React Hooks & Prettier                  |
| `bun run format:check` | Checks code formatting with Prettier                                        |
| `bun run test`         | Runs the Vitest unit test suite                                             |
| `bun run check`        | Runs every gate in order (`typecheck → lint → format:check → test → build`) |
| `bun run clean`        | Removes local build, cache, and coverage folders                            |

---

## 📚 Documentation

| Guide                                 | What's inside                                                            |
| :------------------------------------ | :----------------------------------------------------------------------- |
| [Architecture](docs/ARCHITECTURE.md)  | SSR/client split, PBR pipeline, UV compensation, AABB solver             |
| [Decisions (ADRs)](docs/DECISIONS.md) | Why procedural 3D, Canvas 2D labels, Mulberry32 bubbles, and local WebPs |
| [Deployment](docs/DEPLOY.md)          | Vercel config, `gru1` region, security headers, post-deploy checklist    |
| [Contributing](CONTRIBUTING.md)       | Branch naming, Conventional Commits, and PR workflow                     |
| [Security](SECURITY.md)               | Responsible vulnerability disclosure                                     |
| [Changelog](CHANGELOG.md)             | Version history and release notes                                        |

---

## 📄 License

[MIT](LICENSE) · Crafted by **[Guilherme Esdras](https://developer.esdras.tech)** at **[Esdras Tech Solutions](https://esdras.tech)**.

<p align="center">
  <a href="https://orla-by-esdras.vercel.app">Live Demo</a> ·
  <a href="https://esdras.tech">esdras.tech</a> ·
  <a href="https://developer.esdras.tech">developer.esdras.tech</a> ·
  <a href="https://www.linkedin.com/company/esdras-tech">LinkedIn</a> ·
  <a href="mailto:contato@esdras.tech">contato@esdras.tech</a>
</p>
