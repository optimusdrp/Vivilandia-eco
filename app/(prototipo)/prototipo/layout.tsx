/**
 * Layout da área de protótipos (/prototipo).
 * - No site público de produção responde 404 (lib/prototipo/acesso.ts).
 * - Pede aos buscadores para não indexar.
 * - Mostra uma etiqueta discreta "Protótipo · dados fictícios" em todas as telas.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { prototiposLiberados } from "@/lib/prototipo/acesso";

export const metadata: Metadata = {
  title: "Protótipos de layout · Vivilândia",
  robots: { index: false, follow: false },
};

export default function LayoutPrototipo({ children }: { children: ReactNode }) {
  if (!prototiposLiberados()) notFound();
  return (
    <>
      {children}
      <p
        data-testid="etiqueta-prototipo"
        className="pointer-events-none fixed top-0 left-1/2 z-50 -translate-x-1/2 rounded-b-xl bg-tinta/75 px-3 py-0.5 text-[10px] font-bold whitespace-nowrap text-white"
      >
        Protótipo · dados fictícios
      </p>
    </>
  );
}
