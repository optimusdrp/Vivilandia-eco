"use client";

/** Loja · tela 2: página do produto conectada ao Firestore cart. */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShellLoja } from "@/components/prototipo/ShellLoja";
import { Selo, SeloPilar } from "@/components/prototipo/ui";
import { FRETE_EXEMPLO, PRODUTOS, brl } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { addToCart } from "@/lib/firebase/services";

export default function ProdutoLoja() {
  const router = useRouter();
  const { user, signInWithGoogle } = useFirebase();
  const [quantidade, setQuantidade] = useState(1);
  const [salvando, setSalvando] = useState(false);

  const p = PRODUTOS[0]!;

  async function colocarNoCarrinho() {
    let activeUid = user?.uid;
    if (!activeUid) {
      const signed = await signInWithGoogle("familia");
      if (!signed) return;
      activeUid = signed.uid;
    }
    setSalvando(true);
    try {
      await addToCart(activeUid, {
        productId: p.id,
        nome: p.nome,
        tipo: p.tipo,
        preco: p.preco,
        emoji: p.emoji,
        quantidade,
      });
      router.push("/prototipo/loja/carrinho");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ShellLoja>
      <p className="mb-4 text-sm text-tinta-suave">Loja › Kits físicos › {p.nome}</p>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="grid gap-3">
          <div className="grid aspect-square place-items-center rounded-[var(--radius-bolha)] bg-ceu text-[10rem] leading-none" aria-hidden="true">
            {p.emoji}
          </div>
          <div className="grid grid-cols-4 gap-3" aria-hidden="true">
            {["🪴", "🌱", "📗", "🧤"].map((e, i) => (
              <span key={e} className={`grid aspect-square place-items-center rounded-2xl bg-white text-4xl ring-2 ${i === 0 ? "ring-terra" : "ring-areia"}`}>
                {e}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <SeloPilar pilar={p.pilar} />
            <Selo tom="amarelo">{p.destaque}</Selo>
          </div>
          <h1 className="mt-3 text-4xl font-semibold">{p.nome}</h1>
          <p className="mt-3 font-[family-name:var(--font-titulo)] text-4xl font-semibold text-folha-escura">{brl(p.preco)}</p>
          <p className="text-sm text-tinta-suave">ou no Pix · frete a partir de {brl(FRETE_EXEMPLO)}</p>
          <p className="mt-5 text-lg">Tudo para a primeira horta da família: vaso de janela, terra adubada, 3 envelopes de sementes da estação e o guia ilustrado com 8 semanas de atividades.</p>
          <ul className="mt-5 grid gap-2">
            <li>✓ Sementes escolhidas pela época de plantio da sua região</li>
            <li>✓ Acesso às atividades do kit no app dos pais</li>
            <li>✓ Embalagem sem plástico</li>
          </ul>
          <p className="mt-5 rounded-2xl bg-milho/30 p-4 text-sm">
            ⚠️ <b>Indicado a partir de 3 anos, com um adulto.</b> Contém peças pequenas (sementes): guarde fora do alcance quando não estiver em uso.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex min-h-12 items-center gap-4 rounded-full bg-white px-4 font-bold ring-1 ring-areia">
              <button type="button" onClick={() => setQuantidade((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade">
                −
              </button>
              <span>{quantidade}</span>
              <button type="button" onClick={() => setQuantidade((q) => Math.min(20, q + 1))} aria-label="Aumentar quantidade">
                +
              </button>
            </div>
            <button
              type="button"
              disabled={salvando}
              onClick={() => void colocarNoCarrinho()}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-terra px-6 font-bold text-white hover:bg-terra-escura disabled:opacity-60"
            >
              {salvando ? "Salvando no carrinho…" : "Colocar no carrinho"}
            </button>
          </div>
        </div>
      </div>
    </ShellLoja>
  );
}
