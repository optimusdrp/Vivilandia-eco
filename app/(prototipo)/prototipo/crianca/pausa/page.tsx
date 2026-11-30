/**
 * Vivilândia das crianças · tela 3: hora de pausar.
 * Aparece quando acaba o tempo combinado com a família. Convida para o mundo real; não pune nem prende.
 */
import Link from "next/link";
import { CenaHorta } from "@/components/public/Ilustracoes";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { BotaoOuvir } from "@/components/prototipo/ui";

export default function PausaCrianca() {
  return (
    <ShellCrianca titulo="Hora de pausar" emoji="🌙" fundo="from-[#e8e1f5] to-creme">
      <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-6 text-center shadow-md sm:p-10">
        <CenaHorta className="mx-auto w-full max-w-sm" />
        <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">Hora de pausar!</h1>
        <p className="mt-3 text-xl text-tinta-suave">Que tal ver como está o seu rabanete de verdade?</p>
        <div className="mt-6 flex justify-center">
          <BotaoOuvir />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <span className="flex min-h-20 items-center justify-center gap-3 rounded-[1.5rem] bg-broto/40 text-2xl font-extrabold text-folha-escura">
            <span aria-hidden="true" className="text-4xl">
              💧
            </span>
            Regar a horta
          </span>
          <span className="flex min-h-20 items-center justify-center gap-3 rounded-[1.5rem] bg-milho/40 text-2xl font-extrabold text-folha-escura">
            <span aria-hidden="true" className="text-4xl">
              🖍️
            </span>
            Desenhar no papel
          </span>
        </div>
        <Link href="/prototipo/entrar/quem-usa" className="mt-8 inline-block text-sm font-bold text-tinta-suave underline">
          Um adulto pode liberar mais tempo
        </Link>
      </div>
    </ShellCrianca>
  );
}
