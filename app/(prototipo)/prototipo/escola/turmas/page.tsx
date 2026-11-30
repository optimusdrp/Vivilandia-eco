/** App da escola · tela 2: turmas (sem alunos identificados: só a contagem). */
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { TURMAS } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function TurmasEscola() {
  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola/turmas" usuario={USUARIO}>
      <TituloPagina titulo="Turmas" sub="As turmas não têm alunos identificados: só a quantidade e a faixa etária." acao={<Botao href="#">+ Nova turma</Botao>} />
      <ul className="grid gap-5 md:grid-cols-2">
        {TURMAS.map((t) => (
          <li key={t.nome}>
            <Cartao>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-semibold">{t.nome}</h2>
                <SeloPilar pilar={t.pilar} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Selo>👧 {t.criancas} crianças</Selo>
                <Selo>{t.faixa}</Selo>
                <Selo tom="azul">🧑‍🏫 {t.professora}</Selo>
              </div>
              <div className="mt-5">
                <Progresso valor={t.progresso} rotulo="Projeto do bimestre" />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Botao href="/prototipo/professor/plano" claro>
                  Planos de aula
                </Botao>
                <Botao href="#" claro>
                  Atividades para casa
                </Botao>
              </div>
            </Cartao>
          </li>
        ))}
      </ul>
    </ShellApp>
  );
}
