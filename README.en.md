<div align="center">
  <a href="https://esdras.tech">
    <img src="docs/assets/banner.png" alt="ORLA — Zero-sugar botanical sparkling beverage. Interactive 3D web experience built with Three.js, GSAP and TanStack Start by Esdras Tech Solutions." width="100%" />
  </a>

  <p><a href="README.md">Português (Brasil)</a> · <b>English</b></p>

  <h1>ORLA · Interactive 3D Experience</h1>

  <p>
    Editorial product landing page featuring a procedural 3D beverage can in <strong>Three.js</strong>, liquid wave choreography in <strong>GSAP</strong>,
    multi-layer particle physics with AABB collision avoidance, and SSR delivery via <strong>TanStack Start + Nitro</strong>.<br />
    Official Open Source portfolio showcase by <a href="https://esdras.tech"><strong>Esdras Tech Solutions</strong></a>.
  </p>

  <p>
    <a href="https://esdras.tech"><img alt="Esdras Tech Solutions" src="https://img.shields.io/badge/Esdras_Tech-esdras.tech-b8620a?style=for-the-badge&logoColor=white" /></a>
    <a href="https://lab.esdras.tech"><img alt="Esdras Tech Lab" src="https://img.shields.io/badge/Showcase-lab.esdras.tech-168a52?style=for-the-badge&logoColor=white" /></a>
    <a href="docs/ARCHITECTURE.md"><img alt="Architecture" src="https://img.shields.io/badge/Docs-Architecture-6e2494?style=for-the-badge&logoColor=white" /></a>
    <a href="docs/DEPLOY.md"><img alt="Deploy on Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" /></a>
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
    <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-f5efe6?style=flat-square&labelColor=14110f" /></a>
  </p>

  <hr />
</div>

## ✨ Overview

