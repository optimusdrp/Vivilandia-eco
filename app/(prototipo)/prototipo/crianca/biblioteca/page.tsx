/**
 * Biblioteca da Vivilândia · tela 1: estante de livros (com e sem jogo).
 * Capas grandes, filtro por pilar com ícones, selo "livro-jogo" com ícone de dado/escolha.
 */
import Link from "next/link";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { LIVROS, PILARES } from "@/lib/prototipo/dados";

export default function Biblioteca() {
  return (
    <ShellCrianca titulo="Biblioteca" emoji="📚" fundo="from-[#e3eef9] to-creme">
      {/* Filtro por pilar (ícones) */}
      <div className="mb-8 flex flex-wrap justify-center gap-3" role="group" aria-label="Escolher tema">
        <span className="grid size-16 place-items-center rounded-full bg-folha text-3xl text-white shadow-md" aria-label="Todos">
          ⭐
        </span>
        {Object.values(PILARES).map((p) => (
          <span key={p.nome} aria-label={p.nome} className={`grid size-16 place-items-center rounded-full ${p.claro} text-3xl shadow-sm`}>
            {p.emoji}
          </span>
        ))}
        <span aria-label="Livros-jogo" className="grid size-16 place-items-center rounded-full bg-[#d9c4f0] text-3xl shadow-sm">
          🎲
        </span>
      </div>

      {/* Estante */}
      <ul className="grid grid-cols-2 gap-x-5 gap-y-10 rounded-[2rem] bg-[#e9d7bd] p-5 shadow-inner sm:grid-cols-3 sm:p-8">
        {LIVROS.map((l) => (
          <li key={l.id}>
            <Link href="/prototipo/crianca/biblioteca/leitor" className="group block">
              <span className={`relative flex aspect-[3/4] flex-col items-center justify-center rounded-r-2xl rounded-l-md ${l.capa} p-4 text-center text-white shadow-[6px_8px_0_rgba(0,0,0,0.15)] transition group-active:scale-95`}>
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-3 rounded-l-md bg-black/20" />
                <span aria-hidden="true" className="text-6xl sm:text-7xl">
                  {l.emoji}
                </span>
                <span className="mt-3 font-[family-name:var(--font-titulo)] text-lg leading-tight font-semibold sm:text-xl">{l.titulo}</span>
                {l.jogo && (
                  <span className="absolute -top-3 -right-3 grid size-12 place-items-center rounded-full bg-white text-2xl shadow-md" aria-label="Livro-jogo: você escolhe o caminho">
                    🎲
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-tinta-suave">🎲 = livro-jogo: você escolhe o que acontece. Todos os livros têm narração.</p>
    </ShellCrianca>
  );
}
