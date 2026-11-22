/**
 * Regras da lista de espera: validação e escolha do armazenamento.
 * Dados de exemplo são fictícios e de adultos (nunca de crianças).
 */
import { describe, expect, it } from "vitest";
import { limparOrigem, validarInscricao } from "@/lib/lista-espera";
import { ConfiguracaoInvalida, resolveListaEspera, criarStoreMemoria } from "@/lib/server/lista-espera";

const valido = { nome: "  Responsável   Teste ", email: "Pessoa@Exemplo.COM ", perfil: "familia", consentimento: true };

describe("validarInscricao", () => {
  it("aceita e limpa um envio correto", () => {
    const r = validarInscricao(valido);
    expect(r).toEqual({
      ok: true,
      dados: { nome: "Responsável Teste", email: "pessoa@exemplo.com", perfil: "familia", origem: null },
    });
  });

  it("aceita o checkbox no formato de formulário (on)", () => {
    expect(validarInscricao({ ...valido, consentimento: "on" }).ok).toBe(true);
  });

  it("exige a autorização (consentimento)", () => {
    const r = validarInscricao({ ...valido, consentimento: false });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erros.consentimento).toBeTruthy();
  });

  it("recusa e-mail inválido, perfil desconhecido e nome curto", () => {
    const r = validarInscricao({ nome: "A", email: "sem-arroba", perfil: "admin", consentimento: true });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.erros).sort()).toEqual(["email", "nome", "perfil"]);
  });

  it("recusa tipos estranhos sem quebrar (objetos e números no lugar de texto)", () => {
    const r = validarInscricao({ nome: { a: 1 }, email: 42, perfil: ["familia"], consentimento: "talvez" });
    expect(r.ok).toBe(false);
  });

  it("ignora campos extras: nada além do permitido chega aos dados", () => {
    const r = validarInscricao({ ...valido, idadeCrianca: "4", nomeCrianca: "x" });
    expect(r.ok && Object.keys(r.dados).sort()).toEqual(["email", "nome", "origem", "perfil"]);
  });
});

describe("limparOrigem", () => {
  it("guarda só letras, números, hífen e sublinhado, até 40 caracteres", () => {
    expect(limparOrigem("Stories-Semana_1")).toBe("stories-semana_1");
    expect(limparOrigem("<script>alert(1)</script>")).toBe("scriptalert1script");
    expect(limparOrigem("a".repeat(60))).toHaveLength(40);
    expect(limparOrigem("   ")).toBeNull();
    expect(limparOrigem("!!!")).toBeNull();
  });
});

describe("resolveListaEspera", () => {
  const supa = { SUPABASE_URL: "https://exemplo.supabase.co", SUPABASE_SERVICE_ROLE_KEY: "chave-de-teste" };

  it("produção: recusa LEADS_STORE", () => {
    expect(() => resolveListaEspera({ VERCEL_ENV: "production", LEADS_STORE: "memoria", ...supa })).toThrow(ConfiguracaoInvalida);
  });

  it("produção: exige Supabase", () => {
    expect(() => resolveListaEspera({ VERCEL_ENV: "production", NODE_ENV: "production" })).toThrow(ConfiguracaoInvalida);
  });

  it("produção com Supabase: usa Supabase", () => {
    expect(resolveListaEspera({ VERCEL_ENV: "production", ...supa }).tipo).toBe("supabase");
  });

  it("desenvolvimento sem Supabase: usa memória", () => {
    expect(resolveListaEspera({ NODE_ENV: "development" }).tipo).toBe("memoria");
  });

  it("build de produção sem nenhuma configuração: recusa (não perde contatos em silêncio)", () => {
    expect(() => resolveListaEspera({ NODE_ENV: "production" })).toThrow(ConfiguracaoInvalida);
  });
});

describe("store em memória", () => {
  it("não duplica o mesmo e-mail", async () => {
    const store = criarStoreMemoria();
    const dados = { nome: "Teste", email: "a@exemplo.com", perfil: "escola" as const, origem: null };
    expect(await store.inscrever(dados)).toBe("nova");
    expect(await store.inscrever(dados)).toBe("existente");
    expect(store.listar()).toHaveLength(1);
  });
});
