/**
 * Rádio da Vivi (dentro do espaço da criança).
 * Botões enormes, capa grande, programas por ícone. Sem tocar sem parar:
 * ao fim de cada faixa a rádio para e pergunta se quer ouvir outra (nada de reprodução infinita).
 */
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { FAIXAS, PROGRAMAS } from "@/lib/prototipo/dados";

export default function RadioDaVivi() {
  const tocando = FAIXAS[0]!;
  return (
    <ShellCrianca titulo="Rádio da Vivi" emoji="📻" fundo="from-[#efe4fb] to-creme">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Tocando agora */}
        <section aria-label="Tocando agora" className="rounded-[2rem] bg-white p-6 text-center shadow-md sm:p-8">
          <div className="mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-[2rem] bg-gradient-to-br from-broto/60 to-milho/60 text-[8rem] leading-none" aria-hidden="true">
            {tocando.emoji}
          </div>
          <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">{tocando.titulo}</h1>
          <p className="mt-1 text-lg text-tinta-suave">{tocando.programa}</p>
          {/* Barra de tempo */}
          <div className="mx-auto mt-5 max-w-sm">
            <div className="h-3 rounded-full bg-areia">
              <div className="h-full w-[38%] rounded-full bg-folha" />
            </div>
            <div className="mt-1 flex justify-between text-sm font-bold text-tinta-suave">
              <span>0:50</span>
              <span>{tocando.duracao}</span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-5">
            <button type="button" aria-label="Voltar ao começo" className="grid size-16 place-items-center rounded-full bg-areia text-3xl">
              ⏮️
            </button>
            <button type="button" aria-label="Pausar" className="grid size-24 place-items-center rounded-full bg-terra text-5xl text-white shadow-lg">
              ⏸️
            </button>
            <button type="button" aria-label="Cantar junto: mostrar a letra em figuras" className="grid size-16 place-items-center rounded-full bg-areia text-3xl">
              🎤
            </button>
          </div>
          <p className="mt-5 text-sm text-tinta-suave">Quando a música acabar, a rádio para e pergunta se você quer ouvir outra.</p>
        </section>

        {/* Programas e próximas faixas */}
        <div className="grid content-start gap-5">
          <ul className="grid grid-cols-2 gap-4">
            {PROGRAMAS.map((p) => (
              <li key={p.nome}>
                <span className={`flex min-h-32 flex-col items-center justify-center gap-2 rounded-[1.5rem] ${p.cor} p-3 text-center shadow-sm`}>
                  <span aria-hidden="true" className="text-5xl">
                    {p.emoji}
                  </span>
                  <span className="font-extrabold text-folha-escura">{p.nome}</span>
                </span>
              </li>
            ))}
          </ul>
          <ul className="grid gap-3 rounded-[1.5rem] bg-white/90 p-4 shadow-sm">
            {FAIXAS.slice(1).map((f) => (
              <li key={f.titulo} className="flex min-h-16 items-center gap-4 rounded-2xl px-2">
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-areia text-3xl">
                  {f.emoji}
                </span>
                <span className="flex-1 font-bold">{f.titulo}</span>
                <span className="text-sm text-tinta-suave">{f.duracao}</span>
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-folha text-xl text-white">
                  ▶
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ShellCrianca>
  );
}
