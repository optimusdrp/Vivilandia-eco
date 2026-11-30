/**
 * Moldura dos apps de adultos (pais, escola, professor, backoffice).
 * - Computador: menu lateral fixo à esquerda.
 * - Celular (até 768 px): barra no topo + menu de ícones fixo embaixo (alvos de 56 px).
 * O item ativo vem por propriedade (os protótipos não têm estado).
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { MarcaBroto } from "@/components/public/Ilustracoes";

export interface ItemMenu {
  rotulo: string;
  href: string;
  emoji: string;
}

export function ShellApp({
  app,
  itens,
  ativo,
  usuario,
  aviso,
  children,
}: {
  app: string;
  itens: ItemMenu[];
  ativo: string;
  usuario: { nome: string; detalhe: string; inicial: string };
  aviso?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-creme md:grid md:grid-cols-[260px_1fr]">
      {/* Menu lateral (computador) */}
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r border-areia bg-white/70 p-5 md:flex">
        <div className="flex items-center gap-2">
          <MarcaBroto className="size-10" />
          <div>
            <p className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura">Vivilândia</p>
            <p className="text-xs font-bold uppercase tracking-wide text-terra">{app}</p>
          </div>
        </div>
        <nav aria-label={`Menu ${app}`} className="grid gap-1">
          {itens.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={i.href === ativo ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-2xl px-3 font-semibold ${
                i.href === ativo ? "bg-folha text-white" : "text-tinta hover:bg-areia"
              }`}
            >
              <span aria-hidden="true" className="text-lg">
                {i.emoji}
              </span>
              {i.rotulo}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-3 rounded-2xl bg-areia/70 p-3">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-folha font-bold text-white">
            {usuario.inicial}
          </span>
          <div className="min-w-0">
            <p className="truncate font-bold">{usuario.nome}</p>
            <p className="truncate text-xs text-tinta-suave">{usuario.detalhe}</p>
          </div>
        </div>
      </aside>

      {/* Barra do topo (celular) */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-areia bg-creme/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center gap-2">
          <MarcaBroto className="size-8" />
          <span className="text-xs font-bold uppercase tracking-wide text-terra">{app}</span>
        </div>
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-folha text-sm font-bold text-white">
          {usuario.inicial}
        </span>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-8 md:pt-10 md:pb-12">
        {aviso}
        {children}
      </main>

      {/* Menu de ícones embaixo (celular) */}
      <nav aria-label={`Menu ${app} (celular)`} className="fixed inset-x-0 bottom-0 z-20 grid grid-flow-col border-t border-areia bg-white md:hidden">
        {itens.slice(0, 5).map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-current={i.href === ativo ? "page" : undefined}
            className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${i.href === ativo ? "text-terra" : "text-tinta-suave"}`}
          >
            <span aria-hidden="true" className="text-xl">
              {i.emoji}
            </span>
            {i.rotulo}
          </Link>
        ))}
      </nav>
    </div>
  );
}
