/**
 * Autenticação · tela 3: quem vai usar agora?
 * A criança toca no próprio avatar (sem ler). A área dos pais pede o "portão dos pais":
 * uma pergunta simples para adultos (não é segurança forte; o login continua sendo do adulto).
 */
import Link from "next/link";
import { MarcaBroto } from "@/components/public/Ilustracoes";
import { CRIANCAS, RESPONSAVEL } from "@/lib/prototipo/dados";

export default function QuemUsa() {
  return (
    <main className="min-h-dvh bg-gradient-to-b from-ceu to-creme px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <MarcaBroto className="mx-auto size-14" />
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Quem vai usar agora?</h1>
        <p className="mt-2 text-tinta-suave">Toque no seu desenho.</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-6">
          {CRIANCAS.map((c) => (
            <li key={c.apelido}>
              <Link href="/prototipo/crianca" className="flex w-40 flex-col items-center gap-3 rounded-[2rem] bg-white p-5 shadow-md ring-4 ring-transparent transition hover:ring-milho">
                <span aria-hidden="true" className={`grid size-28 place-items-center rounded-full text-6xl ${c.cor}`}>
                  {c.avatar}
                </span>
                <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/prototipo/pais" className="flex w-40 flex-col items-center gap-3 rounded-[2rem] bg-white/70 p-5 shadow-sm ring-4 ring-transparent transition hover:ring-folha">
              <span aria-hidden="true" className="grid size-28 place-items-center rounded-full bg-folha text-5xl text-white">
                🔒
              </span>
              <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{RESPONSAVEL.nome}</span>
              <span className="text-xs font-bold text-tinta-suave">Área dos pais</span>
            </Link>
          </li>
        </ul>

        {/* Portão dos pais (aparece ao tocar na área dos pais) */}
        <section aria-labelledby="portao" className="mx-auto mt-12 max-w-md rounded-[var(--radius-bolha)] bg-white p-6 text-left shadow-md">
          <h2 id="portao" className="text-2xl font-semibold">
            Portão dos pais
          </h2>
          <p className="mt-1 text-sm text-tinta-suave">Para entrar na área dos adultos, responda:</p>
          <p className="mt-4 text-lg font-bold">Quanto é 7 vezes 6?</p>
          <div className="mt-3 flex gap-3">
            <input aria-label="Resposta" defaultValue="42" className="min-h-12 w-28 rounded-2xl border-2 border-areia px-4 text-lg" />
            <Link href="/prototipo/pais" className="inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-bold text-white">
              Entrar
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
