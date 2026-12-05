/**
 * Vivilândia das crianças · tela 2: um passo de atividade (receita sem fogo).
 * Imagem grande + áudio + quem faz (criança ou adulto) + botões enormes de voltar/avançar.
 */
import Link from "next/link";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { BotaoOuvir } from "@/components/prototipo/ui";

export default function AtividadeCrianca() {
  return (
    <ShellCrianca titulo="Salada arco-íris" emoji="🥗" fundo="from-[#fde9dc] to-creme">
      {/* Passos em bolinhas */}
      <ol className="mb-6 flex justify-center gap-3" aria-label="Passo 3 de 5">
        {[1, 2, 3, 4, 5].map((n) => (
          <li key={n} className={`size-5 rounded-full ${n < 3 ? "bg-folha" : n === 3 ? "bg-terra ring-4 ring-terra/30" : "bg-white"}`} />
        ))}
      </ol>

      <div className="grid items-center gap-6 rounded-[2rem] bg-white p-5 shadow-md sm:p-8 md:grid-cols-[1fr_1.1fr]">
        {/* "Foto" do passo: ilustração grande */}
        <div className="grid aspect-square place-items-center rounded-[1.5rem] bg-ceu text-[9rem] leading-none" aria-hidden="true">
          🥬
        </div>
        <div className="grid gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-broto/40 px-4 py-2 text-lg font-extrabold text-folha-escura">
            <span aria-hidden="true">🧒</span> Você faz
          </span>
          <p className="font-[family-name:var(--font-titulo)] text-4xl leading-tight font-semibold text-folha-escura">Rasgue as folhas de alface com as mãos.</p>
          <BotaoOuvir rotulo="Ouvir de novo" />
          <p className="flex items-center gap-2 rounded-2xl bg-milho/30 p-3 font-bold">
            <span aria-hidden="true" className="text-2xl">
              🧼
            </span>
            Mãos lavadinhas antes!
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <Link href="#" aria-label="Voltar um passo" className="grid size-20 place-items-center rounded-full bg-white text-4xl shadow-md">
          ⬅️
        </Link>
        <Link href="/prototipo/crianca/pausa" aria-label="Próximo passo" className="grid size-20 place-items-center rounded-full bg-terra text-4xl shadow-md">
          ➡️
        </Link>
      </div>
    </ShellCrianca>
  );
}
