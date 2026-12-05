/** App do professor · tela 1: minhas turmas e a aula de hoje. */
import { MENU_PROFESSOR } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { PLANO_AULA, TURMAS } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Lúcia Andrade", detalhe: "Professora · 2 turmas", inicial: "L" };

export default function InicioProfessor() {
  const minhas = TURMAS.filter((t) => t.professora === "Prof.ª Lúcia");
  return (
    <ShellApp app="App do professor" itens={MENU_PROFESSOR} ativo="/prototipo/professor" usuario={USUARIO}>
      <TituloPagina titulo="Bom dia, Lúcia! ☀️" sub="Quinta-feira, 3 de dezembro" />

      <Cartao className="bg-gradient-to-br from-white to-ceu/60">
        <div className="flex flex-wrap gap-2">
          <Selo tom="terra">Hoje · 9h · Infantil 3 · Manhã</Selo>
          <SeloPilar pilar={PLANO_AULA.pilar} />
          <Selo>{PLANO_AULA.duracao}</Selo>
        </div>
        <h2 className="mt-4 text-3xl font-semibold">{PLANO_AULA.titulo}</h2>
        <p className="mt-2 text-tinta-suave">Encontro 1 de 2 · materiais: {PLANO_AULA.materiais.slice(0, 3).join(", ").toLowerCase()}…</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Botao href="/prototipo/professor/plano">Abrir o plano</Botao>
          <Botao href="/prototipo/professor/projetor" claro>
            📽️ Modo projetor
          </Botao>
        </div>
      </Cartao>

      <h2 className="mt-10 mb-4 text-2xl font-semibold">Minhas turmas</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {minhas.map((t) => (
          <li key={t.nome}>
            <Cartao>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{t.nome}</h3>
                <SeloPilar pilar={t.pilar} />
              </div>
              <p className="mt-1 text-sm text-tinta-suave">
                {t.criancas} crianças · {t.faixa}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                {[
                  ["📝", "Planos"],
                  ["🏡", "Para casa"],
                  ["📒", "Registro"],
                ].map(([e, r]) => (
                  <span key={r} className="grid gap-1 rounded-2xl bg-areia/60 p-3 font-bold">
                    <span aria-hidden="true" className="text-2xl">
                      {e}
                    </span>
                    {r}
                  </span>
                ))}
              </div>
            </Cartao>
          </li>
        ))}
      </ul>
    </ShellApp>
  );
}
