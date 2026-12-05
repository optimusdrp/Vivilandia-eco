"use client";

/**
 * Moldura da Loja de materiais (conectada ao Firebase Auth e contador vivo do carrinho no Firestore).
 */
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { MarcaBroto } from "@/components/public/Ilustracoes";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { subscribeCart } from "@/lib/firebase/services";

export function ShellLoja({ itensCarrinho, children }: { itensCarrinho?: number; children: ReactNode }) {
  const { user, authReady, authBusy, signInWithGoogle, signOutUser } = useFirebase();
  const [liveCount, setLiveCount] = useState<number | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setLiveCount(null);
      return;
    }
    return subscribeCart(uid, (items) => {
      setLiveCount(items.reduce((sum, i) => sum + i.quantidade, 0));
    });
  }, [authReady, uid]);

  const badgeCount = liveCount !== null ? liveCount : itensCarrinho ?? 0;

  return (
    <div className="min-h-dvh bg-creme">
      <header className="sticky top-0 z-20 border-b border-areia bg-creme/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-8">
          <Link href="/prototipo/loja" className="flex items-center gap-2">
            <MarcaBroto className="size-9" />
            <span className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura">
              Vivilândia <span className="text-terra">Loja</span>
            </span>
          </Link>
          <Link
            href="/prototipo"
            className="hidden text-sm font-bold text-tinta-suave hover:text-folha md:inline-flex"
          >
            ← Ecossistema
          </Link>
          <div className="ml-auto flex items-center gap-2">
            {authReady && (
              user ? (
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  disabled={authBusy}
                  className="hidden min-h-11 items-center rounded-full border border-folha/30 bg-white px-4 text-xs font-bold text-folha-escura hover:bg-areia sm:inline-flex"
                >
                  Sair
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  disabled={authBusy}
                  className="hidden min-h-11 items-center rounded-full border-2 border-folha px-4 text-xs font-bold text-folha-escura hover:bg-folha/10 sm:inline-flex"
                >
                  Entrar com Google
                </button>
              )
            )}
            <Link href="/prototipo/loja/carrinho" className="relative inline-flex min-h-11 items-center gap-2 rounded-full bg-terra px-4 font-bold text-white">
              🛒 <span className="hidden sm:inline">Carrinho</span>
              <span className="grid size-6 place-items-center rounded-full bg-white text-xs text-terra">{badgeCount}</span>
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">{children}</main>
      <footer className="border-t border-areia py-6 text-center text-sm text-tinta-suave">
        Compra segura · Pix ou cartão · troca em 7 dias para produtos físicos · nota fiscal em todas as compras
      </footer>
    </div>
  );
}
