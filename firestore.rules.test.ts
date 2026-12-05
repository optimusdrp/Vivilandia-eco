/**
 * Phase 0 Test Runner — Dirty Dozen Firestore Security Rules verification.
 * Run with the Firestore Emulator (`npm run db:regras` or vitest against emulator).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, it } from "vitest";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

const hasEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

describe.skipIf(!hasEmulator)("Firestore Rules — Dirty Dozen Security Suite", () => {
  let testEnv: RulesTestEnvironment;

  beforeAll(async () => {
    const [host, portStr] = (process.env.FIRESTORE_EMULATOR_HOST ?? "127.0.0.1:8080").split(":");
    testEnv = await initializeTestEnvironment({
      projectId: "demo-vivilandia",
      firestore: {
        host: host || "127.0.0.1",
        port: Number(portStr || 8080),
        rules: readFileSync(join(process.cwd(), "firestore.rules"), "utf8"),
      },
    });
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  const validUser = (uid: string, email: string) => ({
    uid,
    displayName: "Marina",
    email,
    accountType: "familia",
    planName: "Família Anual",
    paymentMethod: "cartao",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  it("1. Rejects privilege escalation shadow fields on /users/{uid}", async () => {
    const db = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertFails(
      setDoc(doc(db, "users", "alice"), {
        ...validUser("alice", "alice@example.com"),
        isAdmin: true,
        role: "admin",
      }),
    );
  });

  it("2. Rejects client writes to /admins/{uid}", async () => {
    const db = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertFails(setDoc(doc(db, "admins", "alice"), { uid: "alice", grantedAt: serverTimestamp() }));
  });

  it("3. Rejects unverified admin email spoofing on /catalog", async () => {
    const db = testEnv.authenticatedContext("spoof", { email: "optimusdrp@gmail.com", email_verified: false }).firestore();
    await assertFails(
      setDoc(doc(db, "catalog", "MAT-999"), {
        code: "MAT-999",
        titulo: "Spoof",
        tipo: "Receita",
        pilar: "cozinhar",
        faixa: "3 a 6 anos",
        tempo: "10 min",
        situacao: "Publicado",
        quando: "hoje",
        avisoSeguranca: "",
        authorId: "spoof",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("4. Blocks cross-user PII read on /users/{otherUid}", async () => {
    const bobDb = testEnv.authenticatedContext("bob", { email: "bob@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(bobDb, "users", "bob"), validUser("bob", "bob@example.com")));
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertFails(getDoc(doc(aliceDb, "users", "bob")));
  });

  it("5. Rejects identity spoofing on child profile creation", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertFails(
      setDoc(doc(aliceDb, "users", "alice", "children", "c1"), {
        ownerId: "bob",
        apelido: "Girassol",
        faixa: "4 a 5 anos",
        avatar: "🌻",
        cor: "bg-milho/40",
        limiteMinutos: 30,
        minutosHoje: 10,
        narracaoAtiva: true,
        radioAtiva: false,
        etapasHorta: 2,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("6. Rejects orphaned subcollection writes under missing school parent", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertFails(
      setDoc(doc(aliceDb, "schools", "missing-school", "classes", "c1"), {
        schoolId: "missing-school",
        ownerId: "alice",
        nome: "Infantil 3",
        faixa: "3 anos",
        professora: "Prof. Ana",
        criancas: 15,
        pilar: "plantar",
        progresso: 10,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("7. Rejects client-forged timestamps on create", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertFails(
      setDoc(doc(aliceDb, "users", "alice", "activities", "a1"), {
        ownerId: "alice",
        dia: "Seg",
        titulo: "Semear",
        pilar: "plantar",
        tempo: "10 min",
        juntos: true,
        feito: false,
        passoAtual: 1,
        createdAt: Timestamp.fromMillis(1000),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("8. Rejects mutating immutable createdAt on update", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertFails(
      updateDoc(doc(aliceDb, "users", "alice"), {
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("9. Enforces terminal state locking on store orders", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertSucceeds(
      setDoc(doc(aliceDb, "users", "alice", "orders", "ord1"), {
        ownerId: "alice",
        subtotal: 100,
        frete: 19.9,
        total: 119.9,
        metodoPagamento: "pix",
        itensCount: 1,
        status: "pendente",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
    await assertSucceeds(
      updateDoc(doc(aliceDb, "users", "alice", "orders", "ord1"), {
        status: "cancelado",
        updatedAt: serverTimestamp(),
      }),
    );
    await assertFails(
      updateDoc(doc(aliceDb, "users", "alice", "orders", "ord1"), {
        status: "pendente",
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("10. Rejects oversized string value poisoning", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertFails(
      setDoc(doc(aliceDb, "users", "alice", "children", "c1"), {
        ownerId: "alice",
        apelido: "A".repeat(200),
        faixa: "4 anos",
        avatar: "🌻",
        cor: "bg-milho/40",
        limiteMinutos: 30,
        minutosHoje: 0,
        narracaoAtiva: true,
        radioAtiva: false,
        etapasHorta: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("11. Rejects path ID poisoning", async () => {
    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertSucceeds(setDoc(doc(aliceDb, "users", "alice"), validUser("alice", "alice@example.com")));
    await assertFails(
      setDoc(doc(aliceDb, "users", "alice", "cart", "bad$id!!"), {
        ownerId: "alice",
        productId: "bad$id!!",
        nome: "Kit",
        tipo: "Kit físico",
        preco: 50,
        emoji: "🪴",
        quantidade: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  it("12. Blocks audit log deletion and non-admin waitlist scraping", async () => {
    const adminDb = testEnv.authenticatedContext("adm", { email: "optimusdrp@gmail.com", email_verified: true }).firestore();
    await assertSucceeds(
      setDoc(doc(adminDb, "audit_logs", "log1"), {
        quem: "Vivi",
        acao: "Publicou",
        item: "MAT-118",
        actorId: "adm",
        createdAt: serverTimestamp(),
      }),
    );
    await assertFails(deleteDoc(doc(adminDb, "audit_logs", "log1")));

    const aliceDb = testEnv.authenticatedContext("alice", { email: "alice@example.com", email_verified: true }).firestore();
    await assertFails(getDocs(collection(aliceDb, "lista_espera")));
  });
});
