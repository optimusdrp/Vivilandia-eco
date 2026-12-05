/**
 * Conexão do servidor com o Firebase (Firestore), em um lugar só.
 *
 * - Usa o Admin SDK com a conta de serviço do projeto (FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL e
 *   FIREBASE_PRIVATE_KEY). O Admin SDK ignora as regras do Firestore; por isso as regras
 *   (firestore.rules) negam tudo e o navegador nunca acessa o banco direto.
 * - No computador, com o emulador do Firestore (FIRESTORE_EMULATOR_HOST + FIREBASE_PROJECT_ID
 *   começando com "demo-"), não precisa de conta de serviço nenhuma e nada sai da máquina.
 * - Nenhuma destas variáveis tem o prefixo NEXT_PUBLIC_: a chave privada só existe no servidor.
 * - Este arquivo nunca é importado por componentes ("server-only").
 */
import "server-only";
import { cert, getApp, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

type Env = Record<string, string | undefined>;

export type ConfigFirebase =
  | { modo: "conta-de-servico"; projectId: string; clientEmail: string; privateKey: string }
  | { modo: "emulador"; projectId: string; host: string };

/**
 * Lê a configuração do Firebase das variáveis de ambiente.
 * Devolve null quando não há configuração completa (o chamador decide se usa a memória ou recusa).
 */
export function configFirebase(env: Env): ConfigFirebase | null {
  const projectId = env.FIREBASE_PROJECT_ID?.trim();
  if (!projectId) return null;

  const host = env.FIRESTORE_EMULATOR_HOST?.trim();
  if (host) {
    // Projetos "demo-" nunca tocam a nuvem: garante que o emulador não grave num projeto de verdade por engano.
    if (!projectId.startsWith("demo-")) return null;
    return { modo: "emulador", projectId, host };
  }

  const clientEmail = env.FIREBASE_CLIENT_EMAIL?.trim();
  // Na Vercel a chave costuma ser colada com "\n" escritos como texto: volta a ser quebra de linha.
  const privateKey = env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  if (!clientEmail || !privateKey) return null;
  if (!privateKey.startsWith("-----BEGIN PRIVATE KEY-----")) return null;
  return { modo: "conta-de-servico", projectId, clientEmail, privateKey };
}

const NOME_DO_APP = "vivilandia-servidor";
let firestore: Firestore | null = null;

/** Firestore do servidor (um por processo, reaproveitado entre pedidos). */
export function firestoreDoServidor(config: ConfigFirebase): Firestore {
  if (firestore) return firestore;
  let app: App;
  if (getApps().some((a) => a.name === NOME_DO_APP)) {
    app = getApp(NOME_DO_APP);
  } else if (config.modo === "emulador") {
    // O Admin SDK encontra o emulador pela variável FIRESTORE_EMULATOR_HOST.
    process.env.FIRESTORE_EMULATOR_HOST ??= config.host;
    app = initializeApp({ projectId: config.projectId }, NOME_DO_APP);
  } else {
    app = initializeApp(
      { credential: cert({ projectId: config.projectId, clientEmail: config.clientEmail, privateKey: config.privateKey }), projectId: config.projectId },
      NOME_DO_APP,
    );
  }
  firestore = getFirestore(app);
  // Fica no gRPC (padrão), de propósito: no modo REST (preferRest) o "documento já existe" chega como
  // ABORTED em vez de ALREADY_EXISTS, e o e-mail repetido viraria erro em vez de "já está na lista".
  firestore.settings({ ignoreUndefinedProperties: true });
  return firestore;
}