**ORLA** is a visual engineering and interactive WebGL portfolio showcase crafted by **[Esdras Tech Solutions](https://esdras.tech)** for a conceptual zero-sugar Brazilian botanical sparkling beverage brand.

It demonstrates how a rich, tactile 3D product experience can ship without sacrificing web fundamentals:

- **Instant semantic SSR & SEO** powered by **TanStack Start + Nitro**;
- **Zero external `.glb` or `.hdr` downloads** — the 350 ml aluminum can, brushed metal texture, studio softboxes (`PMREMGenerator`), and PBR labels are all synthesized procedurally;
- **Decoupled animation architecture** — Three.js and GSAP run in framework-free ES modules dynamically imported on the client, completely outside React's re-render loop;
- **First-class accessibility & resilience** — full keyboard controls, WAI-ARIA modal focus traps, `prefers-reduced-motion` support, adaptive DPR scaling, and seamless photographic fallback when WebGL is unavailable.

---

## ⚙️ Visual Engineering Highlights

| Technical Challenge                       | How ORLA Solves It                                                                                                                                                                                         | Module                                                         |
| :---------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------- |
| **Zero-GLB 3D beverage can**              | Procedural `CylinderGeometry` body (128 radial segments), `LatheGeometry` top rim & concave base, beveled `ExtrudeGeometry` pull-tab, and canvas-generated brushed aluminum.                               | [`src/lata.js`](src/lata.js)                                   |
| **Studio PBR lighting without HDRI**      | Synthesizes a gradient dome, 4 vertical softboxes, and an overhead key panel compiled into an environment map via `PMREMGenerator` + `ACESFilmicToneMapping`.                                              | [`src/lata.js`](src/lata.js)                                   |
| **Distortion-free cylindrical labels**    | Generates `2048×1024` sRGB albedo + `metalnessMap` textures in Canvas 2D with horizontal UV aspect compensation (`SX ≈ 0.858`) so typography wraps accurately around the cylinder.                         | [`src/rotulo.js`](src/rotulo.js)                               |
| **Collision-aware 3D & fruit layout**     | Reads `[data-livre]` DOM boxes to center/scale the 3D can in the free column gap and runs a 4-pass AABB solver + 3D→2D label projection so fruits never obscure headlines or CTAs.                         | [`src/lata.js`](src/lata.js), [`src/frutas.js`](src/frutas.js) |
| **60 FPS liquid flavor wave**             | Evaluates 32 dual-sine wave points per frame into synchronized CSS `clip-path: polygon(...)` and SVG stroke paths coordinated with the 3D dive-and-bounce choreography.                                    | [`src/main.js`](src/main.js)                                   |
| **Zero-CPU carbonation bubbles**          | Deterministic **Mulberry32** PRNG + Irwin-Hall ($n=3$) pseudo-Gaussian spread populates 60 particles once; all buoyant motion runs on CSS compositor animations.                                           | [`src/bolhas.js`](src/bolhas.js)                               |
| **Adaptive performance & clean teardown** | Monitors FPS in 2-second windows (stepping down DPR if < 40 FPS), pauses rendering via `IntersectionObserver` + `visibilitychange`, and cleans up all GPU resources with `AbortController` + `.dispose()`. | [`src/lata.js`](src/lata.js), [`src/main.js`](src/main.js)     |

---

## 🧩 Architecture

```mermaid
flowchart TB
    subgraph SSR["SSR Layer · TanStack Start + Nitro"]
        Server["src/server.ts\nSSR Wrapper + Error Capture"]
        Start["src/start.ts\nError & CSRF Middleware"]
        Root["src/routes/__root.tsx\nHTML Shell · Self-hosted Fonts · CSS"]
        Page["src/routes/index.tsx\nSemantic Markup · SEO · [data-livre]"]
        Server --> Start --> Root --> Page
    end

    subgraph SSOT["Single Source of Truth"]
        Catalog["src/sabores.js\nCompany Data · Flavors · 33 Local WebPs"]
    end

    subgraph Client["Client Engine · Dynamic Import"]
        Main["src/main.js\nGSAP Orchestrator · Liquid Wave · A11y"]
        Label["src/rotulo.js\nCanvas 2D Albedo + metalnessMap"]
        Can["src/lata.js\nThree.js PBR · PMREM · 3D→2D Projection"]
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

---

## 🛠️ Tech Stack

| Layer                        | Technologies                                                       |
| :--------------------------- | :----------------------------------------------------------------- |
| **Framework & SSR**          | React 19, TanStack Start, TanStack Router, TanStack Query          |
| **3D & Procedural Graphics** | Three.js (WebGL2), Canvas 2D API, Dynamic SVG                      |
| **Motion & Physics**         | GSAP 3, CSS Custom Properties, CSS `clip-path`                     |
| **Styling & Typography**     | Tailwind CSS v4, Native CSS, Fontsource (`Syne`, `Geist Variable`) |
| **Build & Deployment**       | Vite 8, Nitro v3, Bun, Vercel (`gru1`)                             |
| **Quality & CI**             | TypeScript Strict, ESLint 9, Prettier 3, Vitest 4, GitHub Actions  |

---

## 🚀 Running Locally

Requirements: **[Bun](https://bun.sh) v1.2+** and **Node.js v22+**.

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

Open `http://localhost:3000`. Run all quality gates before committing:

```bash
bun run check   # typecheck -> lint -> format:check -> test -> production build
```

---

## 📚 Documentation

- [Architecture Deep-Dive (pt-BR)](docs/ARCHITECTURE.md)
- [Architecture Decision Records (pt-BR)](docs/DECISIONS.md)
- [Build & Vercel Deployment Guide (pt-BR)](docs/DEPLOY.md)
- [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

---

## 🏢 Esdras Tech Solutions

Built and maintained by **[Esdras Tech Solutions](https://esdras.tech)** (João Pessoa, Brazil):

- 🌐 Website: [esdras.tech](https://esdras.tech)
- 🧪 Project Lab: [lab.esdras.tech](https://lab.esdras.tech)
- 👨‍💻 Engineering Portfolio: [developer.esdras.tech](https://developer.esdras.tech)
- 🔗 Links: [bio.esdras.tech](https://bio.esdras.tech)
- 💬 WhatsApp: [(83) 9 9155-3939](https://wa.me/5583991553939)
- ✉️ Email: [contato@esdras.tech](mailto:contato@esdras.tech)
- 📸 Instagram: [@esdras.tech](https://instagram.com/esdras.tech) · 💼 LinkedIn: [esdras-tech](https://www.linkedin.com/company/esdras-tech)

<p align="center">
  Licensed under <a href="LICENSE"><strong>MIT</strong></a> · Built by <a href="https://developer.esdras.tech"><strong>Guilherme Esdras</strong></a> · <strong>© 2026 Esdras Tech Solutions</strong>
</p>
