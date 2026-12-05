/**
 * Política de segurança de conteúdo (CSP) de todas as páginas, num lugar só.
 *
 * - A página não carrega nada de outros domínios (fontes e imagens são servidas pelo próprio site).
 * - frame-ancestors 'none' impede que outro site "embrulhe" a Vivilândia num quadro (iframe),
 *   proteção contra golpes de clique escondido (clickjacking).
 * - form-action 'self' garante que o formulário só envia para o nosso servidor.
 * - Em desenvolvimento o Next precisa de 'unsafe-eval' para o recarregamento rápido.
 *
 * Única exceção ao frame-ancestors: a prévia do Google AI Studio, que mostra o app dentro de um quadro
 * do site dela. Só vale com PREVIA_AI_STUDIO=sim, e só em desenvolvimento (npm run dev:aistudio):
 * num build de produção ou num deploy de produção da Vercel a variável é ignorada e nada pode embrulhar o site.
 */
type Env = Record<string, string | undefined>;

/** Sites que podem mostrar a prévia de desenvolvimento num quadro (o AI Studio e os domínios das prévias dele). */
export const ORIGENS_PREVIA_AI_STUDIO = ["https://aistudio.google.com", "https://*.googleusercontent.com", "https://*.run.app"];

/** true só em desenvolvimento, fora da produção da Vercel, com PREVIA_AI_STUDIO=sim. */
export function previaAiStudioLiberada(env: Env): boolean {
  if (env.NODE_ENV === "production") return false;
  if (env.VERCEL_ENV === "production") return false;
  return env.PREVIA_AI_STUDIO?.trim().toLowerCase() === "sim";
}

export function montarCsp(env: Env = process.env): string {
  const isDev = env.NODE_ENV !== "production";
  const quadro = previaAiStudioLiberada(env) ? `'self' ${ORIGENS_PREVIA_AI_STUDIO.join(" ")}` : "'none'";
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://apis.google.com https://*.firebaseapp.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://*.googleusercontent.com",
    "font-src 'self'",
    "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com wss://*.firebaseio.com",
    "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
    `frame-ancestors ${quadro}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join("; ");
}
