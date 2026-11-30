/**
 * Moldura das telas de autenticação: ilustração da horta de um lado (computador) e o cartão do formulário do outro.
 * No celular, só o cartão, com a marca no topo.
 */
import type { ReactNode } from "react";
import { CenaHorta, MarcaBroto } from "@/components/public/Ilustracoes";

export function MolduraAcesso({ titulo, sub, children }: { titulo: string; sub: string; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ceu p-10 lg:flex">
        <div className="flex items-center gap-2">
          <MarcaBroto className="size-12" />
          <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">Vivilândia</span>
        </div>
        <CenaHorta className="mx-auto w-full max-w-lg" />
        <p className="max-w-md font-[family-name:var(--font-titulo)] text-2xl text-folha-escura">
          Plantar, colher e cozinhar: a natureza vira aprendizado na infância.
        </p>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center gap-2 lg:hidden">
            <MarcaBroto className="size-10" />
            <span className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura">Vivilândia</span>
          </div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{titulo}</h1>
          <p className="mt-2 mb-6 text-tinta-suave">{sub}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
