/**
 * Ambiente de testes (fase de testes na Vercel grátis).
 *
 * Com AMBIENTE_DE_TESTES=sim:
 *  - todas as páginas mostram uma faixa avisando que é um ambiente de testes e que não se deve
 *    usar dados reais (components/FaixaAmbienteDeTestes.tsx);
 *  - o site pede aos buscadores para não indexar nada (metadado robots e cabeçalho X-Robots-Tag),
 *    para o endereço de testes não aparecer no Google e ninguém se inscrever nele achando que é o oficial.
 *
 * Não é segredo e não muda nenhuma regra de segurança: o servidor continua exigindo o Supabase
 * num deploy de produção da Vercel (lib/server/lista-espera.ts), com ou sem esta variável.
 * A leitura acontece no servidor, durante o build e a renderização; nada disso vai para o navegador
 * além da própria faixa.
 */
type Env = Record<string, string | undefined>;

/** true quando o deploy está marcado como ambiente de testes. Só o valor exato "sim" liga. */
export function emAmbienteDeTestes(env: Env = process.env): boolean {
  return env.AMBIENTE_DE_TESTES?.trim().toLowerCase() === "sim";
}

/** Valor do cabeçalho X-Robots-Tag no ambiente de testes. */
export const NAO_INDEXAR = "noindex, nofollow, noarchive";
