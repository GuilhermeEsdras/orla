<div align="center">
  <a href="https://orla-nu-coral.vercel.app">
    <img src="docs/assets/banner.png" alt="ORLA — Zero-sugar Brazilian botanical sparkling beverage. Interactive 3D web experience built with Three.js, GSAP, and TanStack Start." width="100%" />
  </a>

  <p><strong>English</strong> · <a href="README.pt-BR.md">Português (Brasil)</a></p>

  <h1>ORLA · Interactive 3D Experience</h1>

  <p>
    Editorial product showcase featuring a procedural <strong>Three.js</strong> 3D aluminum can,
    liquid choreography in <strong>GSAP</strong>, AABB collision-aware fruit physics, and SSR via
    <strong>TanStack Start + Nitro</strong>.
  </p>

  <p>
    <a href="https://orla-nu-coral.vercel.app"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-b8620a?style=for-the-badge" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Architecture" src="https://img.shields.io/badge/Architecture-168a52?style=for-the-badge" /></a>
    <a href="https://lab.esdras.tech"><img alt="Showcase Lab" src="https://img.shields.io/badge/Lab-6e2494?style=for-the-badge" /></a>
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
    <a href="#overview"><kbd>Overview</kbd></a> &nbsp;
    <a href="#visual-engineering"><kbd>Visual Engineering</kbd></a> &nbsp;
    <a href="#architecture--diagrams"><kbd>Architecture</kbd></a> &nbsp;
    <a href="#running-locally"><kbd>Run Locally</kbd></a> &nbsp;
    <a href="#documentation"><kbd>Docs</kbd></a>
  </p>

  <hr />
</div>

## Overview

**ORLA** is an interactive front-end and WebGL engineering showcase for a conceptual zero-sugar Brazilian botanical sparkling beverage crafted in João Pessoa, Brazil.

It demonstrates how a **high-impact real-time 3D web experience** can coexist with production web engineering standards:

- **Instant first paint & SEO** via Server-Side Rendering on **TanStack Start + Nitro** deployed on Vercel (`gru1`).
- **Zero external `.glb` or `.hdr` downloads** — the entire 350 ml aluminum can mesh, studio lighting environment, and PBR labels are synthesized procedurally at runtime.
- **Framework-independent 60 FPS motion loop** — Three.js and GSAP run inside isolated ES modules with deterministic teardown (`AbortController` + `.dispose()`), never triggering React re-renders.
- **First-class accessibility & progressive fallback** — full keyboard navigation, WAI-ARIA modal focus traps, `prefers-reduced-motion` support, and automatic photographic fallback when WebGL is unavailable.

---

## Flavor System & Dynamic Palette

Switching flavors synchronizes the radial atmospheric backdrop, 3D rim lights, metallic pull-tab tint, procedural PBR label, and three depth layers of floating botanicals:

<table>
  <thead>
    <tr>
      <th align="left">Flavor</th>
      <th align="center">Shortcut</th>
      <th align="left">Atmosphere (Radial Stops)</th>
      <th align="center">Accent &amp; Rim</th>
      <th align="left">Dedicated Assets</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Maracujá (Passion Fruit)</strong></td>
      <td align="center"><kbd>1</kbd></td>
      <td><code>#b8620a</code> → <code>#4a2204</code> → <code>#120701</code></td>
      <td align="center"><img src="docs/assets/swatch-maracuja.svg" alt="#ffb830" width="128" height="22" /></td>
      <td>1 label · 1 fallback can · 6 fruits · 3 leaves</td>
    </tr>
    <tr>
      <td><strong>Limão &amp; Hortelã (Lime &amp; Mint)</strong></td>
      <td align="center"><kbd>2</kbd></td>
      <td><code>#168a52</code> → <code>#073d23</code> → <code>#021009</code></td>
      <td align="center"><img src="docs/assets/swatch-limao.svg" alt="#a8f56e" width="128" height="22" /></td>
      <td>1 label · 1 fallback can · 6 fruits · 3 leaves</td>
    </tr>
    <tr>
      <td><strong>Açaí</strong></td>
      <td align="center"><kbd>3</kbd></td>
      <td><code>#6e2494</code> → <code>#2a0b3d</code> → <code>#09020f</code></td>
      <td align="center"><img src="docs/assets/swatch-acai.svg" alt="#d49bff" width="128" height="22" /></td>
      <td>1 label · 1 fallback can · 6 fruits · 3 leaves</td>
    </tr>
  </tbody>
