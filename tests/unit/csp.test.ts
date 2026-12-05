/**
 * CSP: o site nunca pode ser embrulhado por outro site, exceto a prévia do AI Studio
 * em desenvolvimento, quando pedida (PREVIA_AI_STUDIO=sim).
 */
import { describe, expect, it } from "vitest";
import { montarCsp, previaAiStudioLiberada } from "@/lib/seguranca/csp";

const quadro = (csp: string) => csp.split("; ").find((d) => d.startsWith("frame-ancestors"));

describe("frame-ancestors", () => {
  it("padrão: ninguém embrulha o site", () => {
    expect(quadro(montarCsp({ NODE_ENV: "development" }))).toBe("frame-ancestors 'none'");
    expect(quadro(montarCsp({ NODE_ENV: "production" }))).toBe("frame-ancestors 'none'");
  });

  it("desenvolvimento com PREVIA_AI_STUDIO=sim: libera só o AI Studio", () => {
    const d = quadro(montarCsp({ NODE_ENV: "development", PREVIA_AI_STUDIO: "sim" }));
    expect(d).toContain("https://aistudio.google.com");
    expect(d).not.toContain("*.google.com"); // nenhum outro site do Google
  });

  it("build de produção ignora a variável (nunca no site publicado)", () => {
    expect(previaAiStudioLiberada({ NODE_ENV: "production", PREVIA_AI_STUDIO: "sim" })).toBe(false);
    expect(quadro(montarCsp({ NODE_ENV: "production", PREVIA_AI_STUDIO: "sim" }))).toBe("frame-ancestors 'none'");
  });

  it("deploy de produção da Vercel ignora a variável, mesmo em modo de desenvolvimento", () => {
    expect(previaAiStudioLiberada({ NODE_ENV: "development", VERCEL_ENV: "production", PREVIA_AI_STUDIO: "sim" })).toBe(false);
  });

  it("valor diferente de sim não libera", () => {
    expect(previaAiStudioLiberada({ NODE_ENV: "development", PREVIA_AI_STUDIO: "true" })).toBe(false);
  });
});
