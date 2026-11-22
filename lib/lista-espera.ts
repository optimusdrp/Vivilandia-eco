/**
 * Regras da lista de espera que valem no navegador e no servidor.
 *
 * Coleta mínima: só o nome de quem responde, o e-mail, o perfil (família, escola
 * ou professor) e a origem do link. NENHUM dado de criança é pedido ou aceito.
 * O servidor sempre valida de novo: o navegador nunca decide nada sozinho.
 */

export const PERFIS = {
  familia: "Família (mãe, pai ou responsável)",
  escola: "Escola (direção ou coordenação)",
  professor: "Professora ou professor",
} as const;

export type Perfil = keyof typeof PERFIS;

/** Dados já limpos e conferidos, prontos para gravar. */
export type Inscricao = {
  nome: string;
  email: string;
  perfil: Perfil;
  origem: string | null;
};

export type ResultadoValidacao =
  | { ok: true; dados: Inscricao }
  | { ok: false; erros: Partial<Record<"nome" | "email" | "perfil" | "consentimento", string>> };

const LIMITE_NOME = 80;
const LIMITE_EMAIL = 254;

// E-mail: conferência simples (algo@dominio.ext), sem espaços. A confirmação real
// de que o e-mail existe fica para o envio de mensagens (item AU02 do backlog).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Lê um campo de texto de forma segura (aceita só string). */
function texto(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/**
 * Origem do link (ex.: ?origem=stories-semana1). Guardamos só letras, números,
 * hífen e sublinhado, até 40 caracteres, para não gravar nada estranho.
 */
export function limparOrigem(v: unknown): string | null {
  const bruto = texto(v).toLowerCase();
  if (!bruto) return null;
  const limpo = bruto.replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return limpo || null;
}

/** Aceita o "sim" do checkbox vindo de formulário (on/true) ou de JSON (true). */
function marcado(v: unknown): boolean {
  return v === true || v === "on" || v === "true" || v === "1";
}

export function validarInscricao(entrada: Record<string, unknown>): ResultadoValidacao {
  const erros: Partial<Record<"nome" | "email" | "perfil" | "consentimento", string>> = {};

  // Junta espaços repetidos no nome ("Ana   Souza" -> "Ana Souza").
  const nome = texto(entrada.nome).replace(/\s+/g, " ");
  if (nome.length < 2) erros.nome = "Conte para a gente como podemos te chamar.";
  else if (nome.length > LIMITE_NOME) erros.nome = `Use no máximo ${LIMITE_NOME} caracteres.`;

  const email = texto(entrada.email).toLowerCase();
  if (!email || email.length > LIMITE_EMAIL || !EMAIL_RE.test(email)) {
    erros.email = "Confira o e-mail: ele parece incompleto.";
  }

  const perfilBruto = texto(entrada.perfil);
  const perfil = (Object.keys(PERFIS) as Perfil[]).find((p) => p === perfilBruto);
  if (!perfil) erros.perfil = "Escolha se você é família, escola ou professor(a).";

  if (!marcado(entrada.consentimento)) {
    erros.consentimento = "Precisamos da sua autorização para guardar o contato.";
  }

  if (Object.keys(erros).length > 0 || !perfil) return { ok: false, erros };
  return { ok: true, dados: { nome, email, perfil, origem: limparOrigem(entrada.origem) } };
}