</table>

---

## Visual Engineering

<table>
  <thead>
    <tr>
      <th align="left" width="28%">Engineering Challenge</th>
      <th align="left">How ORLA solves it</th>
      <th align="left" width="18%">Module</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Lightweight 3D mesh without <code>.glb</code></strong></td>
      <td>Synthesizes the cylinder body (128 segments), lathed lid &amp; concave base (<code>LatheGeometry</code>), beveled pull-tab (<code>ExtrudeGeometry</code>), and brushed aluminum texture procedurally.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Studio PBR lighting without HDRI</strong></td>
      <td>Builds a virtual photo studio (gradient dome + 4 vertical softboxes + overhead key) compiled via <code>PMREMGenerator</code> with <code>ACESFilmic</code> tone mapping.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Distortion-free cylindrical type</strong></td>
      <td>Composes <code>2048×1024</code> Canvas 2D textures (sRGB albedo + satin/matte <code>metalnessMap</code>) using horizontal UV aspect compensation <code>SX ≈ 0.858</code>.</td>
      <td><a href="src/rotulo.js"><code>src/rotulo.js</code></a></td>
    </tr>
    <tr>
      <td><strong>3D never overlaps UI typography</strong></td>
      <td>Measures <code>[data-livre]</code> DOM rects to center the 3D can in the free corridor and runs a 4-iteration AABB collision solver with 3D→2D projection (<code>Vector3.project</code>) on floating fruits.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/frutas.js"><code>src/frutas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Fluid 60 FPS liquid transition</strong></td>
      <td>Evaluates 32 sinusoidal wave points per frame into a synced <code>clip-path: polygon(...)</code> mask and SVG crest stroke while the 3D can dives and returns with elastic squash-and-stretch.</td>
      <td><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Zero-CPU carbonation bubbles</strong></td>
      <td>Deterministic <strong>Mulberry32</strong> PRNG with Irwin-Hall pseudo-Gaussian centering spawns 60 particles once; all upward motion runs on CSS compositor-only animations.</td>
      <td><a href="src/bolhas.js"><code>src/bolhas.js</code></a></td>
    </tr>
    <tr>
      <td><strong>Adaptive performance &amp; battery</strong></td>
      <td>Monitors FPS over 2-second windows to step down <code>devicePixelRatio</code> if below 40 FPS, pauses WebGL via <code>IntersectionObserver</code> + <code>visibilitychange</code>, and disposes GPU resources cleanly.</td>
      <td><a href="src/lata.js"><code>src/lata.js</code></a><br /><a href="src/main.js"><code>src/main.js</code></a></td>
    </tr>
  </tbody>
</table>

---

## Architecture & Diagrams

### Hybrid SSR + Decoupled ES Motion Architecture

```mermaid
flowchart TB
    subgraph SSR["SSR Layer · TanStack Start + Nitro"]
        Server["src/server.ts\nSSR Entry + Error Normalization"]
        Start["src/start.ts\nError + CSRF Middleware"]
        Root["src/routes/__root.tsx\nHTML Shell · Self-hosted Fonts · CSS"]
        Page["src/routes/index.tsx\nSemantic Markup · SEO · [data-livre]"]
        Server --> Start --> Root --> Page
    end

    subgraph SSOT["Single Source of Truth"]
        Catalog["src/sabores.js\nSABORES · TEXTOS · 33 Local WebPs"]
    end

    subgraph Engine["Client-Side Engine · Dynamic Import"]
        Main["src/main.js\nGSAP Orchestrator · Liquid Wave · A11y"]
        Label["src/rotulo.js\nCanvas 2D PBR + metalnessMap"]
        Can["src/lata.js\nThree.js · PMREM · 3D→2D Projection"]
        Fruits["src/frutas.js\n3-Layer Parallax · Repulsion · AABB Solver"]
        Bubbles["src/bolhas.js\nMulberry32 PRNG · 100% CSS"]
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
    Art["rotulo-*.webp"] --> Albedo["Canvas 2D Albedo\n2048×1024 + Vignette + Typography"]
    Art --> Metal["Canvas 2D Metalness\nSatin #5a5a5a · Matte Text #1c1c1c"]
    Albedo --> CanMat["MeshStandardMaterial\nCylinder Body"]
    Metal --> CanMat
    Studio["PMREMGenerator\n4 Softboxes + Overhead Key"] --> Env["scene.environment"]
    Alu["Brushed Aluminum\nCanvas 512×512"] --> CapMat["Lid · Base · Rivet"]
    Env --> WebGL["WebGLRenderer\nACESFilmic · Adaptive DPR"]
    CanMat --> WebGL
    CapMat --> WebGL
```

