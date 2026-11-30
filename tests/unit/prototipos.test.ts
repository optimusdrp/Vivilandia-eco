/**
 * Protótipos de layout (/prototipo): nunca no site público de produção.
 * Liberados no computador, em Preview e no site de testes (AMBIENTE_DE_TESTES=sim, protegido por login).
 */
import { describe, expect, it } from "vitest";
import { prototiposLiberados } from "@/lib/prototipo/acesso";

describe("protótipos de layout", () => {
  it("ficam fechados no site público de produção", () => {
    expect(prototiposLiberados({ VERCEL_ENV: "production" })).toBe(false);
    expect(prototiposLiberados({ VERCEL_ENV: "production", AMBIENTE_DE_TESTES: "nao" })).toBe(false);
  });
  it("abrem no computador, em Preview e no site de testes", () => {
    expect(prototiposLiberados({})).toBe(true);
    expect(prototiposLiberados({ VERCEL_ENV: "preview" })).toBe(true);
    expect(prototiposLiberados({ VERCEL_ENV: "production", AMBIENTE_DE_TESTES: "sim" })).toBe(true);
  });
});
