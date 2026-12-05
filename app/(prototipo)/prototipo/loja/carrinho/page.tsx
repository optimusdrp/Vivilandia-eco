"use client";

/**
 * Loja · tela 3: carrinho e pedidos sincronizados com Firestore (/users/{uid}/cart e /orders).
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { ShellLoja } from "@/components/prototipo/ShellLoja";
import { Campo, Cartao, Selo } from "@/components/prototipo/ui";
import { FRETE_EXEMPLO, PRODUTOS, brl } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  checkoutStoreOrder,
  subscribeCart,
  subscribeOrders,
  updateCartQuantity,
  type CartItemDoc,
  type PaymentMethod,
  type StoreOrderDoc,
} from "@/lib/firebase/services";

export default function CarrinhoLoja() {
  const { user, authReady } = useFirebase();
  const [cart, setCart] = useState<CartItemDoc[] | null>(null);
  const [orders, setOrders] = useState<StoreOrderDoc[]>([]);
  const [metodo, setMetodo] = useState<PaymentMethod>("pix");
  const [finalizando, setFinalizando] = useState(false);
  const [pedidoOk, setPedidoOk] = useState("");

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setCart(null);
      setOrders([]);
      return;
    }
    const unsubCart = subscribeCart(uid, setCart);
    const unsubOrders = subscribeOrders(uid, setOrders);
    return () => {
      unsubCart();
      unsubOrders();
    };
  }, [authReady, uid]);

  const itens =
    cart !== null
      ? cart
      : [PRODUTOS[0]!, PRODUTOS[1]!].map((p) => ({
          id: p.id,
          ownerId: "demo",
          productId: p.id,
          nome: p.nome,
          tipo: p.tipo,
          preco: p.preco,
          emoji: p.emoji,
          quantidade: 1,
        }));

  const subtotal = itens.reduce((s, i) => s + i.preco * i.quantidade, 0);
  const frete = itens.length > 0 ? FRETE_EXEMPLO : 0;
  const total = subtotal + frete;

  async function finalizarPedido() {
    if (!uid || !cart || cart.length === 0) return;
    setFinalizando(true);
    setPedidoOk("");
    try {
      const id = await checkoutStoreOrder(uid, cart, frete, metodo);
      setPedidoOk(`Pedido ${id} registrado com sucesso no Firestore!`);
    } finally {
      setFinalizando(false);
    }
  }

  return (
    <ShellLoja itensCarrinho={itens.reduce((s, i) => s + i.quantidade, 0)}>
      <BannerLoginApp mensagem="Entre com Google para gerenciar seu carrinho e registrar pedidos no Firestore." />
      <h1 className="mb-6 text-4xl font-semibold">Seu carrinho</h1>

      {pedidoOk && (
        <div role="status" className="mb-6 rounded-2xl bg-broto/30 p-4 font-bold text-folha-escura">
          ✓ {pedidoOk}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid content-start gap-5">
          <Cartao>
            {itens.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-tinta-suave">Seu carrinho está vazio.</p>
                <Link href="/prototipo/loja" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-terra px-5 font-bold text-white">
                  Explorar materiais
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-areia">
                {itens.map((i) => (
                  <li key={i.id} className="flex flex-wrap items-center gap-4 py-4">
                    <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-areia text-4xl">
                      {i.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{i.nome}</p>
                      <p className="text-sm text-tinta-suave">{i.tipo === "Material digital" ? "Download na hora, em “Meus materiais”" : "Entrega em 3 a 7 dias úteis"}</p>
                    </div>
                    {uid && cart !== null && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void updateCartQuantity(uid, i.id, i.quantidade - 1)}
                          className="grid size-8 place-items-center rounded-full bg-areia font-bold"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center font-bold">{i.quantidade}</span>
                        <button
                          type="button"
                          onClick={() => void updateCartQuantity(uid, i.id, i.quantidade + 1)}
                          className="grid size-8 place-items-center rounded-full bg-areia font-bold"
                        >
                          +
                        </button>
                      </div>
                    )}
                    <span className="font-bold">{brl(i.preco * i.quantidade)}</span>
                  </li>
                ))}
              </ul>
            )}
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
              <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${metodo === "pix" ? "border-folha bg-broto/10" : "border-areia"}`}>
                <input type="radio" name="pagamento" checked={metodo === "pix"} onChange={() => setMetodo("pix")} className="size-5 accent-folha" />
                <span>
                  <span className="block font-bold">⚡ Pix</span>
                  <span className="text-sm text-tinta-suave">aprovação na hora</span>
                </span>
              </label>
              <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${metodo === "cartao" ? "border-folha bg-broto/10" : "border-areia"}`}>
                <input type="radio" name="pagamento" checked={metodo === "cartao"} onChange={() => setMetodo("cartao")} className="size-5 accent-folha" />
                <span>
                  <span className="block font-bold">💳 Cartão de crédito</span>
                  <span className="text-sm text-tinta-suave">em até 3 vezes</span>
                </span>
              </label>
            </div>
          </Cartao>

          {orders.length > 0 && (
            <Cartao>
              <h2 className="text-2xl font-semibold">Pedidos recentes</h2>
              <ul className="mt-4 divide-y divide-areia">
                {orders.map((ord) => (
                  <li key={ord.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                    <span className="font-bold">{ord.id}</span>
                    <span>
                      {ord.itensCount} {ord.itensCount === 1 ? "item" : "itens"} · {ord.metodoPagamento.toUpperCase()}
                    </span>
                    <Selo tom={ord.status === "concluido" ? "verde" : ord.status === "cancelado" ? "terra" : "amarelo"}>{ord.status}</Selo>
                    <span className="font-bold">{brl(ord.total)}</span>
                  </li>
                ))}
              </ul>
            </Cartao>
          )}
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
              <dd>{brl(frete)}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-areia pt-3 text-xl font-bold">
              <dt>Total</dt>
              <dd>{brl(total)}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={!uid || !cart || cart.length === 0 || finalizando}
            onClick={() => void finalizarPedido()}
            className="mt-5 flex min-h-14 w-full items-center justify-center rounded-full bg-terra text-lg font-bold text-white hover:bg-terra-escura disabled:opacity-50"
          >
            {finalizando ? "Registrando pedido…" : metodo === "pix" ? "Finalizar com Pix" : "Finalizar com Cartão"}
          </button>
          <p className="mt-3 text-center text-xs text-tinta-suave">🔒 Pagamento processado pelo provedor; a Vivilândia não guarda dados do cartão.</p>
        </Cartao>
      </div>
    </ShellLoja>
  );
}