### Active Scene Elements per Layer (Desktop)

```mermaid
xychart-beta
    title "Active Scene Elements by Layer (Desktop)"
    x-axis ["Back Bubbles", "Front Bubbles", "Front Fruits", "Back Fruits", "Leaves", "3D Meshes", "PMREM Lights"]
    y-axis "Count" 0 --> 50
    bar [46, 14, 6, 3, 4, 5, 5]
```

<details>
<summary><strong>Math notes (UV aspect compensation, Mulberry32 PRNG &amp; AABB collision solver)</strong></summary>

1. **Cylindrical UV horizontal compensation (`src/rotulo.js`)**:
   - Cylinder unwrapped aspect ratio: $(2\pi r) / h = (2\pi \cdot 0.33) / 0.89 \approx 2.33$
   - Canvas 2D texture aspect ratio: $W / H = 2048 / 1024 = 2.00$
   - Scale factor applied before rasterizing typography: $S_X = \frac{h/H}{(2\pi r)/W} \approx 0.858$

2. **Pseudo-Gaussian bubble distribution (`src/bolhas.js`)**:
   - Averages three uniform **Mulberry32** PRNG draws (Irwin-Hall $n=3$): $x = (u_1 + u_2 + u_3) / 3$, naturally clustering carbonation around the center can without sharp clipping edges.

3. **Radial cursor repulsion & AABB solver (`src/frutas.js`)**:
   - Foreground fruits within $d < 400\text{px}$ of the cursor receive radial repulsion $F = (1 - d/400) \cdot 80\text{px}$, smoothed via exponential interpolation (`lerp = 0.1`) with proportional rotation torque.
   - Iterative separation (up to 4 passes) resolves overlaps against every `[data-livre]` rect plus the projected 2D bounding box of the 3D can label.

</details>

---

## Tech Stack

| Layer                | Technologies                                                       | Role                                                                 |
| :------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------- |
| **Framework & SSR**  | React 19, TanStack Start, TanStack Router, TanStack Query          | File-based routing, SSR streaming, SEO, per-request isolated state   |
| **3D & Graphics**    | Three.js (WebGL2), Canvas 2D API, Dynamic SVG                      | Procedural 3D can, PBR `metalnessMap`, `PMREM` studio, liquid wave   |
| **Motion & Physics** | GSAP 3, CSS Custom Properties, CSS `clip-path`                     | Choreography, elastic drag physics, compositor-only bubbles          |
| **Styling & Fonts**  | Tailwind CSS v4, Native CSS, Fontsource (`Syne`, `Geist Variable`) | Dynamic theme tokens, glassmorphism, zero external font requests     |
| **Build & Hosting**  | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             | Fast bundling, client/server code splitting, immutable asset caching |
| **Quality & CI**     | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  | Type safety, automated formatting/linting, unit test suite           |

---

## Controls & Accessibility

| Action             | Pointer / Touch                                 | Keyboard                                                     | Accessibility                                           |
| :----------------- | :---------------------------------------------- | :----------------------------------------------------------- | :------------------------------------------------------ |
| **Rotate 3D can**  | Drag horizontally across the can                | Focus `<canvas>` + <kbd>←</kbd> / <kbd>→</kbd>               | Elastic spring return + descriptive `aria-label`        |
| **Switch flavor**  | Click flavor spheres                            | <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> or arrows on selector | `role="radiogroup"` + `aria-live="polite"` updates      |
| **Info dialogs**   | Click _Botânicos_, _Onde Encontrar_, or _Sobre_ | <kbd>Tab</kbd> / <kbd>Shift+Tab</kbd> / <kbd>Esc</kbd>       | `role="dialog"`, `aria-modal="true"`, full focus trap   |
| **Reduced motion** | —                                               | OS preference (`prefers-reduced-motion`)                     | Replaces 3D dives/bubbles/parallax with calm crossfades |
| **No WebGL**       | Automatic                                       | Automatic                                                    | Transparent fallback to `lata-*.webp` studio renders    |

---

## Repository Layout

