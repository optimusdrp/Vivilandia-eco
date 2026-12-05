/**
 * Regras da lista de espera: validação e escolha do armazenamento.
 * Dados de exemplo são fictícios e de adultos (nunca de crianças).
 */
import { describe, expect, it } from "vitest";
import { limparOrigem, validarInscricao } from "@/lib/lista-espera";
import { generateKeyPairSync } from "node:crypto";
import {
  COLECAO_LISTA_ESPERA, ConfiguracaoInvalida, ErroAoGravar, criarStoreFirestore, criarStoreMemoria, idDaInscricao,
  resolveListaEspera, type FirestoreMinimo,
} from "@/lib/server/lista-espera";
import { configFirebase } from "@/lib/server/firebase";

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
  // Conta de serviço FICTÍCIA: a chave é gerada aqui na hora, só para o formato ser válido.
  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const firebase = {
    FIREBASE_PROJECT_ID: "vivilandia-teste",
    FIREBASE_CLIENT_EMAIL: "servidor@vivilandia-teste.iam.gserviceaccount.com",
    // Como fica colada na Vercel: quebras de linha escritas como "\n".
    FIREBASE_PRIVATE_KEY: privateKey.export({ type: "pkcs8", format: "pem" }).toString().replace(/\n/g, "\\n"),
  };

  it("produção: recusa LEADS_STORE", () => {
    expect(() => resolveListaEspera({ VERCEL_ENV: "production", LEADS_STORE: "memoria", ...firebase })).toThrow(ConfiguracaoInvalida);
  });

  it("produção: exige o Firebase", () => {
    expect(() => resolveListaEspera({ VERCEL_ENV: "production", NODE_ENV: "production" })).toThrow(ConfiguracaoInvalida);
  });

  it("produção: recusa o emulador (nunca grava contatos de verdade numa máquina local)", () => {
    expect(() =>
      resolveListaEspera({ VERCEL_ENV: "production", FIREBASE_PROJECT_ID: "demo-vivilandia", FIRESTORE_EMULATOR_HOST: "127.0.0.1:8080" }),
    ).toThrow(ConfiguracaoInvalida);
  });

  it("produção com a conta de serviço: usa o Firestore", () => {
    expect(resolveListaEspera({ VERCEL_ENV: "production", ...firebase }).tipo).toBe("firestore");
  });

  it("desenvolvimento sem Firebase: usa memória", () => {
    expect(resolveListaEspera({ NODE_ENV: "development" }).tipo).toBe("memoria");
  });

  it("build de produção sem nenhuma configuração: recusa (não perde contatos em silêncio)", () => {
    expect(() => resolveListaEspera({ NODE_ENV: "production" })).toThrow(ConfiguracaoInvalida);
  });
});

describe("configFirebase", () => {
  it("emulador só com projeto demo- (nunca um projeto de verdade por engano)", () => {
    expect(configFirebase({ FIREBASE_PROJECT_ID: "demo-vivilandia", FIRESTORE_EMULATOR_HOST: "127.0.0.1:8080" })?.modo).toBe("emulador");
    expect(configFirebase({ FIREBASE_PROJECT_ID: "vivilandia-prod", FIRESTORE_EMULATOR_HOST: "127.0.0.1:8080" })).toBeNull();
  });

  it("conta de serviço incompleta ou chave em formato errado: sem configuração", () => {
    expect(configFirebase({ FIREBASE_PROJECT_ID: "x" })).toBeNull();
    expect(configFirebase({ FIREBASE_PROJECT_ID: "x", FIREBASE_CLIENT_EMAIL: "a@b.c", FIREBASE_PRIVATE_KEY: "abc" })).toBeNull();
  });

  it("devolve as quebras de linha da chave colada na Vercel", () => {
    const c = configFirebase({
      FIREBASE_PROJECT_ID: "x", FIREBASE_CLIENT_EMAIL: "a@b.c",
      FIREBASE_PRIVATE_KEY: "-----BEGIN PRIVATE KEY-----\\nAAA\\n-----END PRIVATE KEY-----\\n",
    });
    expect(c?.modo === "conta-de-servico" && c.privateKey).toBe("-----BEGIN PRIVATE KEY-----\nAAA\n-----END PRIVATE KEY-----");
  });
});

describe("store no Firestore (banco falso, sem rede)", () => {
  const dados = { nome: "Responsável Teste", email: "pessoa@exemplo.com", perfil: "familia" as const, origem: "stories-1" };

  /** Banco falso com o comportamento do Firestore: create() falha com ALREADY_EXISTS (código 6). */
  function bancoFalso(falha?: { code: unknown; message: string }) {
    const docs = new Map<string, Record<string, unknown>>();
    const db: FirestoreMinimo = {
      collection: (nome) => ({
        doc: (id) => ({
          async create(d) {
            if (falha) throw Object.assign(new Error(falha.message), { code: falha.code });
            const chave = `${nome}/${id}`;
            if (docs.has(chave)) throw Object.assign(new Error("Document already exists"), { code: 6 });
            docs.set(chave, d);
          },
        }),
      }),
    };
    return { db, docs };
  }

  it("grava uma vez e reconhece o mesmo e-mail depois", async () => {
    const { db, docs } = bancoFalso();
    const store = criarStoreFirestore(db);
    expect(await store.inscrever(dados)).toBe("nova");
    expect(await store.inscrever(dados)).toBe("existente");
    expect(docs.size).toBe(1);
  });

  it("o e-mail não aparece no caminho do documento (vai para os registros do Google)", async () => {
    const { db, docs } = bancoFalso();
    await criarStoreFirestore(db).inscrever(dados);
    const [caminho, gravado] = [...docs.entries()][0]!;
    expect(caminho).toBe(`${COLECAO_LISTA_ESPERA}/${idDaInscricao(dados.email)}`);
    expect(caminho).not.toContain("exemplo");
    // Só os campos permitidos, com o registro do consentimento.
    expect(Object.keys(gravado).sort()).toEqual(["consentimentoEm", "consentimentoVersao", "email", "nome", "origem", "perfil"]);
  });

  it("banco fora do ar: desiste no limite de tempo com DEADLINE_EXCEEDED (não deixa a pessoa esperando)", async () => {
    const parado: FirestoreMinimo = { collection: () => ({ doc: () => ({ create: () => new Promise(() => {}) }) }) };
    const erro = await criarStoreFirestore(parado, 20).inscrever(dados).catch((e: unknown) => e);
    expect((erro as Error).message).toBe("lista_espera: falha ao gravar (código DEADLINE_EXCEEDED)");
  });

  it("falha do banco: erro só com o código, sem a mensagem original nem dados da pessoa", async () => {
    const { db } = bancoFalso({ code: 7, message: `sem permissão para ${dados.email}` });
    const erro = await criarStoreFirestore(db).inscrever(dados).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(ErroAoGravar);
    expect((erro as Error).message).toBe("lista_espera: falha ao gravar (código PERMISSION_DENIED)");
    expect((erro as Error).message).not.toContain(dados.email);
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
