import { describe, expect, it } from "vitest";
import { criarBolhas, rng } from "@/bolhas.js";

describe("Sistema de bolhas determinísticas (Mulberry32)", () => {
  it("produz sequências idênticas para a mesma semente no intervalo [0, 1)", () => {
    const a = rng(42);
    const b = rng(42);
    const seqA = Array.from({ length: 20 }, () => a());
    const seqB = Array.from({ length: 20 }, () => b());

    expect(seqA).toEqual(seqB);
    for (const valor of seqA) {
      expect(valor).toBeGreaterThanOrEqual(0);
      expect(valor).toBeLessThan(1);
    }
  });

  it("produz sequências distintas para sementes diferentes", () => {
    const a = rng(11);
    const b = rng(29);
    expect(a()).not.toBe(b());
  });

  it("cria a quantidade exata de partículas CSS e limpa tudo no teardown", () => {
    const container = document.createElement("div");
    const destruir = criarBolhas(container, { n: 15, seed: 7, min: 4, max: 12 });

    expect(container.querySelectorAll(".bolha")).toHaveLength(15);
    const primeira = container.firstElementChild as HTMLElement;
    expect(primeira.style.getPropertyValue("--x")).toMatch(/%$/);
    expect(primeira.style.getPropertyValue("--s")).toMatch(/px$/);
    expect(primeira.style.getPropertyValue("--d")).toMatch(/s$/);

    destruir();
    expect(container.childElementCount).toBe(0);
  });

  it("tolera container nulo sem lançar exceção", () => {
    const destruir = criarBolhas(null);
    expect(() => destruir()).not.toThrow();
  });
});
