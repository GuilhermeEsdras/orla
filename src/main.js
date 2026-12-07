/**
 * @file Orquestrador client-side da experiência interativa ORLA.
 *
 * Responsabilidades:
 * 1. Aguardar fontes web self-hosted (`Syne` e `Geist Variable`) antes de desenhar rótulos Canvas2D.
 * 2. Configurar paleta CSS dinâmica, bolhas de gaseificação e links de conversão.
 * 3. Coreografar entrada tipográfica e da lata 3D (com fallback fotográfico sem WebGL).
 * 4. Coordenar transições de sabor: onda líquida senoidal (`clip-path` + SVG),
 *    rotação da lata, queda/retorno das frutas e explosão elástica no seletor.
 * 5. Gerenciar acessibilidade: atalhos de teclado (`1`-`3`, setas, `Escape`),
 *    menu responsivo e focus trap nos diálogos modais.
 */

import gsap from "gsap";
import { SABORES, obterImagem, linkWhats, msgPedido, MSG_REVENDA } from "./sabores.js";
import { criarRotulo, disporRotulo } from "./rotulo.js";
import { criarLata, suportaWebGL } from "./lata.js";
import { criarFrutas, preCarregar } from "./frutas.js";
import { criarBolhas } from "./bolhas.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ehCelular = () => window.innerWidth < 1200;
const caixasLivres = () => $$("[data-livre]");

let limpezaAtiva = null;

/**
 * Aplica os tokens de cor CSS do sabor informado em um elemento alvo.
 * @param {HTMLElement} el
 * @param {import("./sabores.d.ts").Sabor} sabor
 */
function aplicarCores(el, sabor) {
  el.style.setProperty("--bg-inner", sabor.fundo[0]);
  el.style.setProperty("--bg-mid", sabor.fundo[1]);
  el.style.setProperty("--bg-outer", sabor.fundo[2]);
  el.style.setProperty("--contorno", sabor.contorno);
  el.style.setProperty("--realce", sabor.realce);
}

/**
 * Inicializa toda a camada de movimento, 3D e interação da página.
 * Retorna uma função de limpeza idempotente para desmontagem segura em React StrictMode / SPA.
 *
 * @returns {Promise<() => void>}
 */
