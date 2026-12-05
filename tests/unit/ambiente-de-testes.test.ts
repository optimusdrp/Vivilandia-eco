/**
 * Fase de testes na Vercel grátis: com AMBIENTE_DE_TESTES=sim o site avisa que é teste
 * e pede para não ser indexado; sem a variável, nada muda.
 * E a regra de segurança continua: num deploy de produção da Vercel o servidor exige o Firebase,
 * mesmo marcado como ambiente de testes (não existe atalho para a memória lá).
 */
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NAO_INDEXAR, emAmbienteDeTestes } from "@/lib/ambiente";
import { FaixaAmbienteDeTestes } from "@/components/FaixaAmbienteDeTestes";
import { ConfiguracaoInvalida, resolveListaEspera } from "@/lib/server/lista-espera";
import nextConfig from "@/next.config";

const original = process.env.AMBIENTE_DE_TESTES;
afterEach(() => {
  if (original === undefined) delete process.env.AMBIENTE_DE_TESTES;
  else process.env.AMBIENTE_DE_TESTES = original;
});

async function cabecalhos() {
  const regras = await nextConfig.headers!();
  return regras.flatMap((r) => r.headers);
}

describe("ambiente de testes", () => {
  it("só liga com o valor exato sim", () => {
    expect(emAmbienteDeTestes({ AMBIENTE_DE_TESTES: "sim" })).toBe(true);
    expect(emAmbienteDeTestes({ AMBIENTE_DE_TESTES: " SIM " })).toBe(true);
    expect(emAmbienteDeTestes({ AMBIENTE_DE_TESTES: "nao" })).toBe(false);
    expect(emAmbienteDeTestes({ AMBIENTE_DE_TESTES: "1" })).toBe(false);
    expect(emAmbienteDeTestes({})).toBe(false);
  });

  it("com a variável: faixa visível e cabeçalho para não indexar", async () => {
    process.env.AMBIENTE_DE_TESTES = "sim";
    const html = renderToStaticMarkup(createElement(FaixaAmbienteDeTestes));
    expect(html).toContain("Ambiente de testes da Vivilândia");
    expect(html).toContain("Não use dados reais");
    expect((await cabecalhos()).find((h) => h.key === "X-Robots-Tag")?.value).toBe(NAO_INDEXAR);
  });

  it("sem a variável: sem faixa e sem cabeçalho", async () => {
    delete process.env.AMBIENTE_DE_TESTES;
    expect(renderToStaticMarkup(createElement(FaixaAmbienteDeTestes))).toBe("");
    expect((await cabecalhos()).some((h) => h.key === "X-Robots-Tag")).toBe(false);
  });

  it("produção da Vercel continua exigindo o Firebase, mesmo em ambiente de testes", () => {
    expect(() => resolveListaEspera({ VERCEL_ENV: "production", AMBIENTE_DE_TESTES: "sim" })).toThrow(ConfiguracaoInvalida);
    expect(() =>
      resolveListaEspera({ VERCEL_ENV: "production", AMBIENTE_DE_TESTES: "sim", LEADS_STORE: "memoria" }),
    ).toThrow(ConfiguracaoInvalida);
  });
});

describe("log de falha ao gravar (usado no guia de problemas)", () => {
  it("leva só o código técnico do Firestore e descarta qualquer outro texto", async () => {
    const { ErroAoGravar } = await import("@/lib/server/lista-espera");
    expect(new ErroAoGravar(7).message).toBe("lista_espera: falha ao gravar (código PERMISSION_DENIED)");
    expect(new ErroAoGravar("not-found").codigo).toBe("NOT_FOUND");
    expect(new ErroAoGravar("pessoa@exemplo.invalid").codigo).toBe("desconhecido");
    expect(new ErroAoGravar(99).codigo).toBe("desconhecido");
    expect(new ErroAoGravar(undefined).message).toContain("desconhecido");
  });
});
