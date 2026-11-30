/** App dos pais · tela 2: atividades da semana. */
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { PILARES, RESPONSAVEL, SEMANA } from "@/lib/prototipo/dados";

export default function SemanaPais() {
  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/atividades" usuario={{ nome: RESPONSAVEL.nome, detalhe: RESPONSAVEL.plano, inicial: "M" }}>
      <TituloPagina titulo="Semana da horta de janela" sub="24 a 29 de novembro · uma atividade curta por dia" />

      {/* Filtros por pilar (só visual) */}
      <div className="mb-6 flex flex-wrap gap-2">
        <span className="rounded-full bg-folha px-4 py-2 text-sm font-bold text-white">Todas</span>
        {Object.values(PILARES).map((p) => (
          <span key={p.nome} className={`rounded-full ${p.claro} px-4 py-2 text-sm font-bold text-folha-escura`}>
            {p.emoji} {p.nome}
          </span>
        ))}
      </div>

      <ol className="grid gap-4">
        {SEMANA.map((a) => (
          <li key={a.dia}>
            <Cartao className={`flex flex-wrap items-center gap-4 ${a.feito ? "opacity-80" : ""}`}>
              <span className={`grid size-16 shrink-0 place-items-center rounded-2xl font-[family-name:var(--font-titulo)] text-xl font-semibold ${a.feito ? "bg-broto/30 text-folha-escura" : "bg-areia"}`}>
                {a.dia}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2">
                  <SeloPilar pilar={a.pilar} />
                  {a.juntos && <Selo tom="azul">👐 Juntos</Selo>}
                  <Selo>{a.tempo}</Selo>
                </div>
                <p className={`mt-2 text-lg font-bold ${a.feito ? "line-through decoration-broto decoration-2" : ""}`}>{a.titulo}</p>
              </div>
              {a.feito ? (
                <Selo tom="verde">✓ Feita</Selo>
              ) : (
                <span className="inline-flex min-h-11 items-center rounded-full border-2 border-folha px-5 font-bold text-folha-escura">Ver como fazer</span>
              )}
            </Cartao>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-tinta-suave">Cada atividade traz o passo a passo, o que a criança faz, o que é só do adulto e os avisos de segurança.</p>
    </ShellApp>
  );
}
