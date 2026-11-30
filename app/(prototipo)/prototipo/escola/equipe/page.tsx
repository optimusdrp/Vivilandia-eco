/** App da escola · tela 3: equipe e convites (professores entram só por convite). */
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Campo, Cartao, Selo, TituloPagina } from "@/components/prototipo/ui";
import { EQUIPE } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function EquipeEscola() {
  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola/equipe" usuario={USUARIO}>
      <TituloPagina titulo="Equipe" sub="Professores entram por convite da coordenação." />
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Cartao>
          <ul className="divide-y divide-areia">
            {EQUIPE.map((p) => (
              <li key={p.nome} className="flex flex-wrap items-center gap-4 py-4">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-areia font-bold">
                  {p.nome[0]!.toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{p.nome}</p>
                  <p className="text-sm text-tinta-suave">
                    {p.papel}
                    {p.turmas > 0 && ` · ${p.turmas} ${p.turmas === 1 ? "turma" : "turmas"}`}
                  </p>
                </div>
                <Selo tom={p.situacao === "Convite enviado" ? "amarelo" : "verde"}>{p.situacao}</Selo>
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao className="h-fit">
          <h2 className="text-2xl font-semibold">Convidar professor</h2>
          <form className="mt-4 grid gap-4">
            <Campo id="convite-email" rotulo="E-mail do professor" tipo="email" valor="lucas.prof@exemplo.com" />
            <div className="grid gap-1.5">
              <label htmlFor="convite-turma" className="text-sm font-bold">
                Turma
              </label>
              <select id="convite-turma" className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4">
                <option>Infantil 4 · Manhã</option>
              </select>
            </div>
            <Botao href="#">Enviar convite</Botao>
            <p className="text-xs text-tinta-suave">O convite vale por 7 dias. O professor cria a própria senha.</p>
          </form>
        </Cartao>
      </div>
    </ShellApp>
  );
}
