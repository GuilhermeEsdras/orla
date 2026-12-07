/**
 * @fileoverview Motor 3D procedural da lata ORLA 350 ml em Three.js + GSAP.
 *
 * Em vez de carregar um arquivo `.glb` pesado, toda a malha metálica (corpo
 * cilíndrico, tampa e fundo torneados via `LatheGeometry`, anel lacre extrudado
 * com chanfro e rebite central) e o estúdio de iluminação PBR (`PMREMGenerator`
 * com 4 softboxes verticais + painel zenital) são sintetizados em código.
 *
 * Recursos de engenharia em destaque:
 * - Hierarquia de 5 grupos de transformação (`flutua → cursor → inclina → gira → lata`)
 *   para compor flutuabilidade, parallax do ponteiro, inclinação editorial (-25°),
 *   rotação elástica por arraste/teclado e squash-and-stretch sem gimbal lock.
 * - Enquadramento consciente de layout (`enquadrar`), que lê caixas `[data-livre]`
 *   no DOM para centralizar a lata no vão livre e evitar sobreposição de texto.
 * - Projeção 3D→2D (`caixaTexto`, `caixaLata`) para o sistema de colisão das frutas.
 * - Downgrade adaptativo de `devicePixelRatio` caso o FPS caia abaixo de 40 FPS.
 * - Pausa automática de renderização via `visibilitychange` e `IntersectionObserver`.
 */

import * as THREE from "three";
import gsap from "gsap";

const D2R = Math.PI / 180;
const RAIO_LATA = 0.33;
const ALTURA_CORPO = 0.89;
const INCLINACAO_BASE_Z = -25 * D2R;

/**
 * Detecta de forma segura se o navegador possui suporte funcional a WebGL2 ou WebGL1.
 *
 * @returns {boolean} `true` quando um contexto WebGL pode ser instanciado.
 */
export function suportaWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Sintetiza uma textura procedural de alumínio escovado (512×512) para a tampa,
 * fundo e rebite metálico da lata.
 *
 * @returns {THREE.CanvasTexture} Textura repetível em espaço sRGB.
 */
function criarTexturaAluminioEscovado() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#b9bdc3";
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 2200; i++) {
      const y = Math.random() * 512;
      const claro = Math.random() > 0.5;
      ctx.strokeStyle = `rgba(${claro ? "255,255,255" : "40,44,50"},${(Math.random() * 0.12).toFixed(3)})`;
      ctx.lineWidth = Math.random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + (Math.random() - 0.5) * 2);
      ctx.stroke();
    }
  }

  const textura = new THREE.CanvasTexture(canvas);
  textura.wrapS = textura.wrapT = THREE.RepeatWrapping;
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

/**
 * Constrói um mapa de ambiente PBR de estúdio fotográfico via `PMREMGenerator`.
 * Combina um domo de gradiente escuro com quatro softboxes verticais em torno
 * da lata e uma luz zenital superior para reflexos metálicos limpos no alumínio.
 *
 * @param {THREE.WebGLRenderer} renderer - Renderizador WebGL ativo.
 * @returns {{ textura: THREE.Texture, renderTarget: THREE.WebGLRenderTarget }}
 */
function criarAmbienteEstudio(renderer) {
  const cenaEstudio = new THREE.Scene();
  const canvasGradiente = document.createElement("canvas");
  canvasGradiente.width = 4;
  canvasGradiente.height = 256;
  const ctx = canvasGradiente.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#6b6f76");
    grad.addColorStop(0.5, "#24262b");
    grad.addColorStop(1, "#0b0c0e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
  }

  const texDomo = new THREE.CanvasTexture(canvasGradiente);
  texDomo.colorSpace = THREE.SRGBColorSpace;
  const geomDomo = new THREE.SphereGeometry(10, 32, 16);
  const matDomo = new THREE.MeshBasicMaterial({ map: texDomo, side: THREE.BackSide });
  cenaEstudio.add(new THREE.Mesh(geomDomo, matDomo));

  const descartaveis = [texDomo, geomDomo, matDomo];

  const adicionarSoftbox = (largura, altura, angulo, altitude, intensidade) => {
    const geom = new THREE.PlaneGeometry(largura, altura);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1, 1, 1).multiplyScalar(intensidade),
      side: THREE.DoubleSide,
    });
    const painel = new THREE.Mesh(geom, mat);
    painel.position.set(Math.sin(angulo) * 6, altitude, Math.cos(angulo) * 6);
    painel.lookAt(0, altitude, 0);
    cenaEstudio.add(painel);
    descartaveis.push(geom, mat);
  };

  adicionarSoftbox(1.1, 9, -0.9, 0, 3.2);
  adicionarSoftbox(0.5, 9, 0.75, 0, 2.4);
  adicionarSoftbox(2.2, 9, 2.6, 0, 1.4);
  adicionarSoftbox(0.35, 9, -2.4, 0, 2.0);

  const geomTopo = new THREE.PlaneGeometry(6, 6);
  const matTopo = new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2, 2) });
  const painelTopo = new THREE.Mesh(geomTopo, matTopo);
  painelTopo.position.y = 7;
  painelTopo.rotation.x = Math.PI / 2;
  cenaEstudio.add(painelTopo);
  descartaveis.push(geomTopo, matTopo);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const renderTarget = pmrem.fromScene(cenaEstudio, 0.03);
  pmrem.dispose();

  for (const item of descartaveis) item.dispose();

  return { textura: renderTarget.texture, renderTarget };
}

