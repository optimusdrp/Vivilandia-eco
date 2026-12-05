/**
 * Integração com o emulador do Firestore (npm run db:regras).
 *
 * 1. As regras de verdade (firestore.rules) negam leitura e escrita a qualquer pessoa no navegador,
 *    logada ou não.
 * 2. O servidor (Admin SDK) grava a lista de espera e reconhece o e-mail repetido.
 * Dados fictícios de adultos; nada de criança.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { assertFails, initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { configFirebase, firestoreDoServidor } from "@/lib/server/firebase";
import { COLECAO_LISTA_ESPERA, criarStoreFirestore } from "@/lib/server/lista-espera";

const PROJETO = "demo-vivilandia";
let ambiente: RulesTestEnvironment;

beforeAll(async () => {
  if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Rode com: npm run db:regras (liga o emulador).");
  ambiente = await initializeTestEnvironment({
    projectId: PROJETO,
    firestore: { rules: readFileSync("firestore.rules", "utf8") },
  });
});

afterAll(async () => {
  await ambiente?.cleanup();
});

describe("regras do Firestore no emulador", () => {
  it("visitante sem login não lê nem grava nada", async () => {
    const db = ambiente.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, COLECAO_LISTA_ESPERA, "qualquer")));
    await assertFails(setDoc(doc(db, COLECAO_LISTA_ESPERA, "qualquer"), { email: "pessoa@exemplo.com" }));
  });

  it("nem uma pessoa logada lê ou grava (o navegador nunca acessa o banco)", async () => {
    const db = ambiente.authenticatedContext("responsavel-ficticio").firestore();
    await assertFails(getDoc(doc(db, "familias", "responsavel-ficticio")));
    await assertFails(setDoc(doc(db, "familias", "responsavel-ficticio"), { plano: "premium" }));
  });
});

describe("servidor (Admin SDK) no emulador", () => {
  it("grava a inscrição e reconhece o mesmo e-mail", async () => {
    const config = configFirebase({ FIREBASE_PROJECT_ID: PROJETO, FIRESTORE_EMULATOR_HOST: process.env.FIRESTORE_EMULATOR_HOST });
    expect(config?.modo).toBe("emulador");
    const store = criarStoreFirestore(firestoreDoServidor(config!));
    const dados = { nome: "Responsável Teste", email: `teste-${Date.now()}@exemplo.com`, perfil: "familia" as const, origem: null };
    expect(await store.inscrever(dados)).toBe("nova");
    expect(await store.inscrever(dados)).toBe("existente");
  });
});
