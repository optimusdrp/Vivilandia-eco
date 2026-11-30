/**
 * App do professor · tela 3: modo projetor (tela cheia para a turma ver na TV ou no projetor).
 * Letras e imagens enormes, contraste alto, controles discretos para a professora.
 */
import Link from "next/link";
import { PLANO_AULA } from "@/lib/prototipo/dados";

export default function Projetor() {
  const passo = PLANO_AULA.passos[1]!;
  return (
    <main className="flex min-h-dvh flex-col bg-folha-escura text-white">
      <div className="flex items-center justify-between px-6 pt-8 text-sm font-bold text-white/70">
        <span>{PLANO_AULA.titulo}</span>
        <span>Passo 2 de {PLANO_AULA.passos.length}</span>
      </div>
      <div className="grid flex-1 items-center gap-8 px-6 py-8 md:grid-cols-[1fr_1.2fr] md:px-16">
        <div className="grid aspect-square place-items-center rounded-[3rem] bg-white/10 text-[10rem] leading-none" aria-hidden="true">
          🪴
        </div>
        <div>
          <p className="font-[family-name:var(--font-titulo)] text-5xl leading-tight font-semibold text-milho sm:text-6xl">{passo.titulo}</p>
          <p className="mt-6 text-2xl leading-relaxed sm:text-3xl">{passo.texto}</p>
          <p className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/15 px-5 py-3 text-xl font-bold">
            <span aria-hidden="true">⏱️</span> {passo.tempo}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-6 pb-8">
        <Link href="/prototipo/professor/plano" className="rounded-full bg-white/15 px-5 py-3 font-bold">
          ✕ Sair do projetor
        </Link>
        <div className="flex gap-3">
          <span className="grid size-16 place-items-center rounded-full bg-white/15 text-3xl" aria-label="Passo anterior">
            ◀
          </span>
          <span className="grid size-16 place-items-center rounded-full bg-terra text-3xl" aria-label="Próximo passo">
            ▶
          </span>
        </div>
      </div>
    </main>
  );
}
