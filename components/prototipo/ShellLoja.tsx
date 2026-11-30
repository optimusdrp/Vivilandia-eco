/**
 * Moldura da Loja de materiais (aplicação própria do ecossistema).
 * Fala com adultos (pais e escolas). Não é acessível a partir do espaço da criança.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { MarcaBroto } from "@/components/public/Ilustracoes";

export function ShellLoja({ itensCarrinho = 1, children }: { itensCarrinho?: number; children: ReactNode }) {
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
          <span className="ml-auto hidden min-h-11 flex-1 items-center rounded-full bg-white px-4 text-sm text-tinta-suave ring-1 ring-areia md:flex md:max-w-sm">
            🔎 Buscar kits, livros e materiais
          </span>
          <Link href="/prototipo/loja/carrinho" className="relative ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-terra px-4 font-bold text-white md:ml-0">
            🛒 <span className="hidden sm:inline">Carrinho</span>
            <span className="grid size-6 place-items-center rounded-full bg-white text-xs text-terra">{itensCarrinho}</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">{children}</main>
      <footer className="border-t border-areia py-6 text-center text-sm text-tinta-suave">
        Compra segura · Pix ou cartão · troca em 7 dias para produtos físicos · nota fiscal em todas as compras
      </footer>
    </div>
  );
}
