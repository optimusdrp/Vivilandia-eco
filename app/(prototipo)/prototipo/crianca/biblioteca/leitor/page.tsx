/**
 * Biblioteca da Vivilândia · tela 2: leitor do livro-jogo.
 * Página ilustrada + narração + escolhas por imagem (a criança não precisa ler).
 * Nenhuma escolha "perde": cada caminho ensina algo e volta para a história.
 */
import Link from "next/link";
import { CenaHorta } from "@/components/public/Ilustracoes";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { BotaoOuvir } from "@/components/prototipo/ui";

export default function LeitorLivroJogo() {
  return (
    <ShellCrianca titulo="A sementinha curiosa" emoji="🌱" fundo="from-[#e3eef9] to-creme">
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lg md:grid-cols-2">
        {/* Página da esquerda: ilustração */}
        <div className="grid place-items-center bg-ceu p-6">
          <CenaHorta className="w-full max-w-md" />
        </div>
        {/* Página da direita: texto + narração + escolhas */}
        <div className="grid content-center gap-5 p-6 sm:p-8">
          <p className="text-sm font-bold text-tinta-suave">Página 4 de 12</p>
          <p className="font-[family-name:var(--font-titulo)] text-3xl leading-snug font-semibold text-folha-escura">
            A sementinha acordou com sede. O que ela deve fazer?
          </p>
          <BotaoOuvir rotulo="Ouvir a página" />
          <div className="grid grid-cols-2 gap-4" role="group" aria-label="Escolha o caminho">
            <Link href="#" className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-[1.5rem] bg-ceu p-4 text-center shadow-md ring-4 ring-transparent hover:ring-folha">
              <span aria-hidden="true" className="text-6xl">
                💧
              </span>
              <span className="font-extrabold">Pedir água</span>
            </Link>
            <Link href="#" className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-[1.5rem] bg-milho/40 p-4 text-center shadow-md ring-4 ring-transparent hover:ring-folha">
              <span aria-hidden="true" className="text-6xl">
                ☀️
              </span>
              <span className="font-extrabold">Esperar o sol</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <Link href="#" aria-label="Página anterior" className="grid size-20 place-items-center rounded-full bg-white text-4xl shadow-md">
          ⬅️
        </Link>
        <ol className="flex gap-2" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <li key={i} className={`size-3 rounded-full ${i < 4 ? "bg-folha" : "bg-white"}`} />
          ))}
        </ol>
        <Link href="#" aria-label="Próxima página" className="grid size-20 place-items-center rounded-full bg-terra text-4xl shadow-md">
          ➡️
        </Link>
      </div>
    </ShellCrianca>
  );
}
