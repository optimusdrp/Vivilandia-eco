/** Loja · tela 1: vitrine (kits físicos, livros e materiais digitais). Preços de exemplo vindos dos dados. */
import Link from "next/link";
import { ShellLoja } from "@/components/prototipo/ShellLoja";
import { Selo, SeloPilar } from "@/components/prototipo/ui";
import { PRODUTOS, brl } from "@/lib/prototipo/dados";

export default function VitrineLoja() {
  return (
    <ShellLoja>
      {/* Destaque */}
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
        {["Todos", "Kits físicos", "Livros", "Digitais para imprimir", "Para escolas"].map((f, i) => (
          <span key={f} className={`rounded-full px-4 py-2 text-sm font-bold ${i === 0 ? "bg-folha text-white" : "bg-white ring-1 ring-areia"}`}>
            {f}
          </span>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUTOS.map((p) => (
          <li key={p.id}>
            <Link href="/prototipo/loja/produto" className="flex h-full flex-col overflow-hidden rounded-[var(--radius-bolha)] bg-white shadow-sm ring-1 ring-black/5 transition hover:ring-terra">
              <span className="relative grid aspect-[4/3] place-items-center bg-areia/60 text-7xl" aria-hidden="true">
                {p.emoji}
              </span>
              <span className="flex flex-1 flex-col gap-2 p-5">
                <span className="flex flex-wrap gap-2">
                  <SeloPilar pilar={p.pilar} />
                  {p.destaque && <Selo tom="amarelo">{p.destaque}</Selo>}
                </span>
                <span className="font-bold">{p.nome}</span>
                <span className="text-sm text-tinta-suave">{p.tipo}</span>
                <span className="mt-auto font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{brl(p.preco)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ShellLoja>
  );
}
