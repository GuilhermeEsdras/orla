# Decisões Arquiteturais (ADRs) — ORLA

Registro conciso das principais decisões técnicas tomadas durante a concepção e refatoração do **ORLA**.

---

## ADR-001 — Lata 3D 100% Procedural em Three.js em vez de modelo `.glb`

- **Contexto**: modelos `.glb` fotorealistas com malha de alta densidade e mapas HDRI costumam adicionar entre 3 MB e 12 MB ao carregamento inicial.
- **Decisão**: sintetizar o corpo (`CylinderGeometry`), tampa e base côncava (`LatheGeometry`), anel lacre (`ExtrudeGeometry`), alumínio escovado (`CanvasTexture`) e estúdio de luz (`PMREMGenerator`) diretamente em `src/lata.js`.
- **Consequências**:
  - ✅ Zero bytes extras de geometria 3D ou mapas HDRI na rede.
  - ✅ Controle paramétrico total sobre cor do anel lacre, rim lights e pontos de projeção 3D→2D.
  - ⚠️ Alterações na silhueta física da lata exigem ajuste nos pontos de controle do perfil `LatheGeometry`.

---

## ADR-002 — Rótulo PBR Dinâmico via Canvas 2D + `metalnessMap`

- **Contexto**: cada sabor compartilha a mesma hierarquia tipográfica (`ZERO AÇÚCAR`, `orla`, nome do sabor, `350 ML`) sobre artes botânicas distintas.
- **Decisão**: gerar em tempo de execução duas texturas `2048×1024` (`map` sRGB e `metalnessMap`) em `src/rotulo.js`, aplicando compensação horizontal cilíndrica `SX`.
- **Consequências**:
  - ✅ Adicionar um novo sabor exige apenas uma imagem base de fundo, sem refazer tipografia em software 3D.
  - ✅ Contraste físico real entre fundo acetinado (`#5a5a5a`) e tipografia em verniz fosco (`#1c1c1c`).
  - ⚠️ Requer aguardar `document.fonts.load()` antes da primeira rasterização para evitar fallback de fonte do sistema.

---

## ADR-003 — Separação entre SSR (TanStack Start) e Módulos ES Nativos de Motion/3D

- **Contexto**: landing pages interativas ricas em WebGL/GSAP frequentemente sofrem com perda de SEO (SPA pura) ou gargalos de reconciliação React quando o estado de animação vive em `useState`.
- **Decisão**: manter a rota `/` em `src/routes/index.tsx` com marcação SSR completa e carregar `src/main.js` via `import()` dinâmico no cliente, retornando uma função `destruir()` no cleanup do `useEffect`.
- **Consequências**:
  - ✅ HTML completo e indexável no primeiro byte; bundle Three.js/GSAP não bloqueia o primeiro paint.
  - ✅ Loop de animação 100% fora do ciclo de re-render do React.
  - ✅ Compatibilidade garantida com React 19 StrictMode graças ao teardown com `AbortController` + `.dispose()`.

---

## ADR-004 — Bolhas Determinísticas com PRNG Mulberry32 em 100% CSS

- **Contexto**: animar 60 partículas via JavaScript/Canvas a cada frame consome CPU desnecessariamente quando a física é periódica.
- **Decisão**: gerar posições, tamanhos, velocidades e desvios uma única vez com PRNG Mulberry32 (`src/bolhas.js`), distribuídos via aproximação gaussiana `(r() + r() + r()) / 3`, delegando todo o movimento para animações CSS compositor-only (`translate`, `transform`).
- **Consequências**:
  - ✅ Custo praticamente nulo de JavaScript após o boot; execução na thread do compositor do navegador.
  - ✅ Composição visual reproduzível entre recarregamentos e determinística para testes unitários.

---

## ADR-005 — Assets WebP Locais e Pipeline Nativo Vite 8 + Nitro na Vercel

- **Contexto**: dependências de build proprietárias ou assets hospedados em CDNs efêmeros comprometem a longevidade e a portabilidade de projetos Open Source.
- **Decisão**: embutir todos os 33 assets `.webp` diretamente em `src/assets/` (resolvidos via `import.meta.glob` com hash de conteúdo pelo Vite) e usar `vite.config.ts` nativo com TanStack Start + Nitro + `vercel.json`.
- **Consequências**:
  - ✅ Repositório 100% autocontido, reproduzível offline e livre de vendor lock-in.
  - ✅ Cache imutável (`max-age=31536000, immutable`) automático nos assets gerados na Vercel.
