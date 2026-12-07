/**
 * @file Catálogo central de sabores, identidade institucional e mapa de assets da ORLA.
 *
 * Fonte única de verdade (SSOT) consumida tanto pela renderização SSR (`src/routes/index.tsx`)
 * quanto pelos módulos client-side de 3D e animação (`main.js`, `rotulo.js`, `frutas.js`).
 */

/** Dados institucionais oficiais da Esdras Tech Solutions. */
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
  instagram: "https://instagram.com/esdras.tech",
  instagramHandle: "@esdras.tech",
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
 * Catálogo completo de sabores disponíveis.
 *
 * Cada sabor define:
 * - `fundo`: gradiente radial de 3 paradas `[centro, médio, borda]`
 * - `contorno`: cor de destaque das rim lights 3D, do lacre metálico e das partículas
 * - `rotulo` / `lata` / `bolha`: chaves no mapa `IMG`
 * - `frutas` / `folhas`: sequência ordenada de sprites usados nas camadas de profundidade
 * - `realce`: filtro CSS opcional para aumentar contraste em sabores de tonalidade escura
 */
export const SABORES = Object.freeze([
  Object.freeze({
    id: "maracuja",
    nome: "Maracujá",
    subtitulo: "Azedo brasileiro · notas cítricas tropicais",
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
    subtitulo: "Limão-taiti fresco · infusão de folhas de hortelã",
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
    subtitulo: "Extrato amazônico · perlage seca e aveludada",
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

/** Mensagem padrão para contato comercial de revendedores ou interesse no projeto. */
export const MSG_REVENDA =
  "Olá! Vi a experiência interativa ORLA no portfólio da Esdras Tech Solutions e gostaria de conversar sobre um projeto digital.";

/**
 * Monta um link `wa.me` com a mensagem codificada em UTF-8.
 * @param {string} msg Mensagem pré-preenchida no WhatsApp.
 * @returns {string} URL completa para abertura no WhatsApp Web ou App.
 */
export const linkWhats = (msg) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(String(msg ?? "").trim())}`;

/**
 * Gera a mensagem personalizada de pedido/demonstração para o sabor selecionado.
 * @param {{ nome: string }} sabor Sabor ativo no seletor.
 * @returns {string} Texto pronto para envio via WhatsApp.
 */
export const msgPedido = (sabor) =>
  `Olá! Quero pedir ORLA Zero sabor ${sabor.nome} (demo interativa Esdras Tech Solutions).`;

/**
 * Busca um sabor pelo seu identificador (`maracuja`, `limao`, `acai`).
 * @param {string} id Identificador único do sabor.
 * @returns {typeof SABORES[number] | undefined}
 */
export const buscarSabor = (id) => SABORES.find((sabor) => sabor.id === id);

/**
 * Mapa de imagens otimizadas em WebP: chave (nome sem extensão) -> URL com hash do Vite.
 * Resolvido em tempo de build via `import.meta.glob`, garantindo cache imutável em produção.
 */
const modulosWebp = import.meta.glob("./assets/*.webp", { eager: true, import: "default" });

/** @type {Record<string, string>} */
export const IMG = Object.freeze(
  Object.fromEntries(
    Object.entries(modulosWebp).map(([caminho, url]) => {
      const nome = caminho
        .split("/")
        .pop()
        .replace(/\.webp$/i, "");
      return [nome, /** @type {string} */ (url)];
    }),
  ),
);

/**
 * Resolve com segurança a URL de um asset registrado em `IMG`.
 * @param {string} nome Nome lógico do arquivo sem extensão.
 * @returns {string} URL resolvida ou string vazia se não existir.
 */
export const obterImagem = (nome) => IMG[nome] ?? "";
