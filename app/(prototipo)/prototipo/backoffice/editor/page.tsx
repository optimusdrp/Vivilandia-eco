/**
 * Backoffice · tela 3: editor de conteúdo com prévia no celular e agendamento.
 * Fluxo: rascunho → revisão → agendado/publicado. O livro-jogo só aparece com o item do catálogo publicado.
 */
import { AvisoBackoffice } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Campo, Cartao, Selo } from "@/components/prototipo/ui";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function EditorBackoffice() {
  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/editor" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold">Salada arco-íris sem fogo</h1>
        <Selo tom="amarelo">Em revisão</Selo>
        <span className="text-sm text-tinta-suave">MAT-118 · versão 4 · salvo há 1 min</span>
      </div>

      {/* Etapas do fluxo editorial */}
      <ol className="mb-6 grid grid-cols-2 gap-2 text-center text-xs font-bold sm:grid-cols-4">
        {["Rascunho", "Revisão", "Agendado", "Publicado"].map((e, i) => (
          <li key={e} className={`rounded-full px-3 py-2 ${i < 1 ? "bg-broto/40 text-folha-escura" : i === 1 ? "bg-milho text-tinta" : "bg-white text-tinta-suave ring-1 ring-areia"}`}>
            {i + 1}. {e}
          </li>
        ))}
      </ol>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Cartao>
          <form className="grid gap-4">
            <Campo id="titulo" rotulo="Título" valor="Salada arco-íris sem fogo" />
            <div className="grid gap-4 sm:grid-cols-3">
              <Campo id="faixa" rotulo="Faixa etária" valor="3 a 6 anos" />
              <Campo id="tempo" rotulo="Tempo" valor="20 min" />
              <Campo id="porcoes" rotulo="Porções" valor="2" />
            </div>
            <div className="grid gap-2">
              <p className="text-sm font-bold">Passos</p>
              {[
                ["A criança faz", "Lavar as folhas de alface e os tomatinhos."],
                ["Só o adulto", "Cortar os tomatinhos em 4 pedaços."],
                ["A criança faz", "Rasgar as folhas com as mãos."],
              ].map(([q, t], i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl border-2 border-areia p-3">
                  <span className="cursor-grab text-tinta-suave" aria-hidden="true">
                    ⠿
                  </span>
                  <Selo tom={q === "Só o adulto" ? "terra" : "verde"}>{q}</Selo>
                  <span className="flex-1 text-sm">{t}</span>
                  <span aria-hidden="true">🔊</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-milho/30 p-3 text-sm">
              ⚠️ <b>Aviso de segurança:</b> para crianças pequenas, tomatinho inteiro pode causar engasgo: sempre em 4 pedaços.
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo id="agenda" rotulo="Publicar em" valor="05/12/2026 08:00" dica="Fica escondido para as famílias até essa data." />
              <div className="grid gap-1.5">
                <span className="text-sm font-bold">Narração</span>
                <span className="flex min-h-12 items-center gap-2 rounded-2xl border-2 border-areia px-4 text-sm">🎙️ narracao-mat118.mp3 · 0:48</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Botao href="#">Aprovar e agendar</Botao>
              <Botao href="#" claro>
                Devolver para o rascunho
              </Botao>
            </div>
          </form>
        </Cartao>

        {/* Prévia como a família vai ver no celular */}
        <div>
          <p className="mb-3 text-sm font-bold text-tinta-suave">Prévia no celular da família</p>
          <div className="mx-auto w-full max-w-[300px] rounded-[2.5rem] bg-tinta p-3 shadow-xl">
            <div className="overflow-hidden rounded-[2rem] bg-creme">
              <div className="grid aspect-[4/3] place-items-center bg-ceu text-7xl" aria-hidden="true">
                🥗
              </div>
              <div className="grid gap-2 p-4">
                <p className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura">Salada arco-íris sem fogo</p>
                <p className="text-xs text-tinta-suave">20 min · 3 a 6 anos · sem fogo</p>
                <span className="w-fit rounded-full bg-broto/40 px-3 py-1 text-xs font-bold">A criança faz</span>
                <p className="text-sm">Lavar as folhas de alface e os tomatinhos.</p>
                <span className="mt-2 rounded-full bg-terra py-2 text-center text-sm font-bold text-white">Começar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ShellApp>
  );
}
