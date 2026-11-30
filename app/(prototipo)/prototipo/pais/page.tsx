/** App dos pais · tela 1: painel da semana. */
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, SeloPilar } from "@/components/prototipo/ui";
import { CRIANCAS, RESPONSAVEL, SEMANA } from "@/lib/prototipo/dados";

export default function PainelPais() {
  const proxima = SEMANA.find((a) => !a.feito)!;
  const feitas = SEMANA.filter((a) => a.feito).length;
  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais" usuario={{ nome: RESPONSAVEL.nome, detalhe: RESPONSAVEL.plano, inicial: "M" }}>
      <h1 className="text-3xl font-semibold sm:text-4xl">Olá, {RESPONSAVEL.nome}! 🌿</h1>
      <p className="mt-1 mb-6 text-tinta-suave">Esta semana o tema é a horta de janela.</p>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Próxima atividade em destaque */}
        <Cartao className="bg-gradient-to-br from-white to-[#fdf0e6]">
          <div className="flex flex-wrap items-center gap-2">
            <Selo tom="terra">Próxima atividade · {proxima.dia}</Selo>
            <SeloPilar pilar={proxima.pilar} />
            {proxima.juntos && <Selo tom="azul">👐 Para fazer juntos</Selo>}
          </div>
          <h2 className="mt-4 text-3xl font-semibold">{proxima.titulo}</h2>
          <p className="mt-2 text-tinta-suave">
            {proxima.tempo} · sem fogo · a criança lava, rasga as folhas e monta o arco-íris; o adulto corta os tomatinhos em 4 pedaços.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Botao href="/prototipo/crianca/atividade">Começar com a criança</Botao>
            <Botao href="/prototipo/pais/atividades" claro>
              Ver a semana
            </Botao>
          </div>
        </Cartao>

        {/* Lembrete da horta */}
        <Cartao className="bg-ceu/60">
          <p className="text-sm font-bold uppercase tracking-wide text-folha">Lembrete da horta</p>
          <p className="mt-3 text-5xl" aria-hidden="true">
            💧🌱
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Hoje é dia de regar o rabanete</h2>
          <p className="mt-1 text-sm text-tinta-suave">Semeado na segunda. Na horta de verdade, fica pronto em 25 a 30 dias.</p>
        </Cartao>
      </div>

      <h2 className="mt-10 mb-4 text-2xl font-semibold">As crianças</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {CRIANCAS.map((c) => (
          <Cartao key={c.apelido}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className={`grid size-16 place-items-center rounded-full text-4xl ${c.cor}`}>
                {c.avatar}
              </span>
              <div>
                <p className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</p>
                <p className="text-sm text-tinta-suave">{c.faixa}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4">
              <Progresso valor={Math.round((c.semana / SEMANA.length) * 100)} rotulo={`${c.semana} de ${SEMANA.length} atividades da semana`} />
              <Progresso valor={Math.round((c.minutosHoje / c.limite) * 100)} rotulo={`Tela hoje: ${c.minutosHoje} de ${c.limite} min`} />
            </div>
            <p className="mt-4 rounded-2xl bg-areia/60 p-3 text-sm">
              <b>Descoberta da semana:</b> {c.apelido} reconheceu 4 cores na feira. 🎨
            </p>
          </Cartao>
        ))}
      </div>

      <Cartao className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-bold">
            Semana da família: {feitas} de {SEMANA.length} atividades
          </p>
          <p className="text-sm text-tinta-suave">Sem pontos nem ranking: o que importa é o tempo junto.</p>
        </div>
        <Botao href="/prototipo/pais/atividades" claro>
          Planejar a semana
        </Botao>
      </Cartao>
    </ShellApp>
  );
}
