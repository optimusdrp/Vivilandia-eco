"use client";

/**
 * Typed Firestore services for Vivilândia apps.
 * Every outgoing mutation validates and truncates payloads to strictly match
 * firebase-blueprint.json constraints before hitting Firestore.
 */
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { db, handleFirestoreError, OperationType } from "@/lib/firebase/client";
import { CATALOGO, CRIANCAS, EQUIPE, ESCOLA, SEMANA, TURMAS, type Pilar, type Situacao } from "@/lib/prototipo/dados";
import { SITE } from "@/lib/site";
import type { Perfil } from "@/lib/lista-espera";

export type AccountType = "familia" | "escola" | "professor";
export type PaymentMethod = "cartao" | "pix";

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  accountType: AccountType;
  planName: string;
  paymentMethod: PaymentMethod;
  activeChildId?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ChildProfileDoc {
  id: string;
  ownerId: string;
  apelido: string;
  faixa: string;
  avatar: string;
  cor: string;
  limiteMinutos: number;
  minutosHoje: number;
  narracaoAtiva: boolean;
  radioAtiva: boolean;
  etapasHorta: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FamilyActivityDoc {
  id: string;
  ownerId: string;
  dia: string;
  titulo: string;
  pilar: Pilar;
  tempo: string;
  juntos: boolean;
  feito: boolean;
  passoAtual: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CartItemDoc {
  id: string;
  ownerId: string;
  productId: string;
  nome: string;
  tipo: string;
  preco: number;
  emoji: string;
  quantidade: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StoreOrderDoc {
  id: string;
  ownerId: string;
  subtotal: number;
  frete: number;
  total: number;
  metodoPagamento: PaymentMethod;
  itensCount: number;
  status: "pendente" | "concluido" | "cancelado";
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SchoolWorkspaceDoc {
  id: string;
  ownerId: string;
  nome: string;
  plano: string;
  vigencia: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SchoolClassDoc {
  id: string;
  schoolId: string;
  ownerId: string;
  nome: string;
  faixa: string;
  professora: string;
  criancas: number;
  pilar: Pilar;
  progresso: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SchoolStaffDoc {
  id: string;
  schoolId: string;
  ownerId: string;
  nome: string;
  papel: string;
  turmas: number;
  situacao: "Ativa" | "Ativo" | "Convite enviado";
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CatalogItemDoc {
  id: string;
  code: string;
  titulo: string;
  tipo: string;
  pilar: Pilar;
  faixa: string;
  tempo: string;
  situacao: Situacao;
  quando: string;
  avisoSeguranca: string;
  authorId: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AuditLogDoc {
  id: string;
  quem: string;
  acao: string;
  item: string;
  actorId: string;
  createdAt?: Timestamp;
}

const VALID_ID_RE = /^[a-zA-Z0-9_\-]+$/;

function cleanString(value: string, maxLen: number, fallback = ""): string {
  const trimmed = value.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : fallback;
}

function clampInt(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function makeSafeId(prefix: string): string {
  const raw = `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return raw.replace(/[^a-zA-Z0-9_\-]/g, "").slice(0, 64);
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ==================== USER PROFILE & ONBOARDING ==================== */

export async function getUserProfile(uid: string): Promise<UserProfileDoc | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) return null;
    return snap.data() as UserProfileDoc;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserProfile(
  user: User,
  preferredAccountType: AccountType = "familia",
): Promise<UserProfileDoc> {
  const uid = user.uid;
  const path = `users/${uid}`;
  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfileDoc;
    }

    const displayName = cleanString(user.displayName ?? user.email?.split("@")[0] ?? "Família", 80, "Família");
    const email = cleanString(user.email ?? "", 254);

    const profilePayload = {
      uid,
      displayName,
      email,
      accountType: preferredAccountType,
      planName: "Família Anual",
      paymentMethod: "cartao" as PaymentMethod,
      activeChildId: "crianca-girassol",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, profilePayload);

    // Seed initial starter family children (2) & weekly activities (6) once on first signup (8 docs total <= 10).
    const batch = writeBatch(db);
    CRIANCAS.forEach((c, idx) => {
      const childId = idx === 0 ? "crianca-girassol" : "crianca-tomatinho";
      batch.set(doc(db, "users", uid, "children", childId), {
        ownerId: uid,
        apelido: cleanString(c.apelido, 40),
        faixa: cleanString(c.faixa, 30),
        avatar: cleanString(c.avatar, 16, "🌻"),
        cor: cleanString(c.cor, 40, "bg-milho/40"),
        limiteMinutos: clampInt(c.limite, 5, 120),
        minutosHoje: clampInt(c.minutosHoje, 0, 120),
        narracaoAtiva: true,
        radioAtiva: idx === 0,
        etapasHorta: clampInt(c.semana, 0, 5),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    SEMANA.forEach((a, idx) => {
      const actId = `semana-${idx + 1}`;
      batch.set(doc(db, "users", uid, "activities", actId), {
        ownerId: uid,
        dia: cleanString(a.dia, 10),
        titulo: cleanString(a.titulo, 120),
        pilar: a.pilar,
        tempo: cleanString(a.tempo, 30),
        juntos: Boolean(a.juntos),
        feito: Boolean(a.feito),
        passoAtual: a.feito ? 5 : 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();

    return {
      uid,
      displayName,
      email,
      accountType: preferredAccountType,
      planName: "Família Anual",
      paymentMethod: "cartao",
      activeChildId: "crianca-girassol",
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  patch: Partial<Pick<UserProfileDoc, "displayName" | "accountType" | "planName" | "paymentMethod" | "activeChildId">>,
): Promise<void> {
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.displayName !== undefined) payload.displayName = cleanString(patch.displayName, 80, "Responsável");
  if (patch.accountType !== undefined) payload.accountType = patch.accountType;
  if (patch.planName !== undefined) payload.planName = cleanString(patch.planName, 60, "Família Anual");
  if (patch.paymentMethod !== undefined) payload.paymentMethod = patch.paymentMethod;
  if (patch.activeChildId !== undefined) payload.activeChildId = cleanString(patch.activeChildId, 128);

  try {
    await updateDoc(doc(db, "users", uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/* ==================== CHILDREN & FAMILY ACTIVITIES ==================== */

export function subscribeChildren(uid: string, onData: (items: ChildProfileDoc[]) => void): Unsubscribe {
  const path = `users/${uid}/children`;
  const q = query(collection(db, "users", uid, "children"), where("ownerId", "==", uid), limit(20));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ChildProfileDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function addChildProfile(
  uid: string,
  input: { apelido: string; faixa: string; avatar: string; cor: string; limiteMinutos: number },
): Promise<string> {
  const childId = makeSafeId("crianca");
  const path = `users/${uid}/children/${childId}`;
  try {
    await setDoc(doc(db, "users", uid, "children", childId), {
      ownerId: uid,
      apelido: cleanString(input.apelido, 40, "Sementinha"),
      faixa: cleanString(input.faixa, 30, "4 a 5 anos"),
      avatar: cleanString(input.avatar, 16, "🌱"),
      cor: cleanString(input.cor, 40, "bg-broto/40"),
      limiteMinutos: clampInt(input.limiteMinutos, 5, 120),
      minutosHoje: 0,
      narracaoAtiva: true,
      radioAtiva: false,
      etapasHorta: 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return childId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateChildProfile(
  uid: string,
  childId: string,
  patch: Partial<Pick<ChildProfileDoc, "apelido" | "faixa" | "avatar" | "cor" | "limiteMinutos" | "minutosHoje" | "narracaoAtiva" | "radioAtiva" | "etapasHorta">>,
): Promise<void> {
  const path = `users/${uid}/children/${childId}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.apelido !== undefined) payload.apelido = cleanString(patch.apelido, 40, "Criança");
  if (patch.faixa !== undefined) payload.faixa = cleanString(patch.faixa, 30, "3 a 6 anos");
  if (patch.avatar !== undefined) payload.avatar = cleanString(patch.avatar, 16, "🌻");
  if (patch.cor !== undefined) payload.cor = cleanString(patch.cor, 40, "bg-milho/40");
  if (patch.limiteMinutos !== undefined) payload.limiteMinutos = clampInt(patch.limiteMinutos, 5, 120);
  if (patch.minutosHoje !== undefined) payload.minutosHoje = clampInt(patch.minutosHoje, 0, 120);
  if (patch.narracaoAtiva !== undefined) payload.narracaoAtiva = Boolean(patch.narracaoAtiva);
  if (patch.radioAtiva !== undefined) payload.radioAtiva = Boolean(patch.radioAtiva);
  if (patch.etapasHorta !== undefined) payload.etapasHorta = clampInt(patch.etapasHorta, 0, 5);

  try {
    await updateDoc(doc(db, "users", uid, "children", childId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteChildProfile(uid: string, childId: string): Promise<void> {
  const path = `users/${uid}/children/${childId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "children", childId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeActivities(uid: string, onData: (items: FamilyActivityDoc[]) => void): Unsubscribe {
  const path = `users/${uid}/activities`;
  const q = query(collection(db, "users", uid, "activities"), where("ownerId", "==", uid), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<FamilyActivityDoc, "id">) }))
        .sort((a, b) => a.id.localeCompare(b.id));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function updateActivityProgress(
  uid: string,
  activityId: string,
  patch: { feito?: boolean; passoAtual?: number },
): Promise<void> {
  const path = `users/${uid}/activities/${activityId}`;
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.feito !== undefined) payload.feito = Boolean(patch.feito);
  if (patch.passoAtual !== undefined) payload.passoAtual = clampInt(patch.passoAtual, 1, 10);

  try {
    await updateDoc(doc(db, "users", uid, "activities", activityId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/* ==================== STORE CART & ORDERS ==================== */

export function subscribeCart(uid: string, onData: (items: CartItemDoc[]) => void): Unsubscribe {
  const path = `users/${uid}/cart`;
  const q = query(collection(db, "users", uid, "cart"), where("ownerId", "==", uid), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CartItemDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function addToCart(
  uid: string,
  item: { productId: string; nome: string; tipo: string; preco: number; emoji: string; quantidade?: number },
): Promise<void> {
  const safeProductId = VALID_ID_RE.test(item.productId) ? item.productId.slice(0, 80) : makeSafeId("prod");
  const path = `users/${uid}/cart/${safeProductId}`;
  try {
    const ref = doc(db, "users", uid, "cart", safeProductId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const currentQty = Number((snap.data() as CartItemDoc).quantidade ?? 1);
      await updateDoc(ref, {
        quantidade: clampInt(currentQty + (item.quantidade ?? 1), 1, 20),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        productId: safeProductId,
        nome: cleanString(item.nome, 120, "Produto"),
        tipo: cleanString(item.tipo, 40, "Kit físico"),
        preco: Math.max(0.01, Math.min(10000, Number(item.preco))),
        emoji: cleanString(item.emoji, 16, "🪴"),
        quantidade: clampInt(item.quantidade ?? 1, 1, 20),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateCartQuantity(uid: string, productId: string, quantidade: number): Promise<void> {
  const path = `users/${uid}/cart/${productId}`;
  try {
    if (quantidade <= 0) {
      await deleteDoc(doc(db, "users", uid, "cart", productId));
      return;
    }
    await updateDoc(doc(db, "users", uid, "cart", productId), {
      quantidade: clampInt(quantidade, 1, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function checkoutStoreOrder(
  uid: string,
  items: CartItemDoc[],
  frete: number,
  metodoPagamento: PaymentMethod,
): Promise<string> {
  const orderId = makeSafeId("ped");
  const path = `users/${uid}/orders/${orderId}`;
  const subtotal = Number(items.reduce((sum, i) => sum + i.preco * i.quantidade, 0).toFixed(2));
  const itensCount = clampInt(items.reduce((sum, i) => sum + i.quantidade, 0), 1, 50);
  const total = Number((subtotal + frete).toFixed(2));

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, "users", uid, "orders", orderId), {
      ownerId: uid,
      subtotal,
      frete,
      total,
      metodoPagamento,
      itensCount,
      status: "pendente",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    for (const item of items) {
      batch.delete(doc(db, "users", uid, "cart", item.id));
    }
    await batch.commit();
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeOrders(uid: string, onData: (items: StoreOrderDoc[]) => void): Unsubscribe {
  const path = `users/${uid}/orders`;
  const q = query(collection(db, "users", uid, "orders"), where("ownerId", "==", uid), limit(20));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreOrderDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

/* ==================== SCHOOL & TEACHER WORKSPACE ==================== */

export function getSchoolIdForUser(uid: string): string {
  return `escola-${uid}`.slice(0, 128);
}

export async function ensureSchoolWorkspace(uid: string): Promise<SchoolWorkspaceDoc> {
  const schoolId = getSchoolIdForUser(uid);
  const path = `schools/${schoolId}`;
  try {
    const ref = doc(db, "schools", schoolId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return { id: snap.id, ...(snap.data() as Omit<SchoolWorkspaceDoc, "id">) };
    }

    await setDoc(ref, {
      ownerId: uid,
      nome: cleanString(ESCOLA.nome, 120),
      plano: cleanString(ESCOLA.plano, 80),
      vigencia: cleanString(ESCOLA.vigencia, 60),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const batch = writeBatch(db);
    TURMAS.forEach((t, idx) => {
      batch.set(doc(db, "schools", schoolId, "classes", `turma-${idx + 1}`), {
        schoolId,
        ownerId: uid,
        nome: cleanString(t.nome, 80),
        faixa: cleanString(t.faixa, 30),
        professora: cleanString(t.professora, 80),
        criancas: clampInt(t.criancas, 1, 60),
        pilar: t.pilar,
        progresso: clampInt(t.progresso, 0, 100),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    EQUIPE.forEach((m, idx) => {
      const situacao = m.situacao === "Convite enviado" ? "Convite enviado" : m.situacao === "Ativo" ? "Ativo" : "Ativa";
      batch.set(doc(db, "schools", schoolId, "staff", `equipe-${idx + 1}`), {
        schoolId,
        ownerId: uid,
        nome: cleanString(m.nome, 80),
        papel: cleanString(m.papel, 40),
        turmas: clampInt(m.turmas, 0, 20),
        situacao,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();

    return {
      id: schoolId,
      ownerId: uid,
      nome: ESCOLA.nome,
      plano: ESCOLA.plano,
      vigencia: ESCOLA.vigencia,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeSchoolClasses(uid: string, onData: (items: SchoolClassDoc[]) => void): Unsubscribe {
  const schoolId = getSchoolIdForUser(uid);
  const path = `schools/${schoolId}/classes`;
  const q = query(collection(db, "schools", schoolId, "classes"), where("ownerId", "==", uid), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolClassDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function addSchoolClass(
  uid: string,
  input: { nome: string; faixa: string; professora: string; criancas: number; pilar: Pilar },
): Promise<string> {
  const schoolId = getSchoolIdForUser(uid);
  const classId = makeSafeId("turma");
  const path = `schools/${schoolId}/classes/${classId}`;
  try {
    await setDoc(doc(db, "schools", schoolId, "classes", classId), {
      schoolId,
      ownerId: uid,
      nome: cleanString(input.nome, 80, "Nova Turma"),
      faixa: cleanString(input.faixa, 30, "4 anos"),
      professora: cleanString(input.professora, 80, "Prof.ª"),
      criancas: clampInt(input.criancas, 1, 60),
      pilar: input.pilar,
      progresso: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return classId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateClassProgress(uid: string, classId: string, progresso: number): Promise<void> {
  const schoolId = getSchoolIdForUser(uid);
  const path = `schools/${schoolId}/classes/${classId}`;
  try {
    await updateDoc(doc(db, "schools", schoolId, "classes", classId), {
      progresso: clampInt(progresso, 0, 100),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeSchoolStaff(uid: string, onData: (items: SchoolStaffDoc[]) => void): Unsubscribe {
  const schoolId = getSchoolIdForUser(uid);
  const path = `schools/${schoolId}/staff`;
  const q = query(collection(db, "schools", schoolId, "staff"), where("ownerId", "==", uid), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolStaffDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function inviteSchoolStaff(uid: string, emailOrName: string, papel = "Professor(a)"): Promise<string> {
  const schoolId = getSchoolIdForUser(uid);
  const memberId = makeSafeId("convite");
  const path = `schools/${schoolId}/staff/${memberId}`;
  try {
    await setDoc(doc(db, "schools", schoolId, "staff", memberId), {
      schoolId,
      ownerId: uid,
      nome: cleanString(emailOrName, 80, "professor@escola.com"),
      papel: cleanString(papel, 40, "Professor(a)"),
      turmas: 1,
      situacao: "Convite enviado",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return memberId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/* ==================== BACKOFFICE CATALOG & AUDIT LOGS ==================== */

export function subscribeCatalog(isAdmin: boolean, onData: (items: CatalogItemDoc[]) => void): Unsubscribe {
  const path = "catalog";
  const q = isAdmin
    ? query(collection(db, "catalog"), limit(50))
    : query(collection(db, "catalog"), where("situacao", "==", "Publicado"), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CatalogItemDoc, "id">) })));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export async function seedInitialCatalogForAdmin(adminUid: string, adminName: string): Promise<void> {
  const path = "catalog";
  try {
    const existingSnap = await getDocs(query(collection(db, "catalog"), limit(1)));
    if (!existingSnap.empty) return;

    const batch = writeBatch(db);
    CATALOGO.forEach((c) => {
      batch.set(doc(db, "catalog", c.id), {
        code: c.id,
        titulo: cleanString(c.titulo, 120),
        tipo: cleanString(c.tipo, 40),
        pilar: c.pilar,
        faixa: "3 a 6 anos",
        tempo: "20 min",
        situacao: c.situacao,
        quando: cleanString(c.quando, 80),
        avisoSeguranca: "Sempre acompanhar crianças pequenas durante o preparo.",
        authorId: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    const logId = makeSafeId("log");
    batch.set(doc(db, "audit_logs", logId), {
      quem: cleanString(adminName, 60, "Administradora"),
      acao: "Inicializou o catálogo editorial no Firestore",
      item: "CATALOGO",
      actorId: adminUid,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCatalogItem(
  adminUid: string,
  adminName: string,
  input: {
    id?: string;
    code: string;
    titulo: string;
    tipo: string;
    pilar: Pilar;
    faixa: string;
    tempo: string;
    situacao: Situacao;
    quando: string;
    avisoSeguranca: string;
  },
): Promise<string> {
  const normalizedCode = input.code
    .toUpperCase()
    .replace(/[^A-Z0-9\-]/g, "")
    .slice(0, 20) || `MAT-${Math.floor(100 + Math.random() * 899)}`;
  const docId = input.id && VALID_ID_RE.test(input.id) ? input.id : normalizedCode;
  const path = `catalog/${docId}`;

  try {
    const ref = doc(db, "catalog", docId);
    const snap = await getDoc(ref);
    const common = {
      code: normalizedCode,
      titulo: cleanString(input.titulo, 120, "Novo conteúdo"),
      tipo: cleanString(input.tipo, 40, "Receita"),
      pilar: input.pilar,
      faixa: cleanString(input.faixa, 40, "3 a 6 anos"),
      tempo: cleanString(input.tempo, 30, "20 min"),
      situacao: input.situacao,
      quando: cleanString(input.quando, 80, "atualizado agora"),
      avisoSeguranca: cleanString(input.avisoSeguranca, 300),
      authorId: adminUid,
      updatedAt: serverTimestamp(),
    };

    const batch = writeBatch(db);
    if (snap.exists()) {
      batch.update(ref, common);
    } else {
      batch.set(ref, { ...common, createdAt: serverTimestamp() });
    }

    const logId = makeSafeId("log");
    batch.set(doc(db, "audit_logs", logId), {
      quem: cleanString(adminName, 60, "Administradora"),
      acao: snap.exists() ? `Atualizou para ${input.situacao}` : `Criou item (${input.situacao})`,
      item: normalizedCode,
      actorId: adminUid,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeAuditLogs(onData: (items: AuditLogDoc[]) => void): Unsubscribe {
  const path = "audit_logs";
  const q = query(collection(db, "audit_logs"), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLogDoc, "id">) }));
      items.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0));
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

/* ==================== PUBLIC WAITLIST (FIRESTORE) ==================== */

export async function saveWaitlistToFirestore(input: {
  nome: string;
  email: string;
  perfil: Perfil;
  origem: string | null;
}): Promise<"nova" | "existente"> {
  const emailLower = input.email.trim().toLowerCase().slice(0, 254);
  const entryId = await sha256Hex(emailLower);
  const path = `lista_espera/${entryId}`;
  try {
    await setDoc(doc(db, "lista_espera", entryId), {
      nome: cleanString(input.nome, 80, "Visitante"),
      email: emailLower,
      perfil: input.perfil,
      origem: cleanString(input.origem ?? "", 60),
      consentimentoVersao: SITE.privacidadeVersao,
      createdAt: serverTimestamp(),
    });
    return "nova";
  } catch (error) {
    // Since update is denied on lista_espera, trying to write an existing hashed email returns permission-denied.
    // Treat duplicate email gracefully without exposing existence.
    const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
    if (msg.includes("permission-denied") || msg.includes("insufficient permissions") || msg.includes("already-exists")) {
      return "existente";
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