export async function iniciar() {
  if (limpezaAtiva) return limpezaAtiva;

  const controller = new AbortController();
  const { signal } = controller;
  let desmontado = false;
  const timers = new Set();
  const texturasGeradas = [];
  let lata = null;
  let frutas = null;
  let limparBolhasTras = () => {};
  let limparBolhasFrente = () => {};

  const agendar = (fn, ms) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!desmontado) fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const destruir = () => {
    if (desmontado) return;
    desmontado = true;
    limpezaAtiva = null;
    controller.abort();
    for (const id of timers) window.clearTimeout(id);
    timers.clear();
    limparBolhasTras();
    limparBolhasFrente();
    frutas?.destruir();
    lata?.destruir();
    for (const tex of texturasGeradas) disporRotulo(tex);
    texturasGeradas.length = 0;
  };
  limpezaAtiva = destruir;

  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raiz = document.documentElement;
  let idx = 0;
  let trocando = false;

  // Garante carregamento das fontes antes de compor o rótulo Canvas2D
  await Promise.all([
    document.fonts.load("700 100px Syne"),
    document.fonts.load("400 16px 'Geist Variable'"),
  ]).catch(() => {});

  if (desmontado) return destruir;

  aplicarCores(raiz, SABORES[0]);
  const palco = $("#palco");
  const camadas = {
    folhas: $("#camada-folhas"),
    fundo: $("#camada-fundo"),
    frente: $("#camada-frente"),
  };

  if (!reduz) {
    limparBolhasTras = criarBolhas($("#bolhas-tras"), { n: 46, seed: 11, min: 3, max: 15 });
    limparBolhasFrente = criarBolhas($("#bolhas-frente"), {
      n: 14,
      seed: 29,
      min: 2,
      max: 7,
      lento: 0.8,
    });
  }

  // ---------- Botão CTA & links comerciais WhatsApp ----------
  const cta = $("#cta");
  const atualizarLinks = () => {
    if (cta) cta.href = linkWhats(msgPedido(SABORES[idx]));
  };
  atualizarLinks();
  $$("[data-revenda]").forEach((a) => {
    a.href = linkWhats(MSG_REVENDA);
  });

  const liqBolhas = $(".cta-bolhas");
  if (liqBolhas && liqBolhas.childElementCount === 0) {
    for (let i = 0; i < 8; i++) {
      const b = document.createElement("i");
      b.style.left = `${8 + i * 12}%`;
      b.style.animationDelay = `${(i * 0.23).toFixed(2)}s`;
      liqBolhas.appendChild(b);
    }
  }

  // ---------- Coreografia de entrada tipográfica ----------
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (reduz) {
    tl.to(".entra", { opacity: 1, duration: 0.6, stagger: 0.05 });
  } else {
    tl.fromTo("#topo", { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 })
      .fromTo(
        ".titulo-linha > span",
        { yPercent: 110, rotate: 4, opacity: 0 },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 1.1, stagger: 0.12 },
        "-=0.5",
      )
      .fromTo(
        ".entra-seq",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
        "-=0.6",
      )
      .fromTo(
        ".origem-linha > span",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, stagger: 0.1 },
        "-=0.5",
      )
      .fromTo("#rodape", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.5");
  }
  gsap.set(".entra", { visibility: "visible" });

  // ---------- Lata 3D WebGL (com fallback fotográfico progressivo) ----------
  const canvas = $("#lata");
  const foto = $("#lata-foto");
  const temWebGL = suportaWebGL();

  await new Promise((res) => agendar(res, 300 + tl.duration() * 300));
  if (desmontado) return destruir;

  if (temWebGL && canvas) {
    try {
      const texturas = await Promise.all(SABORES.map((s) => criarRotulo(s, obterImagem(s.rotulo))));
      if (desmontado) {
        texturas.forEach(disporRotulo);
        return destruir;
      }
      texturasGeradas.push(...texturas);
      lata = criarLata({
        canvas,
        palco,
        texturas,
        contorno: SABORES[0].contorno,
        reduz,
        livres: caixasLivres,
        celular: ehCelular,
      });
      lata.entrar();
    } catch (erro) {
      console.warn("Lata 3D indisponível, ativando fallback fotográfico:", erro);
      lata = null;
    }
  }

  if (!lata && canvas && foto) {
    canvas.hidden = true;
    foto.hidden = false;
    foto.src = obterImagem(SABORES[0].lata);
    gsap.fromTo(foto, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.5 });
  }

  // ---------- Camadas de frutas e folhas ----------
  frutas = criarFrutas({
    palco,
    camadas,
    sabor: SABORES[0],
    celular: ehCelular,
    reduz,
    livres: caixasLivres,
    lata,
  });
  agendar(() => frutas?.entrar(), 250);

  const agendarOcioso = window.requestIdleCallback || ((fn) => agendar(fn, 1500));
  agendarOcioso(() => {
    if (!desmontado) {
      preCarregar(SABORES.slice(1).flatMap((s) => [...s.frutas, ...s.folhas, s.lata]));
    }
  });

  window.addEventListener("resize", () => lata && frutas?.desviar(), { signal });

  // ---------- Seletor de sabores ----------
  const opcoes = $$(".op");
  const marcar = () => {
    opcoes.forEach((o, i) => {
      o.setAttribute("aria-checked", String(i === idx));
      o.tabIndex = i === idx ? 0 : -1;
      o.classList.toggle("ativa", i === idx);
    });
  };
  marcar();

  function estourar(op) {
    if (reduz) return;
    const vidro = $(".op-vidro", op);
    gsap
      .timeline()
      .to(vidro, { scaleX: 1.16, scaleY: 0.84, duration: 0.12, ease: "power2.out" })
      .to(vidro, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.1, 0.35)" });

    const anel = document.createElement("span");
    anel.className = "op-anel";
    op.appendChild(anel);
    gsap.fromTo(
      anel,
      { scale: 1, opacity: 0.9 },
      {
        scale: 1.9,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        onComplete: () => anel.remove(),
      },
    );

    for (let i = 0; i < 10; i++) {
      const gota = document.createElement("span");
      gota.className = "op-gota";
      op.appendChild(gota);
      const ang = (i / 10) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 60 + Math.random() * 40;
      gsap.fromTo(
        gota,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        {
          x: Math.cos(ang) * dist,
          y: Math.sin(ang) * dist,
          scale: 0.3,
          opacity: 0,
          duration: 0.7 + Math.random() * 0.2,
          ease: "power2.out",
          onComplete: () => gota.remove(),
        },
      );
    }
  }

  function atualizarDestaque(s, i) {
    const els = [$("#d-num"), $("#d-nome"), $("#d-preco")];
    const trocarTexto = () => {
      const numEl = $("#d-num b");
      if (numEl) numEl.textContent = String(i + 1).padStart(2, "0");
      const nomeEl = $("#d-nome");
      if (nomeEl) nomeEl.textContent = s.nome;
      const precoEl = $("#d-preco");
      if (precoEl) precoEl.textContent = `${s.preco} · lata 350 ml`;
    };

    if (reduz) {
      trocarTexto();
      return;
    }

    gsap
      .timeline()
      .to(els, {
        y: -18,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.3,
        stagger: 0.05,
        ease: "power2.in",
      })
      .add(trocarTexto)
      .fromTo(
        els,
        { y: 22, opacity: 0, filter: "blur(6px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, stagger: 0.05, ease: "power3.out" },
      );
  }

  // ---------- Onda líquida de preenchimento na troca de sabor ----------
  const fundoNovo = $("#fundo-novo");
  const linhaOnda = $("#fundo-novo-linha path");
  const linhaSvg = $("#fundo-novo-linha");
  const liqBolhasFundo = $("#fundo-novo .liq-bolhas");

  if (liqBolhasFundo && liqBolhasFundo.childElementCount === 0) {
    for (let i = 0; i < 26; i++) {
      const b = document.createElement("span");
      b.style.left = `${Math.random() * 100}%`;
      b.style.setProperty("--s", `${3 + Math.random() * 8}px`);
      b.style.animationDelay = `${(-Math.random() * 2).toFixed(2)}s`;
      b.style.animationDuration = `${(1.4 + Math.random() * 1.6).toFixed(2)}s`;
      liqBolhasFundo.appendChild(b);
    }
  }

  function encherLiquido(s) {
    aplicarCores(fundoNovo, s);
    const st = { nivel: 0, amp: 0 };
    fundoNovo.hidden = false;
    linhaSvg.hidden = false;

    const desenharOnda = () => {
      const t = performance.now() / 1000;
      const base = 108 - st.nivel * 124;
      const pts = [];
      for (let i = 0; i < 32; i++) {
        const x = (i / 31) * 100;
        const y =
          base + st.amp * (Math.sin(x * 0.14 + t * 3.2) * 2.4 + Math.sin(x * 0.06 - t * 2.1) * 1.8);
        pts.push([x, y]);
      }
      fundoNovo.style.clipPath = `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")},100% 100%,0% 100%)`;
      linhaOnda.setAttribute(
        "d",
        "M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L"),
      );
    };

    gsap.ticker.add(desenharOnda);
    return gsap
      .timeline({
        onComplete: () => {
          gsap.ticker.remove(desenharOnda);
          aplicarCores(raiz, s);
          fundoNovo.hidden = true;
          linhaSvg.hidden = true;
        },
      })
      .to(st, { nivel: 1, duration: 1.3, ease: "power2.inOut" }, 0)
      .to(st, { amp: 1, duration: 0.4, ease: "power2.out" }, 0)
      .to(st, { amp: 0, duration: 0.5, ease: "power2.in" }, 0.8);
  }

  async function escolherSabor(i, focar = false) {
    if (i === idx || trocando || i < 0 || i >= SABORES.length) return;
    trocando = true;
    const s = SABORES[i];

    if (!reduz) estourar(opcoes[i]);
    idx = i;
    marcar();
    if (focar) opcoes[i]?.focus();
    atualizarDestaque(s, i);
    atualizarLinks();

    if (ehCelular()) {
      const r = palco.getBoundingClientRect();
      if (r.bottom < 120 || r.top < -r.height * 0.3) {
        window.scrollTo({ top: window.scrollY + r.top - 70, behavior: reduz ? "auto" : "smooth" });
        await new Promise((res) => agendar(res, 550));
      }
    }

    const tarefas = [];
    if (lata) {
      tarefas.push(lata.trocar(i, s.contorno));
    } else if (foto) {
      tarefas.push(
        gsap
          .timeline()
          .to(foto, { opacity: 0, duration: 0.3 })
          .add(() => {
            foto.src = obterImagem(s.lata);
          })
          .to(foto, { opacity: 1, duration: 0.5 }),
      );
    }

    if (reduz) {
      aplicarCores(raiz, s);
    } else {
      tarefas.push(new Promise((res) => agendar(() => encherLiquido(s).then(res), 300)));
    }

    tarefas.push(frutas.trocar(s));
    await Promise.all(tarefas);

    if (lata && !desmontado) frutas?.desviar();
    trocando = false;
  }

  opcoes.forEach((o, i) => o.addEventListener("click", () => escolherSabor(i), { signal }));

  $("#seletor")?.addEventListener(
    "keydown",
    (e) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        escolherSabor((idx + 1) % SABORES.length, true);
      }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        escolherSabor((idx + SABORES.length - 1) % SABORES.length, true);
      }
    },
    { signal },
  );

  // ---------- Navegação, menu mobile e diálogos modais acessíveis ----------
  const menu = $("#menu");
  const menuBtn = $("#menu-btn");
  const fundoPainel = $("#painel-fundo");
  let painelAberto = null;
  let voltarFoco = null;

  function ativarNav(nome) {
    $$("#menu [data-nav]").forEach((b) => {
      const ativo = b.dataset.nav === nome;
      b.classList.toggle("ativo", ativo);
      if (ativo) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
  }

  function fecharMenu() {
    menu?.classList.remove("aberto");
    menuBtn?.setAttribute("aria-expanded", "false");
  }

  menuBtn?.addEventListener(
    "click",
    () => {
      const aberto = !menu.classList.contains("aberto");
      menu.classList.toggle("aberto", aberto);
      menuBtn.setAttribute("aria-expanded", String(aberto));
    },
    { signal },
  );

  function abrirPainel(nome, origem) {
    const p = $(`#painel-${nome}`);
    if (!p) return;
    if (painelAberto && painelAberto !== p) fecharPainel(false);

    voltarFoco = origem;
    painelAberto = p;
    p.hidden = false;
    fundoPainel.hidden = false;

    gsap.fromTo(fundoPainel, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo(
      p,
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: reduz ? 0.2 : 0.6, ease: "power3.out" },
    );
    if (!reduz) {
      gsap.fromTo(
        $$(".painel-anima", p),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, delay: 0.12, ease: "power3.out" },
      );
    }

    $(".painel-fechar", p)?.focus();
    ativarNav(nome);
  }

  function fecharPainel(restaurar = true) {
    if (!painelAberto) return;
    const p = painelAberto;
    painelAberto = null;

    gsap.to(p, { opacity: 0, y: 20, duration: 0.3, onComplete: () => (p.hidden = true) });
    gsap.to(fundoPainel, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => (fundoPainel.hidden = true),
    });

    if (restaurar) {
      ativarNav("inicio");
      voltarFoco?.focus();
    }
  }

  fundoPainel?.addEventListener("click", () => fecharPainel(), { signal });
  $$(".painel-fechar").forEach((b) =>
    b.addEventListener("click", () => fecharPainel(), { signal }),
  );

  // Focus trap conforme WAI-ARIA Dialog Pattern
  $$(".painel").forEach((p) =>
    p.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Tab") return;
        const focaveis = $$("a,button", p).filter((x) => !x.hidden);
        if (!focaveis.length) return;
        if (e.shiftKey && document.activeElement === focaveis[0]) {
          e.preventDefault();
          focaveis[focaveis.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === focaveis[focaveis.length - 1]) {
          e.preventDefault();
          focaveis[0].focus();
        }
      },
      { signal },
    ),
  );

  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") {
        fecharPainel();
        fecharMenu();
        return;
      }
      if (e.target.closest?.("input,textarea,[role=dialog]")) return;
      if (["1", "2", "3"].includes(e.key)) escolherSabor(Number(e.key) - 1);
    },
    { signal },
  );

  function focarSabores() {
    const sel = $("#sabores");
    if (!sel) return;
    if (ehCelular()) sel.scrollIntoView({ behavior: reduz ? "auto" : "smooth", block: "center" });
    sel.classList.remove("pulso");
    void sel.offsetWidth;
    sel.classList.add("pulso");
    agendar(() => opcoes[idx]?.focus({ preventScroll: true }), ehCelular() ? 500 : 0);
  }

  $$("#menu [data-nav]").forEach((b) =>
    b.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        const nome = b.dataset.nav;
        fecharMenu();
        if (nome === "inicio") {
          fecharPainel(false);
          ativarNav("inicio");
          if (ehCelular()) window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (nome === "sabores") {
          fecharPainel(false);
          ativarNav("sabores");
          focarSabores();
          return;
        }
        abrirPainel(nome, b);
      },
      { signal },
    ),
  );

  $("#pular")?.addEventListener(
    "click",
    (e) => {
      e.preventDefault();
      focarSabores();
    },
    { signal },
  );

  return destruir;
}
