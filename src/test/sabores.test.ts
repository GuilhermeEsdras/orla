import { describe, expect, it } from "vitest";
import {
  EMPRESA,
  IMG,
  MSG_REVENDA,
  SABORES,
  TEXTOS,
  WHATSAPP,
  buscarSabor,
  linkWhats,
  msgPedido,
  obterImagem,
} from "@/sabores.js";

describe("Catálogo de sabores e identidade Esdras Tech", () => {
  it("expõe os dados oficiais da Esdras Tech Solutions com URLs válidas", () => {
    expect(EMPRESA.nome).toBe("Esdras Tech Solutions");
    expect(EMPRESA.site).toBe("https://esdras.tech");
    expect(EMPRESA.lab).toBe("https://lab.esdras.tech");
    expect(EMPRESA.dev).toBe("https://developer.esdras.tech");
    expect(EMPRESA.email).toBe("contato@esdras.tech");
    expect(WHATSAPP).toBe("5583991553939");
  });

  it("define exatamente 3 sabores com paleta de 3 paradas e listas completas de assets", () => {
    expect(SABORES).toHaveLength(3);
    expect(TEXTOS.marca).toBe("orla");
    expect(buscarSabor("limao")?.nome).toBe("Limão & Hortelã");
    expect(buscarSabor("inexistente")).toBeUndefined();

    for (const sabor of SABORES) {
      expect(sabor.fundo).toHaveLength(3);
      expect(sabor.contorno).toMatch(/^#[0-9a-f]{6}$/i);
      expect(sabor.frutas).toHaveLength(6);
      expect(sabor.folhas).toHaveLength(3);

      // Todos os assets referenciados precisam existir no bundle local de WebPs
      expect(obterImagem(sabor.rotulo)).not.toBe("");
      expect(obterImagem(sabor.lata)).not.toBe("");
      expect(obterImagem(sabor.bolha)).not.toBe("");
      for (const fruta of sabor.frutas) expect(obterImagem(fruta)).not.toBe("");
      for (const folha of sabor.folhas) expect(obterImagem(folha)).not.toBe("");
    }
  });

  it("mapeia todos os 33 assets WebP locais em IMG", () => {
    expect(Object.keys(IMG)).toHaveLength(33);
    expect(obterImagem("asset-inexistente")).toBe("");
  });

  it("gera deep-links válidos do WhatsApp com mensagem codificada", () => {
    const link = linkWhats(msgPedido(SABORES[0]!));
    expect(link.startsWith(`https://wa.me/${WHATSAPP}?text=`)).toBe(true);
    expect(decodeURIComponent(link)).toContain("Maracujá");

    const revenda = linkWhats(MSG_REVENDA);
    expect(decodeURIComponent(revenda)).toContain("Esdras Tech Solutions");
  });
});
