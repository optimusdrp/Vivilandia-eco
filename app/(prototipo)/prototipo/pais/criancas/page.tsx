/**
 * App dos pais · tela 3: perfis das crianças, tempo de tela e privacidade.
 * Só apelido e faixa etária (LGPD art. 14); controles do responsável.
 */
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, TituloPagina } from "@/components/prototipo/ui";
import { CRIANCAS, RESPONSAVEL } from "@/lib/prototipo/dados";

function Interruptor({ ligado, rotulo, detalhe }: { ligado: boolean; rotulo: string; detalhe: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-bold">{rotulo}</p>
        <p className="text-sm text-tinta-suave">{detalhe}</p>
      </div>
      <span role="switch" aria-checked={ligado} aria-label={rotulo} className={`relative h-8 w-14 shrink-0 rounded-full ${ligado ? "bg-folha" : "bg-areia"}`}>
        <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-all ${ligado ? "left-7" : "left-1"}`} />
      </span>
    </div>
  );
}

export default function CriancasPais() {
  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/criancas" usuario={{ nome: RESPONSAVEL.nome, detalhe: RESPONSAVEL.plano, inicial: "M" }}>
      <TituloPagina titulo="Crianças e privacidade" sub="Você decide o tempo de tela e o que a Vivilândia guarda." acao={<Botao href="#">+ Adicionar criança</Botao>} />

      <div className="grid gap-5 lg:grid-cols-2">
        {CRIANCAS.map((c) => (
          <Cartao key={c.apelido}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className={`grid size-16 place-items-center rounded-full text-4xl ${c.cor}`}>
                {c.avatar}
              </span>
              <div className="flex-1">
                <p className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</p>
                <p className="text-sm text-tinta-suave">{c.faixa} · apelido escolhido pela família</p>
              </div>
              <span className="text-sm font-bold text-terra underline">Editar</span>
            </div>
            <div className="mt-4 divide-y divide-areia">
              <div className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-bold">Tempo de tela por dia</p>
                  <p className="text-sm text-tinta-suave">Ao acabar, aparece a &quot;Hora de pausar&quot;.</p>
                </div>
                <span className="rounded-full bg-areia px-4 py-2 font-bold">{c.limite} min</span>
              </div>
              <Interruptor ligado rotulo="Histórias com narração" detalhe="Áudio liga sozinho nas instruções." />
              <Interruptor ligado={false} rotulo="Rádio da Vivi" detalhe="Canções e histórias para ouvir." />
            </div>
          </Cartao>
        ))}
      </div>

      <Cartao className="mt-8">
        <h2 className="text-2xl font-semibold">O que guardamos</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["✅", "Apelido e faixa etária", "para escolher atividades da idade certa"],
            ["✅", "Atividades concluídas", "para mostrar a semana para você"],
            ["🚫", "Nome, foto, voz ou escola", "nunca pedimos"],
          ].map(([e, t, d]) => (
            <li key={t} className="rounded-2xl bg-areia/50 p-4">
              <p className="font-bold">
                <span aria-hidden="true">{e}</span> {t}
              </p>
              <p className="text-sm text-tinta-suave">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Botao href="#" claro>
            Baixar meus dados
          </Botao>
          <Botao href="#" claro>
            Apagar o perfil de uma criança
          </Botao>
        </div>
      </Cartao>
    </ShellApp>
  );
}
