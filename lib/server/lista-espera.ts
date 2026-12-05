/**
 * Onde a lista de espera é gravada (somente no servidor).
 *
 * Padrão do projeto: resolveListaEspera(env) escolhe o "store":
 *  - Firestore (produção e qualquer ambiente com o Firebase configurado: conta de serviço
 *    ou o emulador local);
 *  - memória (desenvolvimento e testes, ou LEADS_STORE=memoria fora da produção).
 *
 * Regras de segurança:
 *  - Na produção da Vercel, LEADS_STORE é proibido e o Firestore é obrigatório:
 *    sem ele, o servidor recusa em vez de "fingir" que gravou e perder contatos.
 *  - Produção nunca fala com o emulador (FIRESTORE_EMULATOR_HOST é recusado lá).
 *  - A chave da conta de serviço nunca sai do servidor (este arquivo não é importado por componentes)
 *    e o navegador não acessa o Firestore: as regras em firestore.rules negam tudo, e só o
 *    Admin SDK do servidor (que ignora as regras) lê e grava.
 *  - Nada de e-mail ou nome em logs.
 */
import "server-only";
import { createHash } from "node:crypto";
import type { Inscricao } from "@/lib/lista-espera";
import { SITE } from "@/lib/site";
import { configFirebase, firestoreDoServidor } from "@/lib/server/firebase";

export type ResultadoGravacao = "nova" | "existente";

export interface ListaEsperaStore {
  readonly tipo: "memoria" | "firestore";
  inscrever(dados: Inscricao): Promise<ResultadoGravacao>;
}

/** Erro de configuração: o servidor não deve aceitar inscrições assim. */
export class ConfiguracaoInvalida extends Error {}

/**
 * Falha ao gravar no banco. Guarda só o nome do código de erro do Firestore (gRPC), por exemplo
 * PERMISSION_DENIED (a conta de serviço não tem permissão) ou NOT_FOUND (banco não criado),
 * que vai para o log e ajuda a resolver o problema (docs/configuracao/07-PROBLEMAS-COMUNS.md).
 * Qualquer outro valor vira "desconhecido", para nunca carregar dado da pessoa.
 */
const CODIGOS_GRPC = [
  "OK", "CANCELLED", "UNKNOWN", "INVALID_ARGUMENT", "DEADLINE_EXCEEDED", "NOT_FOUND", "ALREADY_EXISTS",
  "PERMISSION_DENIED", "RESOURCE_EXHAUSTED", "FAILED_PRECONDITION", "ABORTED", "OUT_OF_RANGE",
  "UNIMPLEMENTED", "INTERNAL", "UNAVAILABLE", "DATA_LOSS", "UNAUTHENTICATED",
] as const;

export class ErroAoGravar extends Error {
  readonly codigo: string;
  constructor(codigo: unknown) {
    super("lista_espera: falha ao gravar");
    this.codigo = nomeDoCodigo(codigo);
    this.message = `lista_espera: falha ao gravar (código ${this.codigo})`;
  }
}

/** Aceita o número (6) ou o nome ("already-exists"/"ALREADY_EXISTS") do código gRPC; o resto vira "desconhecido". */
function nomeDoCodigo(codigo: unknown): string {
  if (typeof codigo === "number" && Number.isInteger(codigo) && codigo >= 0 && codigo < CODIGOS_GRPC.length) {
    return CODIGOS_GRPC[codigo]!;
  }
  if (typeof codigo === "string") {
    const nome = codigo.trim().toUpperCase().replace(/-/g, "_");
    if ((CODIGOS_GRPC as readonly string[]).includes(nome)) return nome;
  }
  return "desconhecido";
}

type Env = Record<string, string | undefined>;

/** Produção de verdade = deploy de produção na Vercel. */
export function emProducao(env: Env): boolean {
  return env.VERCEL_ENV === "production";
}

/**
 * Identificador do documento: hash do e-mail (já em minúsculas pela validação).
 * Assim o mesmo e-mail nunca entra duas vezes (o Firestore recusa criar um documento que já existe)
 * e o e-mail não aparece no caminho do documento, que vai para os registros do Google.
 */
