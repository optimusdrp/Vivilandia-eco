/**
 * Moldura do espaço da criança (pré-leitores de 3 a 6 anos).
 * Regras do produto aplicadas no layout:
 *  - alvos de toque grandes (mínimo 64 px) e ícones no lugar de palavras;
 *  - nenhum anúncio, nenhuma compra, nenhum link externo;
 *  - a saída para a área dos pais fica atrás do "portão dos pais" (o adulto confirma).
 */
import Link from "next/link";
import type { ReactNode } from "react";

export function ShellCrianca({
  titulo,
  emoji,
  avatar = "🌻",
  fundo = "from-ceu to-creme",
  children,
}: {
  titulo: string;
  emoji: string;
  avatar?: string;
  fundo?: string;
  children: ReactNode;
}) {
  return (
    <div className={`min-h-dvh bg-gradient-to-b ${fundo}`}>
      <header className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-8">
        <Link
          href="/prototipo/crianca"
          aria-label="Voltar para o início"
          className="grid size-16 place-items-center rounded-3xl bg-white text-3xl shadow-md sm:size-20 sm:text-4xl"
        >
          🏠
        </Link>
        <p className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura shadow-sm sm:text-2xl">
          <span aria-hidden="true">{emoji}</span>
          <span className="sr-only sm:not-sr-only">{titulo}</span>
        </p>
        <div className="flex items-center gap-2">
          <span aria-label="Seu avatar" className="grid size-16 place-items-center rounded-full bg-white text-3xl shadow-md sm:size-20 sm:text-4xl">
            {avatar}
          </span>
          <Link
            href="/prototipo/entrar/quem-usa"
            aria-label="Área dos pais (pede confirmação de um adulto)"
            className="hidden size-12 place-items-center rounded-2xl bg-white/70 text-xl sm:grid"
          >
            🔒
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pt-6 pb-12 sm:px-8">{children}</main>
    </div>
  );
}
