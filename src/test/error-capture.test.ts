import { describe, expect, it } from "vitest";
import { describeError } from "@/lib/error-capture";
import { renderErrorPage } from "@/lib/error-page";

describe("Captura e página de fallback SSR", () => {
  it("expande mensagens e cadeia de causas em describeError", () => {
    const raiz = new Error("Conexão recusada");
    const topo = new Error("Falha ao renderizar rota", { cause: raiz });
    const texto = describeError(topo);

    expect(texto).toContain("Falha ao renderizar rota");
    expect(texto).toContain("caused by:");
    expect(texto).toContain("Conexão recusada");
  });

  it("serializa valores não-Error com segurança", () => {
    expect(describeError("erro simples")).toBe("erro simples");
    expect(describeError({ codigo: 500 })).toContain("500");
  });

  it("renderiza página HTML de erro em português com marca da ORLA", () => {
    const html = renderErrorPage();
    expect(html).toContain('lang="pt-BR"');
    expect(html).toContain("ORLA · Esdras Tech Solutions");
    expect(html).toContain("Tentar novamente");
  });
});
