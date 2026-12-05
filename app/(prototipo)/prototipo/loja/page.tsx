"use client";

/** Loja · tela 1: vitrine conectada ao carrinho persistente no Firestore. */
import { useState } from "react";
import Link from "next/link";
import { ShellLoja } from "@/components/prototipo/ShellLoja";
import { Selo, SeloPilar } from "@/components/prototipo/ui";
import { PRODUTOS, brl } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { addToCart } from "@/lib/firebase/services";

const FILTROS = ["Todos", "Kit físico", "Livro físico", "Material digital"];

export default function VitrineLoja() {
  const { user, signInWithGoogle } = useFirebase();
  const [filtro, setFiltro] = useState("Todos");
  const [adicionandoId, setAdicionandoId] = useState<string | null>(null);
  const [aviso, setAviso] = useState("");

  const filtrados = PRODUTOS.filter((p) => filtro === "Todos" || p.tipo === filtro);

  async function adicionar(p: (typeof PRODUTOS)[number]) {
    let activeUid = user?.uid;
    if (!activeUid) {
      const signed = await signInWithGoogle("familia");
      if (!signed) return;
      activeUid = signed.uid;
    }
    setAdicionandoId(p.id);
    setAviso("");
    try {
      await addToCart(activeUid, {
        productId: p.id,
        nome: p.nome,
        tipo: p.tipo,
        preco: p.preco,
        emoji: p.emoji,
        quantidade: 1,
      });
      setAviso(`"${p.nome}" adicionado ao carrinho.`);
    } finally {
      setAdicionandoId(null);
    }
  }

  return (
    <ShellLoja>
      <BannerLoginApp mensagem="Entre com Google para manter seu carrinho e pedidos salvos no Firestore." />
      {aviso && (
        <div role="status" className="mb-4 flex items-center justify-between rounded-2xl bg-broto/25 px-4 py-3 text-sm font-bold text-folha-escura">
          <span>✓ {aviso}</span>
          <Link href="/prototipo/loja/carrinho" className="underline">
            Ver carrinho →
          </Link>
        </div>
      )}

      <section className="grid items-center gap-6 overflow-hidden rounded-[var(--radius-bolha)] bg-ceu p-6 sm:p-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Selo tom="terra">Para o fim de ano</Selo>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Uma horta na janela para plantar juntos</h1>
          <p className="mt-3 text-lg text-tinta-suave">Kit com vaso, terra, sementes da estação e o guia ilustrado da Vivi.</p>
          <Link href="/prototipo/loja/produto" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-bold text-white">
            Conhecer o kit
          </Link>
        </div>
        <div className="grid aspect-square place-items-center rounded-[2rem] bg-white/60 text-[9rem] leading-none" aria-hidden="true">
          🪴
        </div>
      </section>

      <div className="mt-10 mb-5 flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-3xl font-semibold">Materiais</h2>
        {FILTROS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFiltro(f)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${filtro === f ? "bg-folha text-white" : "bg-white ring-1 ring-areia"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((p) => (
          <li key={p.id} className="flex h-full flex-col overflow-hidden rounded-[var(--radius-bolha)] bg-white shadow-sm ring-1 ring-black/5">
            <Link href="/prototipo/loja/produto" className="relative grid aspect-[4/3] place-items-center bg-areia/60 text-7xl" aria-hidden="true">
              {p.emoji}
            </Link>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="flex flex-wrap gap-2">
                <SeloPilar pilar={p.pilar} />
                {p.destaque && <Selo tom="amarelo">{p.destaque}</Selo>}
              </span>
              <Link href="/prototipo/loja/produto" className="font-bold hover:text-terra">
                {p.nome}
              </Link>
              <span className="text-sm text-tinta-suave">{p.tipo}</span>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{brl(p.preco)}</span>
                <button
                  type="button"
                  disabled={adicionandoId === p.id}
                  onClick={() => void adicionar(p)}
                  className="inline-flex min-h-10 items-center rounded-full bg-terra px-4 text-xs font-bold text-white hover:bg-terra-escura disabled:opacity-60"
                >
                  {adicionandoId === p.id ? "Adicionando…" : "+ Carrinho"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </ShellLoja>
  );
}
