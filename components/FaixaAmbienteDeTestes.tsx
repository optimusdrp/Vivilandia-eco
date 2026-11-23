/**
 * Faixa fixa no topo de todas as páginas quando AMBIENTE_DE_TESTES=sim.
 * Componente de servidor: funciona sem JavaScript e não tem animação.
 * O texto fala com adultos (equipe e pessoas convidadas para testar).
 */
import { emAmbienteDeTestes } from "@/lib/ambiente";

export function FaixaAmbienteDeTestes() {
  if (!emAmbienteDeTestes()) return null;
  return (
    <div
      role="note"
      aria-label="Ambiente de testes"
      data-testid="faixa-ambiente-de-testes"
      className="bg-milho px-4 py-2 text-center text-sm font-bold text-tinta"
    >
      Ambiente de testes da Vivilândia. Não use dados reais: o que for enviado aqui pode ser apagado.
    </div>
  );
}