```text
orla/
├── .github/workflows/ci.yml    # CI pipeline: typecheck, lint, format, test & build
├── docs/
│   ├── assets/                 # Cover banner and flavor palette SVGs
│   ├── ARCHITECTURE.md         # Architecture deep-dive, math & diagrams
│   ├── DECISIONS.md            # Architecture Decision Records (ADRs)
│   └── DEPLOY.md               # Production build & Vercel deployment guide
├── public/                     # Favicon, Open Graph cover image & robots.txt
├── src/
│   ├── assets/                 # 33 local WebP assets (labels, cans, fruits, leaves)
│   ├── lib/                    # SSR error stack recovery & styled 500 fallback
│   ├── routes/                 # TanStack Start root shell and landing page
│   ├── test/                   # Vitest unit tests (routing, catalog, PRNG, SSR)
│   ├── bolhas.js               # Mulberry32 PRNG + 100% CSS carbonation bubbles
│   ├── frutas.js               # 3-layer parallax, radial repulsion & AABB solver
│   ├── lata.js                 # Procedural Three.js can + PMREM + adaptive DPR
│   ├── main.js                 # GSAP orchestrator, liquid wave & modal focus trap
│   ├── rotulo.js               # Canvas 2D PBR label generator (albedo + metalness)
│   ├── sabores.js              # SSOT: flavor catalog, links & WebP glob map
│   ├── router.tsx              # Per-request Router + QueryClient factory
│   ├── server.ts               # SSR server entry with h3 error normalization
│   └── start.ts                # Global error and CSRF middlewares
├── vercel.json                 # Vercel config (TanStack Start, gru1, headers)
├── vite.config.ts              # Vite 8 + TanStack Start + Nitro + React 19
└── package.json                # Canonical scripts & package metadata
```

---

## Running Locally

Requirements: **[Bun](https://bun.sh) v1.2+** and **Node.js v22+**.

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

Open `http://localhost:3000`.

### Quality Gates & Scripts

| Command                | Description                                                                  |
| :--------------------- | :--------------------------------------------------------------------------- |
| `bun run dev`          | Start Vite + TanStack Start dev server on `:3000`                            |
| `bun run build`        | Build production client, SSR, and Nitro output into `.output/`               |
| `bun run preview`      | Preview the production build locally                                         |
| `bun run typecheck`    | Run strict TypeScript check (`tsc --noEmit`)                                 |
| `bun run lint`         | Run ESLint 9 across TS/TSX/JS with React Hooks & Prettier                    |
| `bun run format:check` | Verify formatting with Prettier                                              |
| `bun run test`         | Execute Vitest unit test suite                                               |
| `bun run check`        | Run all gates in sequence (`typecheck → lint → format:check → test → build`) |
| `bun run clean`        | Clean local build, cache, and coverage artifacts                             |

---

## Documentation

| Document                              | Contents                                                                                 |
| :------------------------------------ | :--------------------------------------------------------------------------------------- |
| [Architecture](docs/ARCHITECTURE.md)  | SSR/client boundary, PBR pipeline, UV compensation, AABB collision solver                |
| [Decisions (ADRs)](docs/DECISIONS.md) | Why procedural 3D, Canvas 2D PBR labels, Mulberry32 CSS bubbles, and zero vendor lock-in |
| [Deployment Guide](docs/DEPLOY.md)    | Vercel configuration, `gru1` region, security headers, and post-deploy checklist         |
| [Contributing](CONTRIBUTING.md)       | Branch conventions, Conventional Commits, and PR validation                              |
| [Security](SECURITY.md)               | Private vulnerability reporting policy                                                   |
| [Changelog](CHANGELOG.md)             | Version history and release notes                                                        |

---

## License & Author

[MIT](LICENSE) · Built by **[Guilherme Esdras](https://developer.esdras.tech)** at **[Esdras Tech Solutions](https://esdras.tech)**.

<p align="center">
  <a href="https://orla-nu-coral.vercel.app">Live Demo</a> ·
  <a href="https://esdras.tech">esdras.tech</a> ·
  <a href="https://lab.esdras.tech">lab.esdras.tech</a> ·
  <a href="https://developer.esdras.tech">developer.esdras.tech</a> ·
  <a href="https://www.linkedin.com/company/esdras-tech">LinkedIn</a> ·
  <a href="mailto:contato@esdras.tech">contato@esdras.tech</a>
</p>
