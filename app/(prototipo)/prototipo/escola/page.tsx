/** App da escola (coordenação) · tela 1: painel. */
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Indicador, Progresso, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { ESCOLA, EQUIPE, TURMAS } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function PainelEscola() {
  const criancas = TURMAS.reduce((s, t) => s + t.criancas, 0);
  const professores = EQUIPE.filter((e) => e.papel.startsWith("Prof") && e.situacao !== "Convite enviado").length;
  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola" usuario={USUARIO}>
      <TituloPagina titulo={ESCOLA.nome} sub={`${ESCOLA.plano} · vigência ${ESCOLA.vigencia}`} acao={<Botao href="/prototipo/escola/equipe">+ Convidar professor</Botao>} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador emoji="🧺" valor={`${TURMAS.length} de 6`} rotulo="turmas na licença" />
        <Indicador emoji="🧑‍🏫" valor={String(professores)} rotulo="professores ativos" />
        <Indicador emoji="🌱" valor={String(criancas)} rotulo="crianças (sem identificação)" />
        <Indicador emoji="📝" valor="14" rotulo="planos de aula usados no mês" />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao>
          <h2 className="text-2xl font-semibold">Andamento das turmas</h2>
          <ul className="mt-5 grid gap-5">
            {TURMAS.map((t) => (
              <li key={t.nome} className="grid gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{t.nome}</p>
                  <SeloPilar pilar={t.pilar} />
                </div>
                <Progresso valor={t.progresso} rotulo={`${t.professora} · projeto do bimestre`} />
              </li>
            ))}
          </ul>
        </Cartao>
        <div className="grid content-start gap-5">
          <Cartao className="bg-ceu/60">
            <p className="text-sm font-bold uppercase tracking-wide text-folha">Horta coletiva</p>
            <h2 className="mt-2 text-2xl font-semibold">Canteiro 2 pronto para colher</h2>
            <p className="mt-1 text-sm text-tinta-suave">Alface semeada pelo Infantil 5 · Tarde em 01/10.</p>
          </Cartao>
          <Cartao>
            <h2 className="text-xl font-semibold">Avisos</h2>
            <ul className="mt-3 grid gap-3 text-sm">
              <li className="flex gap-2">
                <Selo tom="amarelo">Convite</Selo> prof.novo@exemplo.com ainda não aceitou.
              </li>
              <li className="flex gap-2">
                <Selo tom="verde">Novo</Selo> 3 planos de aula de Cozinhar publicados.
              </li>
            </ul>
          </Cartao>
        </div>
      </div>
    </ShellApp>
  );
}
