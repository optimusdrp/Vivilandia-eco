/**
 * Peças visuais compartilhadas pelos protótipos de layout.
 * Mesma identidade da landing (cores do @theme, Fraunces nos títulos, Nunito no texto, cantos arredondados).
 * Componentes de servidor e sem estado: são só layout.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { PILARES, type Pilar } from "@/lib/prototipo/dados";

/** Cartão branco arredondado, base de quase todas as telas. */
export function Cartao({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[var(--radius-bolha)] bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6 ${className}`}>{children}</section>;
}

/** Etiqueta pequena (situação, pilar, destaque). */
export function Selo({ children, tom = "neutro" }: { children: ReactNode; tom?: "neutro" | "verde" | "amarelo" | "terra" | "azul" }) {
  const cores = {
    neutro: "bg-areia text-tinta-suave",
    verde: "bg-broto/30 text-folha-escura",
    amarelo: "bg-milho/40 text-[#6b4a00]",
    terra: "bg-terra/15 text-terra-escura",
    azul: "bg-ceu text-[#1f4f5a]",
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${cores[tom]}`}>{children}</span>;
}

/** Etiqueta de pilar (Plantar, Colher, Cozinhar). */
export function SeloPilar({ pilar }: { pilar: Pilar }) {
  const p = PILARES[pilar];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full ${p.claro} px-3 py-1 text-xs font-bold text-folha-escura`}>
      <span aria-hidden="true">{p.emoji}</span> {p.nome}
    </span>
  );
}

/** Botão (link) cheio ou claro. */
export function Botao({ href = "#", children, claro = false, grande = false }: { href?: string; children: ReactNode; claro?: boolean; grande?: boolean }) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors ${grande ? "min-h-14 px-7 text-lg" : "min-h-11 px-5"}`;
  const cor = claro ? "border-2 border-folha text-folha-escura hover:bg-folha/10" : "bg-terra text-white hover:bg-terra-escura";
  return (
    <Link href={href} className={`${base} ${cor}`}>
      {children}
    </Link>
  );
}

/** Barra de progresso simples (sem pontuação nem ranking: só mostra o caminho). */
export function Progresso({ valor, rotulo }: { valor: number; rotulo: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold text-tinta-suave">
        <span>{rotulo}</span>
        <span>{valor}%</span>
      </div>
      <div className="mt-1 h-2.5 rounded-full bg-areia" role="progressbar" aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100} aria-label={rotulo}>
        <div className="h-full rounded-full bg-broto" style={{ width: `${valor}%` }} />
      </div>
    </div>
  );
}

/** Campo de formulário só visual. */
export function Campo({ rotulo, tipo = "text", valor, dica, id }: { rotulo: string; tipo?: string; valor?: string; dica?: string; id: string }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-tinta">
        {rotulo}
      </label>
      <input
        id={id}
        type={tipo}
        defaultValue={valor}
        className="min-h-12 w-full rounded-2xl border-2 border-areia bg-white px-4 text-base outline-none focus:border-folha"
      />
      {dica && <p className="text-xs text-tinta-suave">{dica}</p>}
    </div>
  );
}

/** Título de página com subtítulo opcional. */
export function TituloPagina({ titulo, sub, acao }: { titulo: string; sub?: string; acao?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{titulo}</h1>
        {sub && <p className="mt-1 text-tinta-suave">{sub}</p>}
      </div>
      {acao}
    </div>
  );
}

/** Número em destaque (painéis). */
export function Indicador({ valor, rotulo, emoji }: { valor: string; rotulo: string; emoji: string }) {
  return (
    <Cartao className="flex items-center gap-4">
      <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-areia text-2xl">
        {emoji}
      </span>
      <div>
        <p className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{valor}</p>
        <p className="text-sm text-tinta-suave">{rotulo}</p>
      </div>
    </Cartao>
  );
}

/** Botão de áudio (pré-leitores ouvem a instrução). */
export function BotaoOuvir({ rotulo = "Ouvir" }: { rotulo?: string }) {
  return (
    <button type="button" className="inline-flex min-h-16 min-w-16 items-center justify-center gap-2 rounded-full bg-milho px-5 text-lg font-extrabold text-tinta shadow-md">
      <span aria-hidden="true" className="text-2xl">
        🔊
      </span>
      {rotulo}
    </button>
  );
}
