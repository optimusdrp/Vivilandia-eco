/** Backoffice · tela 1: painel da equipe. */
import { AvisoBackoffice, TOM_SITUACAO } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Indicador, Selo, TituloPagina } from "@/components/prototipo/ui";
import { CATALOGO, REGISTRO } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function PainelBackoffice() {
  const conta = (s: string) => CATALOGO.filter((c) => c.situacao === s).length;
  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <TituloPagina titulo="Bom dia, Vivi" sub="O que precisa da sua atenção hoje" acao={<Botao href="/prototipo/backoffice/editor">+ Novo conteúdo</Botao>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador emoji="📝" valor={String(conta("Rascunho"))} rotulo="rascunhos" />
        <Indicador emoji="👀" valor={String(conta("Em revisão"))} rotulo="esperando revisão" />
        <Indicador emoji="⏰" valor={String(conta("Agendado"))} rotulo="publicações agendadas" />
        <Indicador emoji="📨" valor="128" rotulo="pessoas na lista de acesso" />
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Fila de revisão e agenda</h2>
            <span className="text-sm font-bold text-terra">Ver catálogo →</span>
          </div>
          <ul className="mt-4 divide-y divide-areia">
            {CATALOGO.filter((c) => c.situacao !== "Publicado").map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className="w-20 text-xs font-bold text-tinta-suave">{c.id}</span>
                <span className="min-w-0 flex-1 font-bold">{c.titulo}</span>
                <Selo tom={TOM_SITUACAO[c.situacao]}>{c.situacao}</Selo>
                <span className="w-full text-xs text-tinta-suave sm:w-auto">{c.quando}</span>
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao>
          <h2 className="text-2xl font-semibold">Últimas ações</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {REGISTRO.slice(0, 4).map((r) => (
              <li key={r.quando + r.item}>
                <p>
                  <b>{r.quem}</b> · {r.acao.toLowerCase()} <b>{r.item}</b>
                </p>
                <p className="text-xs text-tinta-suave">{r.quando}</p>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </ShellApp>
  );
}