/** Perfil torneado da tampa superior com ombro cônico e aro de recravação. */
function criarGeometriaTampa() {
  const pontos = [
    [0.33, 0.42],
    [0.33, 0.446],
    [0.319, 0.472],
    [0.29, 0.51],
    [0.268, 0.534],
    [0.265, 0.548],
    [0.271, 0.557],
    [0.277, 0.566],
    [0.271, 0.576],
    [0.259, 0.573],
    [0.253, 0.562],
    [0.25, 0.548],
    [0.236, 0.541],
    [0.12, 0.537],
    [0.001, 0.536],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  return new THREE.LatheGeometry(pontos, 96);
}

/** Perfil torneado da base inferior com domo côncavo de pressão interna. */
function criarGeometriaFundo() {
  const pontos = [
    [0.001, -0.49],
    [0.12, -0.503],
    [0.205, -0.527],
    [0.248, -0.551],
    [0.268, -0.562],
    [0.287, -0.56],
    [0.303, -0.545],
    [0.322, -0.515],
    [0.33, -0.49],
    [0.33, -0.47],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  return new THREE.LatheGeometry(pontos, 96);
}

/** Geometria extrudada com chanfro para o anel lacre (pull-tab) colorido pelo sabor. */
function criarGeometriaAnel() {
  const contorno = new THREE.Shape();
  contorno.absellipse(0, 0.035, 0.068, 0.108, 0, Math.PI * 2, false, 0);

  const furo = new THREE.Path();
  furo.absellipse(0, 0.078, 0.038, 0.042, 0, Math.PI * 2, true, 0);
  contorno.holes.push(furo);

  const geometria = new THREE.ExtrudeGeometry(contorno, {
    depth: 0.007,
    bevelEnabled: true,
    bevelSize: 0.003,
    bevelThickness: 0.002,
    bevelSegments: 2,
    curveSegments: 40,
  });
  geometria.rotateX(Math.PI / 2);
  return geometria;
}

/**
 * Inicializa a cena WebGL interativa da lata ORLA.
 *
 * @param {{
 *   canvas: HTMLCanvasElement,
 *   palco: HTMLElement,
 *   texturas: Array<{ map: THREE.Texture, metal: THREE.Texture }>,
 *   contorno: string,
 *   reduz: boolean,
 *   livres: () => HTMLElement[],
 *   celular: () => boolean,
 * }} config
 */
export function criarLata({ canvas, palco, texturas, contorno, reduz, livres, celular }) {
  const ac = new AbortController();
  const { signal } = ac;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);

  const cena = new THREE.Scene();
  const ambiente = criarAmbienteEstudio(renderer);
  cena.environment = ambiente.textura;

  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 50);

  // Cadeia hierárquica desacoplada para evitar interferência entre animações
  const flutua = new THREE.Group();
  const cursor = new THREE.Group();
  const inclina = new THREE.Group();
  const gira = new THREE.Group();
  const lata = new THREE.Group();
  cena.add(flutua);
  flutua.add(cursor);
  cursor.add(inclina);
  inclina.add(gira);
  gira.add(lata);
  inclina.rotation.set(0.2, 0, INCLINACAO_BASE_Z);

  // Materiais PBR
  const texEscovada = criarTexturaAluminioEscovado();
  const matAluminio = new THREE.MeshStandardMaterial({
    color: 0xd4d7dc,
    map: texEscovada,
    metalness: 1,
    roughness: 0.3,
    envMapIntensity: 1.2,
    side: THREE.DoubleSide,
  });
  const matCorpo = new THREE.MeshStandardMaterial({
    map: texturas[0].map,
    metalnessMap: texturas[0].metal,
    metalness: 0.6,
    roughness: 0.35,
    envMapIntensity: 1.1,
  });
  const matAnel = new THREE.MeshStandardMaterial({
    color: new THREE.Color(contorno),
    metalness: 0.85,
    roughness: 0.28,
  });

  // Malhas procedurais da lata
  const geomCorpo = new THREE.CylinderGeometry(
    RAIO_LATA,
    RAIO_LATA,
    ALTURA_CORPO,
    128,
    1,
    true,
    Math.PI,
    Math.PI * 2,
  );
  const geomTampa = criarGeometriaTampa();
  const geomFundo = criarGeometriaFundo();
  const geomAnel = criarGeometriaAnel();
  const geomRebite = new THREE.CylinderGeometry(0.016, 0.018, 0.012, 24);

  const corpo = new THREE.Mesh(geomCorpo, matCorpo);
  corpo.position.y = -0.025;
  lata.add(corpo);
  lata.add(new THREE.Mesh(geomTampa, matAluminio));
  lata.add(new THREE.Mesh(geomFundo, matAluminio));

  const anel = new THREE.Mesh(geomAnel, matAnel);
  anel.position.set(0, 0.549, 0.0);
  lata.add(anel);

  const rebite = new THREE.Mesh(geomRebite, matAluminio);
  rebite.position.set(0, 0.548, 0);
  lata.add(rebite);

  lata.position.y = -0.006;

  // Iluminação direta + rim lights sincronizadas com a cor do sabor ativo
  cena.add(new THREE.AmbientLight(0xffffff, 0.25));
  const luzChave = new THREE.DirectionalLight(0xfff4e8, 1.6);
  luzChave.position.set(-2, 2.5, 3);
  cena.add(luzChave);

  const corBorda = new THREE.Color(contorno);
  const luzBordaEsq = new THREE.DirectionalLight(corBorda, 5);
  luzBordaEsq.position.set(-3, 0.6, -2.2);
  const luzBordaDir = new THREE.DirectionalLight(corBorda, 5);
  luzBordaDir.position.set(3, 1, -2.2);
  cena.add(luzBordaEsq, luzBordaDir);

  // Pré-envia todas as texturas para a GPU evitando engasgo na primeira troca de sabor
  texturas.forEach((t) => {
    renderer.initTexture(t.map);
    renderer.initTexture(t.metal);
  });

  const estado = { mergulho: 0, tombo: 0, amassa: 0, escala: 0.94, giro: -Math.PI / 2 };
  const arrasto = { ang: 0 };
  const mouse = { x: 0, y: 0, ativo: false };

  let pxPorUnidade = 400;
  let offsetX = 0;
  let larguraPalco = 1;
  let alturaPalco = 1;

  /**
   * Ajusta câmera e deslocamento horizontal da lata para encaixar exatamente no
   * corredor central livre entre os elementos `[data-livre]` das colunas laterais.
   */
  function enquadrar() {
    larguraPalco = Math.max(palco.clientWidth, 1);
    alturaPalco = Math.max(palco.clientHeight, 1);
    renderer.setSize(larguraPalco, alturaPalco, false);
    cam.aspect = larguraPalco / alturaPalco;

    const proporcaoVertical = celular() ? 0.84 : 0.78;
    const alturaVisivel = 1.22 / proporcaoVertical;
    const distanciaBase = alturaVisivel / 2 / Math.tan((cam.fov / 2) * D2R);
    cam.position.set(0, 0, distanciaBase);
    cam.updateProjectionMatrix();

    pxPorUnidade = alturaPalco / alturaVisivel;
    offsetX = 0;
    let distanciaFinal = distanciaBase;

    if (!celular()) {
      const r = palco.getBoundingClientRect();
      const topo = r.top + alturaPalco * 0.08;
      const base = r.top + alturaPalco * 0.92;
      let limiteEsq = r.left;
      let limiteDir = r.right;

      for (const el of livres()) {
        const b = el.getBoundingClientRect();
        if (b.bottom < topo || b.top > base || b.width === 0 || b.width > larguraPalco * 0.6) {
          continue;
        }
        if ((b.left + b.right) / 2 < r.left + larguraPalco / 2) {
          limiteEsq = Math.max(limiteEsq, b.right);
        } else {
          limiteDir = Math.min(limiteDir, b.left);
        }
      }

      const vaoLivre = limiteDir - limiteEsq - 8;
      const larguraLataPx = 1.0 * pxPorUnidade;
      if (vaoLivre < larguraLataPx) {
        const fatorEscala = Math.max(0.55, vaoLivre / larguraLataPx);
        pxPorUnidade *= fatorEscala;
        distanciaFinal = distanciaBase / fatorEscala;
      }
      offsetX = (limiteEsq + limiteDir) / 2 - (r.left + larguraPalco / 2);
    } else {
      const larguraLataPx = 1.0 * pxPorUnidade;
      const vaoMobile = larguraPalco * 0.9;
      if (vaoMobile < larguraLataPx) {
        const fatorEscala = vaoMobile / larguraLataPx;
        pxPorUnidade *= fatorEscala;
        distanciaFinal = distanciaBase / fatorEscala;
      }
    }

    cam.position.set(0, 0, distanciaFinal);
  }

  // ---------- Interação por arraste (pointer) e teclado ----------
  let arrastando = false;
  let ultimoX = 0;
  let molaTween = null;

  canvas.addEventListener(
    "pointerdown",
    (e) => {
      arrastando = true;
      ultimoX = e.clientX;
      molaTween?.kill();
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("arrastando");
    },
    { signal },
  );

  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!arrastando) return;
      arrasto.ang += (e.clientX - ultimoX) * 0.012;
      ultimoX = e.clientX;
    },
    { signal },
  );

  const soltarArraste = () => {
    if (!arrastando) return;
    arrastando = false;
    canvas.classList.remove("arrastando");
    molaTween = gsap.to(arrasto, { ang: 0, duration: 1.4, ease: "elastic.out(1, 0.4)" });
  };

  canvas.addEventListener("pointerup", soltarArraste, { signal });
  canvas.addEventListener("pointercancel", soltarArraste, { signal });

  canvas.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      molaTween?.kill();
      arrasto.ang += e.key === "ArrowLeft" ? -0.45 : 0.45;
      molaTween = gsap.to(arrasto, {
        ang: 0,
        duration: 1.4,
        delay: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
    },
    { signal },
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
      mouse.ativo = true;
    },
    { signal },
  );

  document.addEventListener("mouseleave", () => (mouse.ativo = false), { signal });

  // ---------- Controle de visibilidade e render loop adaptativo ----------
  let abaVisivel = !document.hidden;
  let noViewport = true;

  document.addEventListener("visibilitychange", () => (abaVisivel = !document.hidden), { signal });

  const observadorVisibilidade = new IntersectionObserver(([entry]) => {
    if (entry) noViewport = entry.isIntersecting;
  });
  observadorVisibilidade.observe(canvas);

  let quadros = 0;
  let tempoAcumulado = 0;

  function tick(tempoSegundos, deltaMs) {
    if (!abaVisivel || !noViewport) return;

    // Monitoramento de FPS: degradação graciosa de DPR para preservar fluidez
    tempoAcumulado += deltaMs;
    quadros++;
    if (tempoAcumulado > 2000) {
      const fps = (quadros * 1000) / tempoAcumulado;
      if (fps < 40 && dpr > 1) {
        dpr = Math.max(1, dpr - 0.25);
        renderer.setPixelRatio(dpr);
        renderer.setSize(larguraPalco, alturaPalco, false);
      }
      tempoAcumulado = 0;
      quadros = 0;
    }

    const fatorMovimento = reduz ? 0 : 1;
    const seguirMouse = mouse.ativo && !celular();
    const yawAlvo = seguirMouse
      ? mouse.x * 40 * D2R
      : Math.sin(tempoSegundos * 0.45) * 0.28 * fatorMovimento;
    const pitchAlvo = seguirMouse
      ? mouse.y * 20 * D2R
      : Math.sin(tempoSegundos * 0.32) * 0.07 * fatorMovimento;

    cursor.rotation.y += (yawAlvo - cursor.rotation.y) * 0.05;
    cursor.rotation.x += (pitchAlvo - cursor.rotation.x) * 0.05;

    const flutuacaoY = Math.sin((tempoSegundos * Math.PI * 2) / 6) * 20 * fatorMovimento;
    flutua.position.set(offsetX / pxPorUnidade, (flutuacaoY - estado.mergulho) / pxPorUnidade, 0);

    inclina.rotation.z = INCLINACAO_BASE_Z + estado.tombo;
    gira.rotation.y = estado.giro + arrasto.ang;

    const s = estado.escala;
    lata.scale.set(s * (1 + estado.amassa), s * (1 - estado.amassa), s * (1 + estado.amassa));

    renderer.render(cena, cam);
  }

  function atualizarCorAcento(corHex) {
    const corAlvo = new THREE.Color(corHex);
    gsap.to([luzBordaEsq.color, luzBordaDir.color, matAnel.color], {
      r: corAlvo.r,
      g: corAlvo.g,
      b: corAlvo.b,
      duration: 1.4,
      ease: "power2.inOut",
    });
  }

  function aplicarTexturaSabor(indice) {
    matCorpo.map = texturas[indice].map;
    matCorpo.metalnessMap = texturas[indice].metal;
    matCorpo.needsUpdate = true;
  }

  /**
   * Coreografia completa de troca de sabor (mergulho, troca de rótulo fora de tela,
   * retorno com giro e squash-and-stretch elástico) ou crossfade para `prefers-reduced-motion`.
   */
  function trocar(indice, corHex) {
    if (reduz) {
      return gsap
        .timeline()
        .to(canvas, { opacity: 0, duration: 0.35 })
        .add(() => {
          aplicarTexturaSabor(indice);
          atualizarCorAcento(corHex);
        })
        .to(canvas, { opacity: 1, duration: 0.45 });
    }

    atualizarCorAcento(corHex);
    return gsap
      .timeline()
      .to(estado, { mergulho: -26, escala: 0.95, duration: 0.22, ease: "power2.out" })
      .to(estado, { mergulho: alturaPalco * 1.15, tombo: 0.32, duration: 0.5, ease: "power3.in" })
      .add(() => {
        aplicarTexturaSabor(indice);
        estado.giro = Math.PI;
        estado.tombo = -0.32;
      })
      .to(estado, {
        mergulho: 0,
        giro: 0,
        tombo: 0,
        escala: 1,
        duration: 1.05,
        ease: "back.out(1.25)",
      })
      .to(estado, { amassa: 0.06, duration: 0.1, ease: "power2.out" })
      .to(estado, { amassa: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
  }

  function entrar() {
    gsap.fromTo(
      canvas,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 0.3, ease: "power2.out" },
    );
    gsap.to(estado, { giro: 0, escala: 1, duration: 1.8, delay: 0.3, ease: "power3.out" });
  }

  // ---------- Projeção 3D -> 2D para evitar sobreposição de frutas ----------
  const vetorTemp = new THREE.Vector3();

  function projetarPontos(pontos3D) {
    lata.updateWorldMatrix(true, false);
    const rect = canvas.getBoundingClientRect();
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;

    for (const [x, y, z] of pontos3D) {
      vetorTemp.set(x, y, z).applyMatrix4(lata.matrixWorld).project(cam);
      const px = rect.left + ((vetorTemp.x + 1) / 2) * rect.width;
      const py = rect.top + ((1 - vetorTemp.y) / 2) * rect.height;
      left = Math.min(left, px);
      right = Math.max(right, px);
      top = Math.min(top, py);
      bottom = Math.max(bottom, py);
    }

    return { left, top, right, bottom };
  }

  const gerarPontosCilindro = (anguloGraus, alturasY) => {
    const out = [];
    for (const ang of [-anguloGraus, 0, anguloGraus]) {
      for (const y of alturasY) {
        out.push([RAIO_LATA * Math.sin(ang * D2R), y, RAIO_LATA * Math.cos(ang * D2R)]);
      }
    }
    return out;
  };

  const caixaTexto = () => projetarPontos(gerarPontosCilindro(50, [-0.2, 0.34]));
  const caixaLata = () => projetarPontos(gerarPontosCilindro(90, [-0.56, 0.575]));

  /** Libera listeners, ticker, observador e todos os recursos WebGL alocados na GPU. */
  function destruir() {
    ac.abort();
    molaTween?.kill();
    gsap.ticker.remove(tick);
    observadorVisibilidade.disconnect();

    geomCorpo.dispose();
    geomTampa.dispose();
    geomFundo.dispose();
    geomAnel.dispose();
    geomRebite.dispose();

    texEscovada.dispose();
    matAluminio.dispose();
    matCorpo.dispose();
    matAnel.dispose();
    ambiente.renderTarget.dispose();

    renderer.dispose();
  }

  enquadrar();
  window.addEventListener("resize", enquadrar, { signal });
  gsap.ticker.add(tick);

  return { trocar, entrar, enquadrar, caixaTexto, caixaLata, destruir };
}
