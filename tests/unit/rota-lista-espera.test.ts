/**
 * Rota POST /api/lista-de-espera.
 * Cada teste usa um "IP" diferente (x-forwarded-for) para o limite por visitante
 * de um teste não interferir no outro.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/lista-de-espera/route";
import { _zerarMemoria, resolveListaEspera, type criarStoreMemoria } from "@/lib/server/lista-espera";

const HOST = "vivilandia.teste";
let ipSeq = 0;

function pedido(corpo: unknown, opcoes: { tipo?: "json" | "form"; origin?: string | null; ip?: string; referer?: string } = {}) {
  const tipo = opcoes.tipo ?? "json";
  const headers = new Headers({
    host: HOST,
    "x-forwarded-for": opcoes.ip ?? `10.0.0.${++ipSeq}`,
    "content-type": tipo === "json" ? "application/json" : "application/x-www-form-urlencoded",
  });
  if (opcoes.origin !== null) headers.set("origin", opcoes.origin ?? `https://${HOST}`);
  if (opcoes.referer) headers.set("referer", opcoes.referer);
  const body =
    typeof corpo === "string"
      ? corpo
      : tipo === "json"
        ? JSON.stringify(corpo)
        : new URLSearchParams(corpo as Record<string, string>).toString();
  return new Request(`https://${HOST}/api/lista-de-espera`, { method: "POST", headers, body });
}

const valido = { nome: "Responsável Teste", email: "teste@exemplo.com", perfil: "familia", consentimento: true };
const memoria = () => resolveListaEspera() as ReturnType<typeof criarStoreMemoria>;

beforeEach(() => {
  vi.stubEnv("LEADS_STORE", "memoria");
  _zerarMemoria();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/lista-de-espera", () => {
  it("grava um envio válido e responde ok", async () => {
    const r = await POST(pedido(valido));
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true });
    expect(memoria().listar()).toHaveLength(1);
  });

  it("e-mail repetido recebe a mesma resposta (não revela quem já está na lista)", async () => {
    await POST(pedido(valido));
    const r = await POST(pedido({ ...valido, email: "TESTE@exemplo.com" }));
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true });
    expect(memoria().listar()).toHaveLength(1);
  });

  it("dados inválidos: 400 com os campos a corrigir, nada gravado", async () => {
    const r = await POST(pedido({ ...valido, email: "x", consentimento: false }));
    expect(r.status).toBe(400);
    const json = await r.json();
    expect(Object.keys(json.erros).sort()).toEqual(["consentimento", "email"]);
    expect(memoria().listar()).toHaveLength(0);
  });

  it("campo-isca preenchido: finge sucesso e não grava", async () => {
    const r = await POST(pedido({ ...valido, site: "http://spam" }));
    expect(r.status).toBe(200);
    expect(memoria().listar()).toHaveLength(0);
  });

  it("envio vindo de outro site: 403", async () => {
    const r = await POST(pedido(valido, { origin: "https://site-malicioso.example" }));
    expect(r.status).toBe(403);
    expect(memoria().listar()).toHaveLength(0);
  });

  it("limite por visitante: a 6ª tentativa em 10 minutos recebe 429", async () => {
    const ip = "10.9.9.9";
    for (let i = 0; i < 5; i++) {
      const r = await POST(pedido({ ...valido, email: `p${i}@exemplo.com` }, { ip }));
      expect(r.status).toBe(200);
    }
    const r = await POST(pedido({ ...valido, email: "p6@exemplo.com" }, { ip }));
    expect(r.status).toBe(429);
  });

  it("corpo grande demais ou JSON quebrado: 400", async () => {
    expect((await POST(pedido(JSON.stringify({ ...valido, nome: "a".repeat(5000) })))).status).toBe(400);
    expect((await POST(pedido("{quebrado"))).status).toBe(400);
  });

  it("não grava campos extras (nenhum dado de criança passa)", async () => {
    await POST(pedido({ ...valido, nomeCrianca: "x", idade: 4 }));
    const [item] = memoria().listar();
    expect(Object.keys(item ?? {}).sort()).toEqual(["consentimentoEm", "email", "nome", "origem", "perfil"]);
  });

  it("sem JavaScript (formulário comum): redireciona para obrigado", async () => {
    const r = await POST(
      pedido({ ...valido, consentimento: "on" }, { tipo: "form", referer: `https://${HOST}/?origem=Stories-1` }),
    );
    expect(r.status).toBe(303);
    expect(new URL(r.headers.get("location") ?? "").pathname).toBe("/lista-de-espera/obrigado");
    // A origem veio do endereço da página (plano B sem JavaScript).
    expect(memoria().listar()[0]?.origem).toBe("stories-1");
  });

  it("sem JavaScript com erro: redireciona para a página de erro com o motivo", async () => {
    const r = await POST(pedido({ ...valido, email: "x" } as Record<string, unknown>, { tipo: "form" }));
    expect(r.status).toBe(303);
    expect(r.headers.get("location")).toContain("/lista-de-espera/erro?motivo=dados");
  });

  it("produção sem banco: 503 e o log não contém e-mail nem nome", async () => {
    vi.stubEnv("LEADS_STORE", "");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("FIREBASE_PROJECT_ID", "");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await POST(pedido(valido));
    expect(r.status).toBe(503);
    const escrito = log.mock.calls.flat().join(" ");
    expect(escrito).not.toContain(valido.email);
    expect(escrito).not.toContain(valido.nome);
  });
});
