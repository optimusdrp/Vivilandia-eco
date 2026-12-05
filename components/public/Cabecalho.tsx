/**
 * Cabeçalho da landing. Componente de servidor: funciona sem JavaScript.
 * No celular mostra só a marca e o botão da lista de espera (os atalhos
 * das seções também estão no rodapé), evitando menu escondido e rolagem lateral.
 * Nenhum link para áreas internas (backoffice).
 */
import Link from "next/link";
import { MarcaBroto } from "./Ilustracoes";
import { SITE } from "@/lib/site";
import { BotaoContaCabecalho } from "@/components/firebase/ContaFirebase";

export const ATALHOS = [
  { href: "/#experimente", rotulo: "Experimente" },
  { href: "/#pilares", rotulo: "Pilares" },
  { href: "/#familias", rotulo: "Famílias" },
  { href: "/#escolas", rotulo: "Escolas" },
  { href: "/#vivi", rotulo: "Quem é a Vivi" },
  { href: "/#perguntas", rotulo: "Dúvidas" },
] as const;

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-areia/80 bg-creme/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE.nome}, página inicial`}>
          <MarcaBroto className="size-9" />
          <span className="font-[family-name:var(--font-titulo)] text-xl font-bold text-folha-escura sm:text-2xl">
            {SITE.nome}
          </span>
        </Link>

        <nav aria-label="Seções da página" className="hidden lg:block">
          <ul className="flex items-center gap-6 font-semibold text-tinta-suave">
            {ATALHOS.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="hover:text-folha">
                  {a.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BotaoContaCabecalho />
          <Link
            href="/#acesso"
            className="inline-flex min-h-11 items-center rounded-full bg-terra px-4 text-sm font-extrabold whitespace-nowrap text-white hover:bg-terra-escura sm:px-5 sm:text-base"
          >
            Garantir acesso
          </Link>
        </div>
      </div>
    </header>
  );
}
