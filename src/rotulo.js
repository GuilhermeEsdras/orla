/**
 * @fileoverview Gerador procedural de rótulos PBR para o corpo cilíndrico da lata 3D.
 *
 * Compõe dinamicamente duas texturas `2048×1024` via Canvas 2D:
 * 1. `map` (diffuse/albedo em sRGB): arte fotográfica de fundo, vinheta central para
 *    contraste de leitura e tipografia vetorial (`ZERO AÇÚCAR`, `orla`, nome do sabor e `350 ML`).
 * 2. `metal` (`metalnessMap`): superfície litografada semimetálica (`#5a5a5a`) contrastada
 *    com tipografia em verniz fosco (`#1c1c1c`), gerando leitura realista sob luz de estúdio.
 */

import * as THREE from "three";
import { TEXTOS } from "./sabores.js";

const TEX_LARGURA = 2048;
const TEX_ALTURA = 1024;
const RAIO_CILINDRO = 0.33;
const ALTURA_CILINDRO = 0.89;

/**
 * Fator de compensação horizontal da projeção cilíndrica UV:
 * O cilindro tem circunferência `2πr ≈ 2.073 u` e altura `0.89 u` (razão ~2.33:1),
 * enquanto o canvas tem razão `2:1` (`2048×1024`). Comprimir a tipografia por `SX`
 * preserva a proporção geométrica exata das fontes quando envolvidas no cilindro.
 */
const COMPENSACAO_X = ALTURA_CILINDRO / TEX_ALTURA / ((2 * Math.PI * RAIO_CILINDRO) / TEX_LARGURA);

/**
 * Carrega uma imagem compatível com CORS para composição em Canvas 2D / WebGL.
 *
 * @param {string} url - Endereço público do asset de rótulo.
 * @returns {Promise<HTMLImageElement>}
 */
export function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar imagem de rótulo: ${url}`));
    img.src = url;
  });
}

/**
 * Desenha a hierarquia tipográfica do rótulo tanto no mapa de cor quanto no mapa metálico.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ nome: string }} sabor
 * @param {string} corClara
 * @param {string} corEscura
 * @param {boolean} ehMapaMetalico
 */
function desenharTipografia(ctx, sabor, corClara, corEscura, ehMapaMetalico) {
  const centroX = TEX_LARGURA / 2;
  ctx.save();
  ctx.setTransform(COMPENSACAO_X, 0, 0, 1, centroX * (1 - COMPENSACAO_X), 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Pílula "ZERO AÇÚCAR"
  ctx.font = "600 40px 'Geist Variable', sans-serif";
  ctx.letterSpacing = "8px";
  const larguraPilula = ctx.measureText(TEXTOS.selo).width + 70;
  ctx.fillStyle = corClara;
  ctx.beginPath();
  ctx.roundRect(centroX - larguraPilula / 2, 205, larguraPilula, 74, 37);
  ctx.fill();
  ctx.fillStyle = ehMapaMetalico ? corClara : corEscura;
  if (!ehMapaMetalico) ctx.fillText(TEXTOS.selo, centroX + 4, 244);

  // Marca principal "orla"
  ctx.letterSpacing = "-12px";
  ctx.font = "700 330px Syne, sans-serif";
  ctx.fillStyle = corClara;
  ctx.fillText(TEXTOS.marca, centroX, 470);

  // Nome do sabor (escala adaptativa para nomes compostos como "Limão & Hortelã")
  const nomeLongo = sabor.nome.length > 10;
  ctx.letterSpacing = "0px";
  ctx.font = `700 ${nomeLongo ? 74 : 104}px Syne, sans-serif`;
  ctx.fillText(sabor.nome, centroX, 690);

  // Indicação de volume com filetes laterais
  ctx.font = "500 38px 'Geist Variable', sans-serif";
  ctx.letterSpacing = "10px";
  const volume = TEXTOS.volume.toUpperCase();
  ctx.fillText(volume, centroX + 5, 808);
  const meiaLarguraVol = ctx.measureText(volume).width / 2 + 40;
  ctx.fillRect(centroX - meiaLarguraVol - 60, 806, 60, 4);
  ctx.fillRect(centroX + meiaLarguraVol, 806, 60, 4);

  ctx.restore();
}

/**
 * Gera o par de texturas PBR (`map` + `metal`) para um sabor específico.
 *
 * @param {{ nome: string }} sabor - Registro de sabor.
 * @param {string} url - URL do artwork base do rótulo.
 * @returns {Promise<{ map: THREE.CanvasTexture, metal: THREE.CanvasTexture }>}
 */
export async function criarRotulo(sabor, url) {
  const imagemBase = await carregarImagem(url);

  // 1. Textura de cor (albedo)
  const canvasCor = document.createElement("canvas");
  canvasCor.width = TEX_LARGURA;
  canvasCor.height = TEX_ALTURA;
  const ctxCor = canvasCor.getContext("2d");
  if (!ctxCor) throw new Error("Contexto 2D indisponível para geração do rótulo.");

  ctxCor.drawImage(imagemBase, 0, 0, TEX_LARGURA, TEX_ALTURA);

  // Vinheta sutil no centro para assegurar contraste WCAG da tipografia sobre qualquer arte
  const vinheta = ctxCor.createRadialGradient(
    TEX_LARGURA / 2,
    TEX_ALTURA / 2,
    0,
    TEX_LARGURA / 2,
    TEX_ALTURA / 2,
    TEX_LARGURA * 0.2,
  );
  vinheta.addColorStop(0, "rgba(0,0,0,.3)");
  vinheta.addColorStop(1, "rgba(0,0,0,0)");
  ctxCor.fillStyle = vinheta;
  ctxCor.fillRect(0, 0, TEX_LARGURA, TEX_ALTURA);

  desenharTipografia(ctxCor, sabor, "#f5efe6", "#14110f", false);

  // 2. Mapa de metalicidade (arte acetinada, tipografia fosca)
  const canvasMetal = document.createElement("canvas");
  canvasMetal.width = TEX_LARGURA;
  canvasMetal.height = TEX_ALTURA;
  const ctxMetal = canvasMetal.getContext("2d");
  if (!ctxMetal) throw new Error("Contexto 2D indisponível para mapa metálico.");

  ctxMetal.fillStyle = "#5a5a5a";
  ctxMetal.fillRect(0, 0, TEX_LARGURA, TEX_ALTURA);
  desenharTipografia(ctxMetal, sabor, "#1c1c1c", "#1c1c1c", true);

  const map = new THREE.CanvasTexture(canvasCor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const metal = new THREE.CanvasTexture(canvasMetal);

  return { map, metal };
}

/**
 * Libera da GPU o par de texturas criado por {@link criarRotulo}.
 *
 * @param {{ map?: THREE.Texture, metal?: THREE.Texture }} rotulo
 */
export function disporRotulo(rotulo) {
  rotulo?.map?.dispose();
  rotulo?.metal?.dispose();
}
