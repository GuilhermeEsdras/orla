/**
 * @fileoverview Sistema de composição botânica em 3 camadas de profundidade
 * (`folhas`, `fundo`, `frente`) com parallax de cursor, repulsão física radial
 * e solver iterativo de colisão AABB contra elementos `[data-livre]` e a lata 3D.
 */

import gsap from "gsap";
import { obterImagem } from "./sabores.js";

/**
 * Coordenadas percentuais base por breakpoint:
 * `[tamanhoPx, posX%, posY%, opacidadeOpcional]`.
 */
const POSICOES = {
  desk: {
    frente: [
      [170, 60, 82],
      [100, 59, 31],
      [250, 27, 77],
      [140, 36.5, 55],
      [120, 86, 63],
      [180, 45, 75],
    ],
    fundo: [
      [80, 15, 40, 0.65],
      [70, 50, 55, 0.6],
      [75, 80, 35, 0.7],
    ],
    folhas: [
      [60, 10, 15, 0.8],
      [140, 40, 80, 0.4],
      [80, 70, 75, 0.7],
      [120, 85, 20, 0.3],
    ],
  },
  mob: {
    frente: [
      [118, 15, 30],
      [132, 84, 72],
      [66, 83, 20],
      [92, 19, 82],
    ],
    fundo: [
      [54, 30, 54, 0.65],
      [50, 72, 42, 0.6],
    ],
    folhas: [
      [52, 9, 9, 0.7],
      [96, 90, 92, 0.35],
    ],
  },
};

/** Fatores de deslocamento parallax (em px) por plano de profundidade. */
const FATOR_PARALLAX = { frente: 60, fundo: -30, folhas: -15 };

/** Parâmetros do campo de repulsão do ponteiro nas frutas de primeiro plano. */
const RAIO_REPULSAO_PX = 400;
const FORCA_REPULSAO_PX = 80;
const ITERACOES_COLISAO = 4;

/** Verifica interseção estrita entre dois retângulos alinhados aos eixos (AABB). */
const retangulosSobrepoem = (a, b) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/**
 * Pré-carrega em paralelo um conjunto de imagens do catálogo para evitar piscar
 * durante trocas de sabor.
 *
 * @param {readonly string[]} nomes - Chaves de imagem registradas em `src/sabores.js`.
 * @returns {Promise<void[]>}
 */
export function preCarregar(nomes) {
  return Promise.all(
    nomes.map(
      (nome) =>
        new Promise((resolve) => {
          const url = obterImagem(nome);
          if (!url) {
            resolve();
            return;
          }
          const img = new Image();
          img.onload = img.onerror = () => resolve();
          img.src = url;
        }),
    ),
  );
}

/**
 * Cria e controla o conjunto de frutas e folhas flutuantes no palco.
 *
 * @param {{
 *   palco: HTMLElement,
 *   camadas: { folhas: HTMLElement, fundo: HTMLElement, frente: HTMLElement },
 *   sabor: import("./sabores.js").Sabor,
 *   celular: () => boolean,
 *   reduz: boolean,
 *   livres: () => HTMLElement[],
 *   lata: ReturnType<import("./lata.js").criarLata> | null,
 * }} config
 */
