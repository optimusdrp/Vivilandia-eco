/**
 * POST /api/lista-de-espera — inscrição no pré-lançamento.
 *
 * Funciona de dois jeitos:
 *  1. Com JavaScript: o formulário envia JSON e recebe JSON ({ ok } ou { erros }).
 *  2. Sem JavaScript: o navegador envia o formulário normal e recebe um
 *     redirecionamento (303) para a página de "obrigado" ou de "erro".
 *
 * Proteções:
 *  - Só aceita envio vindo do próprio site (cabeçalho Origin).
 *  - Limite de 5 tentativas a cada 10 minutos por visitante.
 *  - Campo-isca "site" (escondido): robôs preenchem, pessoas não. Se vier preenchido,
 *    respondemos "ok" sem gravar nada (o robô não aprende que foi barrado).
 *  - E-mail repetido recebe a mesma resposta de sucesso, para ninguém descobrir
 *    quem já está na lista.
 *  - Nenhum dado pessoal vai para o log.
 */
import { NextResponse } from "next/server";
import { validarInscricao, limparOrigem } from "@/lib/lista-espera";
import { ConfiguracaoInvalida, ErroAoGravar, resolveListaEspera } from "@/lib/server/lista-espera";
import { criarLimitador, ipDaRequisicao } from "@/lib/server/limite";

// Sempre roda no servidor Node, a cada pedido (nada em cache).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limitador = criarLimitador(5, 10 * 60 * 1000);
const TAMANHO_MAXIMO = 4 * 1024; // 4 KB: o formulário é pequeno; corpo maior é descartado.

type Motivo = "dados" | "limite" | "indisponivel" | "origem";

/** Lê o corpo como JSON ou como formulário comum, sem aceitar corpos enormes. */
async function lerCorpo(req: Request): Promise<{ dados: Record<string, unknown>; formulario: boolean } | null> {
  const tipo = req.headers.get("content-type") ?? "";
  const bruto = await req.text();
  if (bruto.length > TAMANHO_MAXIMO) return null;
  if (tipo.includes("application/json")) {
    try {
      const json: unknown = JSON.parse(bruto);
      if (!json || typeof json !== "object" || Array.isArray(json)) return null;
      return { dados: json as Record<string, unknown>, formulario: false };
    } catch {
      return null;
    }
  }
  if (tipo.includes("application/x-www-form-urlencoded")) {
    return { dados: Object.fromEntries(new URLSearchParams(bruto)), formulario: true };
  }
  return null;
}

/** O envio precisa vir do próprio site (evita formulários de outros sites postando aqui). */
function origemPermitida(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // navegadores antigos/sem Origin: o limite por visitante ainda vale
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

/**
 * Sem JavaScript, a origem do link (?origem=...) não chega no formulário.
 * Plano B: ler da página de onde o formulário foi enviado (cabeçalho Referer, mesmo site).
 */
function origemDoReferer(req: Request): string | null {
  const ref = req.headers.get("referer");
  if (!ref) return null;
  try {
    const url = new URL(ref);
    if (url.host !== req.headers.get("host")) return null;
    return limparOrigem(url.searchParams.get("origem") ?? url.searchParams.get("utm_source"));
  } catch {
    return null;
  }
}

function responder(formulario: boolean, req: Request, status: number, corpo: Record<string, unknown>) {
  if (!formulario) return NextResponse.json(corpo, { status });
  // Sem JS: manda a pessoa para uma página com a mensagem certa.
  const destino = corpo.ok ? "/lista-de-espera/obrigado" : `/lista-de-espera/erro?motivo=${String(corpo.motivo)}`;
  return NextResponse.redirect(new URL(destino, req.url), 303);
}

export async function POST(req: Request) {
  const formularioDeclarado = (req.headers.get("content-type") ?? "").includes("form-urlencoded");
  const erro = (status: number, motivo: Motivo, extra: Record<string, unknown> = {}) =>
    responder(formularioDeclarado, req, status, { ok: false, motivo, ...extra });

  if (!origemPermitida(req)) return erro(403, "origem");
  if (!limitador.permitir(ipDaRequisicao(req.headers))) return erro(429, "limite");

  const corpo = await lerCorpo(req);
  if (!corpo) return erro(400, "dados");

  // Campo-isca preenchido = robô. Resposta igual à de sucesso, sem gravar.
  if (typeof corpo.dados.site === "string" && corpo.dados.site.trim() !== "") {
    return responder(corpo.formulario, req, 200, { ok: true });
  }

  const validacao = validarInscricao({
    ...corpo.dados,
    origem: corpo.dados.origem ?? origemDoReferer(req),
  });
  if (!validacao.ok) return erro(400, "dados", { erros: validacao.erros });

  try {
    const store = resolveListaEspera();
    await store.inscrever(validacao.dados); // "nova" ou "existente": a resposta é a mesma
    return responder(corpo.formulario, req, 200, { ok: true });
  } catch (e) {
    // Log sem dados pessoais: só o tipo do problema.
    // Configuração errada: mensagem nossa. Falha no banco: só o código técnico do Firestore (ex.: PERMISSION_DENIED).
    console.error(
      e instanceof ConfiguracaoInvalida || e instanceof ErroAoGravar
        ? `lista-de-espera: ${e.message}`
        : "lista-de-espera: falha ao gravar",
    );
    return erro(503, "indisponivel");
  }
}