export function idDaInscricao(email: string): string {
  return createHash("sha256").update(email).digest("hex");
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

/* ------------------------------ store no Firestore --------------------------- */

/**
 * O mínimo do Firestore que este store usa. Assim os testes passam um banco falso
 * sem rede, e o código real recebe o Firestore do Admin SDK.
 */
export interface FirestoreMinimo {
  collection(nome: string): { doc(id: string): { create(dados: Record<string, unknown>): Promise<unknown> } };
}

/** Coleção da lista de espera (o mesmo nome da antiga tabela). */
export const COLECAO_LISTA_ESPERA = "lista_espera";

/** Tempo máximo de uma gravação. Sem isso, com o banco fora do ar o SDK tenta de novo por mais de um minuto. */
export const LIMITE_GRAVACAO_MS = 10_000;

/** Corre a promessa contra o relógio: passou do limite, vira erro DEADLINE_EXCEEDED. */
function comLimite<T>(promessa: Promise<T>, ms: number): Promise<T> {
  let relogio: ReturnType<typeof setTimeout> | undefined;
  const estouro = new Promise<never>((_, rejeitar) => {
    relogio = setTimeout(() => rejeitar(Object.assign(new Error("tempo esgotado"), { code: 4 })), ms);
  });
  return Promise.race([promessa, estouro]).finally(() => clearTimeout(relogio));
}

export function criarStoreFirestore(db: FirestoreMinimo, limiteMs = LIMITE_GRAVACAO_MS): ListaEsperaStore {
  return {
    tipo: "firestore",
    async inscrever(dados) {
      try {
        // create() falha com ALREADY_EXISTS se o documento existe: é o "índice único" do e-mail.
        const gravacao = db.collection(COLECAO_LISTA_ESPERA).doc(idDaInscricao(dados.email)).create({
          nome: dados.nome,
          email: dados.email,
          perfil: dados.perfil,
          origem: dados.origem,
          consentimentoEm: new Date().toISOString(),
          consentimentoVersao: SITE.privacidadeVersao,
        });
        await comLimite(gravacao, limiteMs);
        return "nova";
      } catch (e) {
        const codigo = (e as { code?: unknown } | null)?.code;
        if (nomeDoCodigo(codigo) === "ALREADY_EXISTS") return "existente";
        // Só o código do erro vai para o log; nunca os dados da pessoa nem a mensagem original.
        throw new ErroAoGravar(codigo);
      }
    },
  };
}

/* --------------------------------- resolução --------------------------------- */

// Um store em memória por processo do servidor (some ao reiniciar: é só para dev e testes).
let memoriaCompartilhada: ReturnType<typeof criarStoreMemoria> | null = null;

export function resolveListaEspera(env: Env = process.env): ListaEsperaStore {
  const forcarMemoria = env.LEADS_STORE === "memoria";

  if (emProducao(env)) {
    if (env.LEADS_STORE) {
      throw new ConfiguracaoInvalida("LEADS_STORE não pode ser configurado em produção.");
    }
    if (env.FIRESTORE_EMULATOR_HOST) {
      throw new ConfiguracaoInvalida("FIRESTORE_EMULATOR_HOST não pode ser configurado em produção.");
    }
    const config = configFirebase(env);
    if (!config) throw new ConfiguracaoInvalida("Firebase não configurado em produção.");
    return criarStoreFirestore(firestoreDoServidor(config));
  }

  if (forcarMemoria) return (memoriaCompartilhada ??= criarStoreMemoria());
  const config = configFirebase(env);
  if (config) return criarStoreFirestore(firestoreDoServidor(config));
  // Sem Firebase: memória só em desenvolvimento/teste. Um build local de produção
  // sem configuração também recusa, para ninguém publicar "sem banco" sem perceber.
  if (env.NODE_ENV !== "production") return (memoriaCompartilhada ??= criarStoreMemoria());
  throw new ConfiguracaoInvalida("Lista de espera sem armazenamento configurado.");
}

/** Só para testes: zera o store em memória compartilhado. */
export function _zerarMemoria() {
  memoriaCompartilhada = null;
}
