# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo seguindo o formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento [SemVer](https://semver.org/).

## [1.0.0] - 2026-12-07

### Adicionado

- Lançamento oficial Open Source sob licença MIT pela **Esdras Tech Solutions**.
- Lata 3D procedural de 350 ml em Three.js com tampa/fundo `LatheGeometry`, anel lacre extrudado, alumínio escovado procedural e iluminação de estúdio `PMREMGenerator`.
- Gerador dinâmico de rótulos PBR (`CanvasTexture` 2048×1024 + `metalnessMap` com compensação de aspecto cilíndrico).
- Sistema de frutas e folhas em 3 camadas com parallax de cursor, repulsão física radial e solver iterativo AABB contra elementos `[data-livre]` e projeção 3D→2D da lata.
- Transição líquida senoidal via `clip-path` + onda SVG sincronizada, bolhas determinísticas 100% CSS (PRNG Mulberry32) e suporte completo a `prefers-reduced-motion` e fallback sem WebGL.
- Pipeline nativo TanStack Start + Nitro pronto para deploy na Vercel (`vercel.json`) e CI automatizado no GitHub Actions.
- Documentação técnica completa (`README.md`, `README.en.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/DEPLOY.md`) e suíte de testes unitários com Vitest.
