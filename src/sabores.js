/**
 * @file Catálogo central de sabores, links de contato e mapa de assets da ORLA.
 *
 * Fonte única de verdade (SSOT) consumida tanto pela renderização SSR (`src/routes/index.tsx`)
 * quanto pelos módulos client-side de 3D e animação (`main.js`, `rotulo.js`, `frutas.js`).
 */

/** Dados de contato e créditos oficiais. */
export const EMPRESA = Object.freeze({
  nome: "Esdras Tech Solutions",
  nomeCurto: "Esdras Tech",
  autor: "Guilherme Esdras",
  cidade: "João Pessoa, PB · Brasil",
  site: "https://esdras.tech",
  dev: "https://developer.esdras.tech",
  lab: "https://lab.esdras.tech",
  bio: "https://bio.esdras.tech",
  email: "contato@esdras.tech",
  linkedin: "https://www.linkedin.com/company/esdras-tech",
  github: "https://github.com/GuilhermeEsdras/orla",
  whatsapp: "5583991553939",
});

/** Número comercial em formato E.164 (sem símbolos) para deep-links do WhatsApp. */
export const WHATSAPP = EMPRESA.whatsapp;

/** Textos impressos proceduralmente no rótulo 3D da lata. */
export const TEXTOS = Object.freeze({
  marca: "orla",
  selo: "ZERO AÇÚCAR",
  volume: "350 ml",
});

/**
 * Catálogo imutável de sabores disponíveis.
 * Cada item define paleta atmosférica (gradiente radial de 3 paradas),
 * cor de recorte/anel 3D (`contorno`), mapeamento de assets e realce óptico.
 */
export const SABORES = Object.freeze([
  Object.freeze({
    id: "maracuja",
    nome: "Maracujá",
    subtitulo: "Maracujá-azedo com gaseificação fina",
    preco: "R$ 7,90",
    fundo: Object.freeze(["#b8620a", "#4a2204", "#120701"]),
    contorno: "#ffb830",
    rotulo: "rotulo-maracuja",
    lata: "lata-maracuja",
    bolha: "fruta-maracuja-2",
    frutas: Object.freeze([2, 6, 1, 5, 3, 4].map((n) => `fruta-maracuja-${n}`)),
    folhas: Object.freeze([1, 2, 3].map((n) => `folha-maracuja-${n}`)),
    realce: "none",
  }),
  Object.freeze({
    id: "limao",
    nome: "Limão & Hortelã",
    subtitulo: "Limão-taiti com folhas frescas de hortelã",
    preco: "R$ 7,90",
    fundo: Object.freeze(["#168a52", "#073d23", "#021009"]),
    contorno: "#a8f56e",
    rotulo: "rotulo-limao",
    lata: "lata-limao",
    bolha: "fruta-limao-3",
    frutas: Object.freeze([2, 3, 1, 4, 6, 5].map((n) => `fruta-limao-${n}`)),
    folhas: Object.freeze([1, 2, 3].map((n) => `folha-limao-${n}`)),
    realce: "none",
  }),
  Object.freeze({
    id: "acai",
    nome: "Açaí",
    subtitulo: "Extrato amazônico intenso de açaí",
    preco: "R$ 7,90",
    fundo: Object.freeze(["#6e2494", "#2a0b3d", "#09020f"]),
    contorno: "#d49bff",
    rotulo: "rotulo-acai",
    lata: "lata-acai",
    bolha: "fruta-acai-3",
    frutas: Object.freeze([1, 6, 4, 3, 5, 2].map((n) => `fruta-acai-${n}`)),
    folhas: Object.freeze([2, 1, 3].map((n) => `folha-acai-${n}`)),
    realce: "brightness(1.32) saturate(1.15) drop-shadow(0 0 14px rgba(212,155,255,.35))",
  }),
]);

/** Mensagem padrão para contatos comerciais e revendedores. */
export const MSG_REVENDA =
  "Olá! Tenho interesse em revender ORLA ou conversar sobre um projeto digital.";

/**
 * Monta um link oficial `wa.me` com mensagem previamente codificada em URI.
 *
 * @param {string} msg - Mensagem pré-preenchida para o atendimento.
 * @returns {string} URL completa para abertura no WhatsApp Web ou App.
 */
export const linkWhats = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/**
 * Gera a mensagem contextualizada de pedido para o sabor atualmente selecionado.
 *
 * @param {{ nome: string }} sabor - Registro de sabor do catálogo.
 * @returns {string} Texto pronto para envio via WhatsApp.
 */
export const msgPedido = (sabor) => `Olá! Quero pedir ORLA Zero sabor ${sabor.nome}.`;

/**
 * Localiza um sabor no catálogo pelo seu identificador (`id`).
 *
 * @param {string} id
 */
export const buscarSabor = (id) => SABORES.find((sabor) => sabor.id === id);

/**
 * Mapa de imagens locais otimizadas pelo Vite: chave (nome sem extensão) -> URL com hash.
 * Carregado de forma síncrona (`eager: true`) para suportar SSR sem divergência de hidratação.
 *
 * @type {Record<string, string>}
 */
const modulosAssets = import.meta.glob("./assets/*.webp", {
  eager: true,
  import: "default",
});

/** @type {Record<string, string>} */
export const IMG = Object.freeze(
  Object.fromEntries(
    Object.entries(modulosAssets).map(([caminho, url]) => {
      const nome = (caminho.split("/").pop() ?? "").replace(/\.webp$/i, "");
      return [nome, String(url)];
    }),
  ),
);

/**
 * Resolve de forma segura a URL de um asset registrado em {@link IMG}.
 *
 * @param {string} nome - Nome lógico do arquivo sem extensão (ex.: `"lata-maracuja"`).
 * @returns {string} URL pública do asset ou string vazia caso não exista.
 */
export const obterImagem = (nome) => IMG[nome] ?? "";
