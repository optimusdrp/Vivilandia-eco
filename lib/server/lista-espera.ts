/**
 * Onde a lista de espera é gravada (somente no servidor).
 *
 * Padrão do projeto: resolveListaEspera(env) escolhe o "store":
 *  - Supabase (produção e qualquer ambiente com SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY);
 *  - memória (desenvolvimento e testes, ou LEADS_STORE=memoria fora da produção).
 *
 * Regras de segurança:
 *  - Na produção da Vercel, LEADS_STORE é proibido e o Supabase é obrigatório:
 *    sem ele, o servidor recusa em vez de "fingir" que gravou e perder contatos.
 *  - A chave service role nunca sai do servidor (este arquivo não é importado por componentes).
 *  - Nada de e-mail ou nome em logs.
 */
import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Inscricao } from "@/lib/lista-espera";
import { SITE } from "@/lib/site";

export type ResultadoGravacao = "nova" | "existente";

export interface ListaEsperaStore {
  readonly tipo: "memoria" | "supabase";
  inscrever(dados: Inscricao): Promise<ResultadoGravacao>;
}

/** Erro de configuração: o servidor não deve aceitar inscrições assim. */
export class ConfiguracaoInvalida extends Error {}

/**
 * Falha ao gravar no banco. Guarda só o código técnico do Postgres (SQLSTATE, 5 letras/números,
 * ex.: 42501 = sem permissão, 42P01 = tabela não existe), que vai para o log e ajuda a resolver
 * o problema (docs/configuracao/07-PROBLEMAS-COMUNS.md). Qualquer outro formato vira "desconhecido",
 * para nunca carregar dado da pessoa.
 */
export class ErroAoGravar extends Error {
  readonly sqlstate: string;
  constructor(sqlstate: string | undefined) {
    const limpo = sqlstate && /^[0-9A-Z]{5}$/.test(sqlstate) ? sqlstate : "desconhecido";
    super(`lista_espera: falha ao gravar (código ${limpo})`);
    this.sqlstate = limpo;
  }
}

type Env = Record<string, string | undefined>;

/** Produção de verdade = deploy de produção na Vercel. */
export function emProducao(env: Env): boolean {
  return env.VERCEL_ENV === "production";
}

/* ------------------------------ store em memória ----------------------------- */

export function criarStoreMemoria(): ListaEsperaStore & { listar(): Inscricao[] } {
  // Chave = e-mail em minúsculas: o mesmo e-mail não entra duas vezes.
  const itens = new Map<string, Inscricao & { consentimentoEm: string }>();
  return {
    tipo: "memoria",
    async inscrever(dados) {
      if (itens.has(dados.email)) return "existente";
      itens.set(dados.email, { ...dados, consentimentoEm: new Date().toISOString() });
      return "nova";
    },
    listar: () => [...itens.values()],
  };
}

/* ------------------------------ store no Supabase ---------------------------- */

function criarStoreSupabase(url: string, chave: string): ListaEsperaStore {
  // persistSession: false -> o cliente do servidor não guarda sessão nem cookies.
  const db = createClient(url, chave, { auth: { persistSession: false, autoRefreshToken: false } });
  return {
    tipo: "supabase",
    async inscrever(dados) {
      const { error } = await db.from("lista_espera").insert({
        nome: dados.nome,
        email: dados.email,
        perfil: dados.perfil,
        origem: dados.origem,
        consentimento_em: new Date().toISOString(),
        consentimento_versao: SITE.privacidadeVersao,
      });
      if (!error) return "nova";
      // 23505 = violação do índice único do e-mail: a pessoa já está na lista.
      if (error.code === "23505") return "existente";
      // Só o código do erro vai para o log; nunca os dados da pessoa.
      throw new ErroAoGravar(error.code);
    },
  };
}

/* --------------------------------- resolução --------------------------------- */

// Um store em memória por processo do servidor (some ao reiniciar: é só para dev e testes).
let memoriaCompartilhada: ReturnType<typeof criarStoreMemoria> | null = null;

export function resolveListaEspera(env: Env = process.env): ListaEsperaStore {
  const url = env.SUPABASE_URL?.trim();
  const chave = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const forcarMemoria = env.LEADS_STORE === "memoria";

  if (emProducao(env)) {
    if (env.LEADS_STORE) {
      throw new ConfiguracaoInvalida("LEADS_STORE não pode ser configurado em produção.");
    }
    if (!url || !chave) {
      throw new ConfiguracaoInvalida("Supabase não configurado em produção.");
    }
    return criarStoreSupabase(url, chave);
  }

  if (forcarMemoria) return (memoriaCompartilhada ??= criarStoreMemoria());
  if (url && chave) return criarStoreSupabase(url, chave);
  // Sem Supabase: memória só em desenvolvimento/teste. Um build local de produção
  // sem configuração também recusa, para ninguém publicar "sem banco" sem perceber.
  if (env.NODE_ENV !== "production") return (memoriaCompartilhada ??= criarStoreMemoria());
  throw new ConfiguracaoInvalida("Lista de espera sem armazenamento configurado.");
}

/** Só para testes: zera o store em memória compartilhado. */
export function _zerarMemoria() {
  memoriaCompartilhada = null;
}
