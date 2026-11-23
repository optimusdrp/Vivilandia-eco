/**
 * RG39 · Política de recursos gratuitos: as duas partes que dá para conferir por código.
 *  1) Toda dependência instalada (package-lock.json) tem licença livre, ou com condição
 *     avaliada e registrada; nada proibido (GPL/AGPL, não comercial...) nem sem conferência.
 *  2) O site não carrega nada de outro domínio: a CSP só permite 'self' (e data: em imagens).
 *     Isso barra scripts de terceiros, fontes do Google, pixels e envio de dados para fora
 *     pelo navegador, inclusive na área da criança.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  CONDICOES,
  CONDICOES_ACEITAS,
  condicaoRegistrada,
  grupoDaLicenca,
  pacotesDoLock,
  problemasDeLicenca,
} from "@/lib/recursos/licencas";
import nextConfig from "@/next.config";

const RAIZ = join(__dirname, "..", "..");
const lock = JSON.parse(readFileSync(join(RAIZ, "package-lock.json"), "utf8"));

describe("classificação de licenças", () => {
  it("separa livres, com condição, proibidas e desconhecidas", () => {
    expect(grupoDaLicenca("MIT")).toBe("livre");
    expect(grupoDaLicenca("Apache-2.0")).toBe("livre");
    expect(grupoDaLicenca("OFL-1.1")).toBe("condicao");
    expect(grupoDaLicenca("GPL-3.0-only")).toBe("proibida");
    expect(grupoDaLicenca("AGPL-3.0-or-later")).toBe("proibida");
    expect(grupoDaLicenca("CC-BY-NC-4.0")).toBe("proibida");
    expect(grupoDaLicenca("CC-BY-NC-SA-4.0")).toBe("proibida");
    expect(grupoDaLicenca("CC-BY-ND-4.0")).toBe("proibida");
    expect(grupoDaLicenca("BUSL-1.1")).toBe("proibida");
    expect(grupoDaLicenca("UNLICENSED")).toBe("proibida");
    expect(grupoDaLicenca("WTFPL")).toBe("desconhecida");
    expect(grupoDaLicenca(undefined)).toBe("desconhecida");
  });

  it("AND conta a pior licença; OR conta a melhor", () => {
    expect(grupoDaLicenca("Apache-2.0 AND LGPL-3.0-or-later")).toBe("condicao");
    expect(grupoDaLicenca("MIT AND GPL-2.0-only")).toBe("proibida");
    expect(grupoDaLicenca("(MIT OR GPL-3.0-only)")).toBe("livre");
  });

  it("toda aceitação registrada explica o motivo", () => {
    for (const motivo of Object.values(CONDICOES_ACEITAS)) expect(motivo.length).toBeGreaterThan(20);
    for (const condicao of Object.values(CONDICOES)) expect(condicao.length).toBeGreaterThan(20);
    expect(condicaoRegistrada("@img/sharp-libvips-linux-x64")).toBe(true);
    expect(condicaoRegistrada("pacote-novo-qualquer")).toBe(false);
  });

  it("um pacote novo com condição, proibido ou sem licença é barrado", () => {
    const problemas = problemasDeLicenca([
      { nome: "fonte-nova", licenca: "OFL-1.1", dev: false },
      { nome: "lib-gpl", licenca: "GPL-3.0-only", dev: true },
      { nome: "sem-licenca", dev: false },
      { nome: "ok", licenca: "MIT", dev: false },
    ]);
    expect(problemas).toHaveLength(3);
    expect(problemas.join("\n")).toMatch(/fonte-nova.*sem avaliação/);
  });
});

describe("dependências instaladas", () => {
  it("o package-lock tem licença conferida para todos os pacotes", () => {
    const pacotes = pacotesDoLock(lock);
    expect(pacotes.length).toBeGreaterThan(100);
    expect(problemasDeLicenca(pacotes)).toEqual([]);
  });

  it("toda aceitação registrada corresponde a um pacote instalado (lista sem sobras)", () => {
    const nomes = pacotesDoLock(lock).map((p) => p.nome);
    for (const chave of Object.keys(CONDICOES_ACEITAS)) {
      const achou = chave.endsWith("*")
        ? nomes.some((n) => n.startsWith(chave.slice(0, -1)))
        : nomes.includes(chave);
      expect(achou, `${chave} está em CONDICOES_ACEITAS mas não está instalado`).toBe(true);
    }
  });
});

describe("nada de outros domínios no navegador", () => {
  it("a CSP só libera o próprio site", async () => {
    const regras = await nextConfig.headers!();
    const csp = regras.flatMap((r) => r.headers).find((h) => h.key === "Content-Security-Policy")?.value;
    expect(csp).toBeTruthy();
    for (const diretiva of csp!.split(";").map((d) => d.trim()).filter(Boolean)) {
      const [nome, ...fontes] = diretiva.split(/\s+/);
      for (const fonte of fontes) {
        // Permitido: 'self', 'none', 'unsafe-inline'/'unsafe-eval' (já existentes) e data: em imagens.
        const ok = /^'(self|none|unsafe-inline|unsafe-eval)'$/.test(fonte) || (nome === "img-src" && fonte === "data:");
        expect(ok, `${nome} libera "${fonte}"`).toBe(true);
      }
    }
  });
});
