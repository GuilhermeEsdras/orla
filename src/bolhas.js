/**
 * @file Sistema de bolhas de gaseificação fina 100% acelerado em CSS.
 *
 * Em vez de ocupar CPU/GPU em um loop `requestAnimationFrame` para dezenas de bolhas,
 * cada partícula recebe variáveis CSS (`--x`, `--s`, `--d`, `--dl`, `--drift`, `--sway`,
 * `--sd`, `--o`) geradas por um PRNG determinístico (Mulberry32) e anima diretamente no
 * compositor do navegador via `translate` e `transform`.
 */

/**
 * Gerador pseudoaleatório determinístico **Mulberry32** (32 bits).
 *
 * Garante que a composição das bolhas seja reproduzível para uma mesma semente,
 * facilitando depuração visual e testes unitários determinísticos.
 *
 * @param {number} seed Semente numérica inicial.
 * @returns {() => number} Função geradora no intervalo semiaberto `[0, 1)`.
 */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Popula um container DOM com bolhas ascendentes distribuídas em sino ao redor do centro.
 *
 * - Posição X usa média de 3 amostras uniformes (aproximação da distribuição normal),
 *   concentrando a perlage ao redor da lata no eixo central.
 * - Diâmetro usa curva de potência `r^2.2`, privilegiando microbolhas com poucas bolhas maiores.
 * - Duração decai suavemente para bolhas maiores (simulando empuxo hidrostático).
 *
 * @param {HTMLElement | null} el Container DOM alvo.
 * @param {object} [opts] Parâmetros de geração.
 * @param {number} [opts.n=40] Quantidade total de bolhas.
 * @param {number} [opts.seed=7] Semente do PRNG Mulberry32.
 * @param {number} [opts.min=3] Diâmetro mínimo em pixels.
 * @param {number} [opts.max=14] Diâmetro máximo em pixels.
 * @param {number} [opts.lento=1] Fator multiplicador de duração (menor = mais rápido).
 * @returns {() => void} Função de limpeza que remove as bolhas inseridas.
 */
export function criarBolhas(el, { n = 40, seed = 7, min = 3, max = 14, lento = 1 } = {}) {
  if (!el || n <= 0) return () => {};

  const r = rng(seed);
  const frag = document.createDocumentFragment();
  const nos = [];

  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "bolha";

    // Aproximação gaussiana (Irwin-Hall, k=3): concentra partículas no centro horizontal
    const centro = (r() + r() + r()) / 3;
    const tam = min + Math.pow(r(), 2.2) * (max - min);
    const dur = (7 + r() * 9) * lento * (1.2 - tam / Math.max(max, 1) / 2);

    b.style.setProperty("--x", `${(centro * 100).toFixed(2)}%`);
    b.style.setProperty("--s", `${tam.toFixed(1)}px`);
    b.style.setProperty("--d", `${dur.toFixed(2)}s`);
    b.style.setProperty("--dl", `${(-r() * dur).toFixed(2)}s`);
    b.style.setProperty("--drift", `${((r() - 0.5) * 120).toFixed(0)}px`);
    b.style.setProperty("--sway", `${(4 + r() * 14).toFixed(0)}px`);
    b.style.setProperty("--sd", `${(1.6 + r() * 2.4).toFixed(2)}s`);
    b.style.setProperty("--o", `${(0.35 + r() * 0.55).toFixed(2)}`);

    frag.appendChild(b);
    nos.push(b);
  }

  el.appendChild(frag);

  return () => {
    for (const no of nos) no.remove();
  };
}
