/**
 * Área de protótipos de layout (/prototipo).
 *
 * São telas só de visual, com dados fictícios, para apresentar e aprovar o layout de cada
 * aplicação antes de construir de verdade. Não têm login, não gravam nada e não chamam o servidor.
 *
 * Regra de exposição:
 *  - no computador e em Preview da Vercel: liberado;
 *  - no deploy de produção da Vercel: só com AMBIENTE_DE_TESTES=sim (site de testes, protegido por login);
 *  - no site público de verdade (produção sem AMBIENTE_DE_TESTES): responde 404.
 * Assim um protótipo de backoffice ou de pagamento nunca aparece para o público.
 */
import { emAmbienteDeTestes } from "@/lib/ambiente";

type Env = Record<string, string | undefined>;

export function prototiposLiberados(env: Env = process.env): boolean {
  if (env.VERCEL_ENV !== "production") return true;
  return emAmbienteDeTestes(env);
}
