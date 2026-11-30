/**
 * Loja · tela 3: carrinho e pagamento (Pix ou cartão).
 * Só layout: o pedido de verdade será confirmado pelo provedor de pagamento no servidor.
 */
import { ShellLoja } from "@/components/prototipo/ShellLoja";
import { Campo, Cartao } from "@/components/prototipo/ui";
import { FRETE_EXEMPLO, PRODUTOS, brl } from "@/lib/prototipo/dados";

export default function CarrinhoLoja() {
  const itens = [PRODUTOS[0]!, PRODUTOS[1]!];
  const subtotal = itens.reduce((s, i) => s + i.preco, 0);
  const total = subtotal + FRETE_EXEMPLO;
  return (
    <ShellLoja itensCarrinho={2}>
      <h1 className="mb-6 text-4xl font-semibold">Seu carrinho</h1>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid content-start gap-5">
          <Cartao>
            <ul className="divide-y divide-areia">
              {itens.map((i) => (
                <li key={i.id} className="flex items-center gap-4 py-4">
                  <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-areia text-4xl">
                    {i.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{i.nome}</p>
                    <p className="text-sm text-tinta-suave">{i.tipo === "Material digital" ? "Download na hora, em “Meus materiais”" : "Entrega em 3 a 7 dias úteis"}</p>
                  </div>
                  <span className="font-bold">{brl(i.preco)}</span>
                </li>
              ))}
            </ul>
          </Cartao>
          <Cartao>
            <h2 className="text-2xl font-semibold">Entrega</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_2fr]">
              <Campo id="cep" rotulo="CEP" valor="90000-000" />
              <Campo id="endereco" rotulo="Endereço" valor="Rua das Hortas, 123" />
            </div>
          </Cartao>
          <Cartao>
            <h2 className="text-2xl font-semibold">Pagamento</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-2xl border-2 border-folha bg-broto/10 p-4">
                <input type="radio" name="pagamento" defaultChecked className="size-5 accent-folha" />
                <span>
                  <span className="block font-bold">⚡ Pix</span>
                  <span className="text-sm text-tinta-suave">aprovação na hora</span>
                </span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl border-2 border-areia p-4">
                <input type="radio" name="pagamento" className="size-5 accent-folha" />
                <span>
                  <span className="block font-bold">💳 Cartão de crédito</span>
                  <span className="text-sm text-tinta-suave">em até 3 vezes</span>
                </span>
              </label>
            </div>
          </Cartao>
        </div>
        <Cartao className="h-fit lg:sticky lg:top-24">
          <h2 className="text-2xl font-semibold">Resumo</h2>
          <dl className="mt-4 grid gap-2">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{brl(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Frete</dt>
              <dd>{brl(FRETE_EXEMPLO)}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-areia pt-3 text-xl font-bold">
              <dt>Total</dt>
              <dd>{brl(total)}</dd>
            </div>
          </dl>
          <span className="mt-5 flex min-h-14 items-center justify-center rounded-full bg-terra text-lg font-bold text-white">Pagar com Pix</span>
          <p className="mt-3 text-center text-xs text-tinta-suave">🔒 Pagamento processado pelo provedor; a Vivilândia não guarda dados do cartão.</p>
        </Cartao>
      </div>
    </ShellLoja>
  );
}
