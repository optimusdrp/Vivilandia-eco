/**
 * Rodapé da landing: atalhos, Instagram da Vivi e privacidade.
 * O ano é calculado (nada escrito à mão). Sem link para áreas internas.
 */
import Link from "next/link";
import { ATALHOS } from "./Cabecalho";
import { MarcaBroto } from "./Ilustracoes";
import { SITE, instagramUrl } from "@/lib/site";

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-folha-escura text-creme">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <MarcaBroto className="size-10" />
            <span className="font-[family-name:var(--font-titulo)] text-2xl font-bold text-creme">{SITE.nome}</span>
          </div>
          <p className="mt-3 max-w-xs text-creme/85">{SITE.pilares.join(", ").replace(/, ([^,]*)$/, " e $1")}: educação ambiental e culinária na infância.</p>
        </div>

        <nav aria-label="Atalhos do rodapé">
          <h2 className="font-[family-name:var(--font-texto)] text-sm font-extrabold tracking-wider text-milho uppercase">
            Nesta página
          </h2>
          <ul className="mt-3 grid gap-2">
            {ATALHOS.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="hover:underline">
                  {a.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-[family-name:var(--font-texto)] text-sm font-extrabold tracking-wider text-milho uppercase">
            Fale com a gente
          </h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram @{SITE.criadora.instagram}
              </a>
            </li>
            <li>
              <Link href="/privacidade" className="hover:underline">
                Política de privacidade
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-creme/15 px-4 py-5 text-center text-sm text-creme/75">
        © {ano} {SITE.nome} · {SITE.criadora.titulo} {SITE.criadora.nome}. Este site não usa cookies de rastreamento.
      </p>
    </footer>
  );
}
