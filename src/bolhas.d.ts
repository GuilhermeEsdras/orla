export interface BolhasOpcoes {
  n?: number;
  seed?: number;
  min?: number;
  max?: number;
  lento?: number;
}

export const BOLHAS_PADRAO: Required<Readonly<BolhasOpcoes>>;
export function rng(seed: number): () => number;
export function criarBolhas(el: HTMLElement | null, opcoes?: BolhasOpcoes): () => void;
