export interface EmpresaInfo {
  readonly nome: string;
  readonly nomeCurto: string;
  readonly autor: string;
  readonly cidade: string;
  readonly site: string;
  readonly dev: string;
  readonly lab: string;
  readonly bio: string;
  readonly email: string;
  readonly instagram: string;
  readonly instagramHandle: string;
  readonly linkedin: string;
  readonly github: string;
  readonly whatsapp: string;
}

export interface TextosRotulo {
  readonly marca: string;
  readonly selo: string;
  readonly volume: string;
}

export interface Sabor {
  readonly id: string;
  readonly nome: string;
  readonly subtitulo: string;
  readonly preco: string;
  readonly fundo: readonly [string, string, string];
  readonly contorno: string;
  readonly rotulo: string;
  readonly lata: string;
  readonly bolha: string;
  readonly frutas: readonly string[];
  readonly folhas: readonly string[];
  readonly realce: string;
}

export const EMPRESA: EmpresaInfo;
export const WHATSAPP: string;
export const TEXTOS: TextosRotulo;
export const SABORES: readonly Sabor[];
export const IMG: Readonly<Record<string, string>>;
export const MSG_REVENDA: string;
export function linkWhats(msg: string): string;
export function msgPedido(sabor: Pick<Sabor, "nome">): string;
export function buscarSabor(id: string): Sabor | undefined;
export function obterImagem(nome: string): string;
