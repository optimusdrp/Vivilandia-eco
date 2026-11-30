/** App do professor · tela 2: plano de aula com objetivos da BNCC, materiais e passo a passo. */
import { MENU_PROFESSOR } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Selo, SeloPilar } from "@/components/prototipo/ui";
import { PLANO_AULA } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Lúcia Andrade", detalhe: "Professora · 2 turmas", inicial: "L" };

export default function PlanoDeAula() {
  const p = PLANO_AULA;
  return (
    <ShellApp app="App do professor" itens={MENU_PROFESSOR} ativo="/prototipo/professor/plano" usuario={USUARIO}>
      <div className="flex flex-wrap gap-2">
        <SeloPilar pilar={p.pilar} />
        <Selo>{p.faixa}</Selo>
        <Selo>{p.duracao}</Selo>
      </div>
      <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{p.titulo}</h1>
      <div className="mt-4 mb-8 flex flex-wrap gap-3">
        <Botao href="/prototipo/professor/projetor">📽️ Projetar</Botao>
        <Botao href="#" claro>
          🖨️ Imprimir
        </Botao>
        <Botao href="#" claro>
          🏡 Enviar atividade para casa
        </Botao>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao>
          <h2 className="text-2xl font-semibold">Passo a passo</h2>
          <ol className="mt-4 grid gap-4">
            {p.passos.map((s, i) => (
              <li key={s.titulo} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-folha font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-bold">
                    {s.titulo} <span className="font-normal text-tinta-suave">· {s.tempo}</span>
                  </p>
                  <p className="text-tinta-suave">{s.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Cartao>
        <div className="grid content-start gap-5">
          <Cartao>
            <h2 className="text-xl font-semibold">Objetivos (BNCC)</h2>
            <ul className="mt-3 grid gap-3">
              {p.bncc.map((b) => (
                <li key={b.codigo} className="text-sm">
                  <Selo tom="azul">{b.codigo}</Selo>
                  <p className="mt-1 text-tinta-suave">{b.texto}</p>
                </li>
              ))}
            </ul>
          </Cartao>
          <Cartao className="bg-areia/50">
            <h2 className="text-xl font-semibold">Materiais</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {p.materiais.map((m) => (
                <li key={m}>☐ {m}</li>
              ))}
            </ul>
          </Cartao>
        </div>
      </div>
    </ShellApp>
  );
}