export function criarFrutas({ palco, camadas, sabor, celular, reduz, livres, lata }) {
  const ac = new AbortController();
  const { signal } = ac;

  let itens = [];
  let saborAtual = sabor;
  const mouse = { x: -9999, y: -9999, nx: 0, ny: 0 };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.nx = e.clientX / window.innerWidth - 0.5;
      mouse.ny = e.clientY / window.innerHeight - 0.5;
    },
    { signal },
  );

  function selecionarAsset(camada, indice, s) {
    if (camada === "folhas") return s.folhas[indice % s.folhas.length];
    if (camada === "fundo") return s.frutas[(indice * 2 + 1) % s.frutas.length];
    return s.frutas[indice % s.frutas.length];
  }

  function posicionar(item) {
    item.el.style.left = `${item.x}%`;
    item.el.style.top = `${item.y}%`;
  }

  function iniciarFlutuacao(item) {
    const ehFolha = item.camada === "folhas";
    const duracao = ehFolha ? 9 + Math.random() * 6 : 5 + Math.random() * 6;
    item.flutTween = gsap.fromTo(
      item.img,
      { y: ehFolha ? -20 : -15, rotation: ehFolha ? -15 : -6 },
      {
        y: ehFolha ? 20 : 15,
        rotation: ehFolha ? 15 : 6,
        duration: duracao,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: -Math.random() * duracao,
      },
    );
  }

  function limparItens() {
    for (const item of itens) {
      item.flutTween?.kill();
      gsap.killTweensOf(item.el);
      item.el.remove();
    }
    itens = [];
  }

  function montar(s) {
    limparItens();
    const mapaPosicoes = celular() ? POSICOES.mob : POSICOES.desk;

    for (const camada of ["folhas", "fundo", "frente"]) {
      mapaPosicoes[camada].forEach(([tam, x, y, opacidade], indice) => {
        const el = document.createElement("div");
        el.className = "fruta";
        el.style.width = `${tam}px`;
        gsap.set(el, { xPercent: -50, yPercent: -50 });

        const mov = document.createElement("div");
        mov.className = "fruta-mov";

        const img = document.createElement("img");
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.src = obterImagem(selecionarAsset(camada, indice, s));

        mov.appendChild(img);
        el.appendChild(mov);
        camadas[camada].appendChild(el);

        const item = {
          el,
          mov,
          img,
          camada,
          i: indice,
          tam,
          x,
          y,
          op: opacidade ?? 1,
          ox: 0,
          oy: 0,
          px: 0,
          py: 0,
          rot: 0,
          flutTween: null,
          setX: gsap.quickSetter(mov, "x", "px"),
          setY: gsap.quickSetter(mov, "y", "px"),
          setR: gsap.quickSetter(mov, "rotation", "deg"),
        };

        posicionar(item);
        el.style.opacity = "0";
        if (!reduz) iniciarFlutuacao(item);
        itens.push(item);
      });
    }

    desviar();
  }

  function calcularCaixaItem(item) {
    const r = palco.getBoundingClientRect();
    const cx = r.left + (item.x / 100) * r.width + item.ox;
    const cy = r.top + (item.y / 100) * r.height + item.oy;
    const proporcao =
      item.img.naturalHeight && item.img.naturalWidth
        ? item.img.naturalHeight / item.img.naturalWidth
        : 0.85;
    const altura = item.tam * proporcao;
    const margemSeguranca = 16 + (item.camada === "frente" ? 15 : 0);

    return {
      left: cx - item.tam / 2 - margemSeguranca,
      right: cx + item.tam / 2 + margemSeguranca,
      top: cy - altura / 2 - margemSeguranca,
      bottom: cy + altura / 2 + margemSeguranca,
    };
  }

  /**
   * Solver iterativo de colisão AABB: empurra frutas da frente e do fundo para fora
   * dos obstáculos `[data-livre]` e da projeção do rótulo/lata 3D pelo menor vetor
   * de escape disponível.
   *
   * @param {boolean} [evitarLata=false] - Quando verdadeiro, também evita a silhueta inteira da lata.
   */
  function desviar(evitarLata = false) {
    const obstaculos = livres()
      .map((el) => el.getBoundingClientRect())
      .filter((b) => b.width > 0);

    if (lata) obstaculos.push(lata.caixaTexto());
    if (lata && evitarLata) obstaculos.push(lata.caixaLata());

    for (const item of itens) {
      if (item.camada === "folhas") continue;
      item.ox = 0;
      item.oy = 0;

      for (let iter = 0; iter < ITERACOES_COLISAO; iter++) {
        const caixa = calcularCaixaItem(item);
        const colisor = obstaculos.find((o) => retangulosSobrepoem(caixa, o));
        if (!colisor) break;

        const escapes = [
          [colisor.left - caixa.right, 0],
          [colisor.right - caixa.left, 0],
          [0, colisor.top - caixa.bottom],
          [0, colisor.bottom - caixa.top],
        ];
        escapes.sort((p, q) => Math.abs(p[0] + p[1]) - Math.abs(q[0] + q[1]));
        item.ox += escapes[0][0];
        item.oy += escapes[0][1];
      }

      gsap.set(item.el, { x: item.ox, y: item.oy });
    }
  }

  function entrar() {
    const r = palco.getBoundingClientRect();
    const embaralhados = [...itens].sort(() => Math.random() - 0.5);

    embaralhados.forEach((item, ordem) => {
      const dx = r.width / 2 - (item.x / 100) * r.width;
      const dy = r.height / 2 - (item.y / 100) * r.height;

      if (reduz) {
        gsap.to(item.el, { opacity: item.op, duration: 0.8, delay: ordem * 0.03 });
        return;
      }

      gsap.fromTo(
        item.el,
        { x: dx, y: dy, scale: 0.2, opacity: 0 },
        {
          x: item.ox,
          y: item.oy,
          scale: 1,
          opacity: item.op,
          duration: 1.3,
          ease: "back.out(1.5)",
          delay: ordem * 0.05,
        },
      );
    });
  }

  function trocar(novoSabor) {
    const r = palco.getBoundingClientRect();
    const carregamento = preCarregar([...novoSabor.frutas, ...novoSabor.folhas]);

    if (reduz) {
      return gsap
        .timeline()
        .to(
          itens.map((i) => i.el),
          { opacity: 0, duration: 0.3 },
        )
        .add(() => {
          itens.forEach((item) => {
            item.img.src = obterImagem(selecionarAsset(item.camada, item.i, novoSabor));
          });
        })
        .to(
          itens.map((i) => i.el),
          { opacity: (k) => itens[k]?.op ?? 1, duration: 0.5 },
        );
    }

    const ordemQueda = [...itens].sort((a, b) => b.y - a.y);
    const tlQueda = gsap.timeline();
    ordemQueda.forEach((item, n) => {
      tlQueda.to(
        item.el,
        {
          y: r.height * (1.05 - item.y / 100) + item.tam + 60,
          rotation: (Math.random() - 0.5) * 220,
          duration: 0.62,
          ease: "power2.in",
        },
        n * 0.035,
      );
    });

    return new Promise((concluir) => {
      tlQueda.then(async () => {
        await carregamento;
        const base = celular() ? POSICOES.mob : POSICOES.desk;

        for (const item of itens) {
          const [, bx, by] = base[item.camada][item.i];
          item.x = Math.min(92, Math.max(8, bx + (Math.random() - 0.5) * 8));
          item.y = Math.min(92, Math.max(8, by + (Math.random() - 0.5) * 8));
          posicionar(item);
          item.img.src = obterImagem(selecionarAsset(item.camada, item.i, novoSabor));
        }

        desviar(true);

        const tlSubida = gsap.timeline({ onComplete: concluir });
        [...itens]
          .sort(() => Math.random() - 0.5)
          .forEach((item, n) => {
            tlSubida.fromTo(
              item.el,
              {
                y: r.height * (1.05 - item.y / 100) + item.tam + 60,
                x: item.ox,
                rotation: (Math.random() - 0.5) * 60,
              },
              {
                y: item.oy,
                rotation: 0,
                duration: 1.05 + Math.random() * 0.4,
                ease: "back.out(1.15)",
              },
              n * 0.04,
            );
          });
      });
    });
  }

  function tick() {
    const repulsaoAtiva = !celular() && !reduz;

    for (const item of itens) {
      const fator = FATOR_PARALLAX[item.camada];
      let alvoX = reduz ? 0 : mouse.nx * fator;
      let alvoY = reduz ? 0 : mouse.ny * fator;
      let alvoRot = 0;

      if (repulsaoAtiva && item.camada === "frente") {
        const b = item.el.getBoundingClientRect();
        const dx = b.left + b.width / 2 - mouse.x;
        const dy = b.top + b.height / 2 - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < RAIO_REPULSAO_PX && dist > 0.1) {
          const impulso = (1 - dist / RAIO_REPULSAO_PX) * FORCA_REPULSAO_PX;
          alvoX += (dx / dist) * impulso;
          alvoY += (dy / dist) * impulso;
          alvoRot = impulso * 0.25 * Math.sign(dx);
        }
      }

      // Amortecimento exponencial (lerp 0.1) para movimento orgânico
      item.px += (alvoX - item.px) * 0.1;
      item.py += (alvoY - item.py) * 0.1;
      item.rot += (alvoRot - item.rot) * 0.1;

      item.setX(item.px);
      item.setY(item.py);
      item.setR(item.rot);
    }
  }

  gsap.ticker.add(tick);

  let eraCelular = celular();
  window.addEventListener(
    "resize",
    () => {
      if (celular() !== eraCelular) {
        eraCelular = celular();
        montar(saborAtual);
        gsap.set(
          itens.map((i) => i.el),
          { opacity: (k) => itens[k]?.op ?? 1 },
        );
      } else {
        desviar();
      }
    },
    { signal },
  );

  function destruir() {
    ac.abort();
    gsap.ticker.remove(tick);
    limparItens();
  }

  montar(sabor);

  return {
    entrar,
    desviar,
    destruir,
    trocar: (novoSabor) => {
      saborAtual = novoSabor;
      return trocar(novoSabor);
    },
  };
}
