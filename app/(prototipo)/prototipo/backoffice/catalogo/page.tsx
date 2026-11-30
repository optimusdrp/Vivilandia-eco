/**
 * Backoffice · tela 2: catálogo.
 * Todo item novo nasce rascunho; publicação pode ser agendada. No celular a tabela vira cartões.
 */
import { AvisoBackoffice, TOM_SITUACAO } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { CATALOGO } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function CatalogoBackoffice() {
  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/catalogo" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <TituloPagina titulo="Catálogo" sub="Receitas, atividades, jogos, livros, rádio e planos de aula" acao={<Botao href="/prototipo/backoffice/editor">+ Novo conteúdo</Botao>} />
      <div className="mb-5 flex flex-wrap gap-2">
        {["Todos", "Rascunho", "Em revisão", "Agendado", "Publicado"].map((f, i) => (
          <span key={f} className={`rounded-full px-4 py-2 text-sm font-bold ${i === 0 ? "bg-folha text-white" : "bg-white text-tinta ring-1 ring-areia"}`}>
            {f}
          </span>
        ))}
        <span className="ml-auto min-h-10 min-w-48 rounded-full bg-white px-4 py-2 text-sm text-tinta-suave ring-1 ring-areia">🔎 Buscar no catálogo</span>
      </div>
      <Cartao className="p-0 sm:p-0">
        {/* Cabeçalho da tabela: só no computador */}
        <div className="hidden grid-cols-[90px_1.6fr_1fr_1fr_1fr] gap-4 border-b border-areia px-6 py-3 text-xs font-bold tracking-wide text-tinta-suave uppercase md:grid">
          <span>Código</span>
          <span>Título</span>
          <span>Tipo e pilar</span>
          <span>Situação</span>
          <span>Quando</span>
        </div>
        <ul className="divide-y divide-areia">
          {CATALOGO.map((c) => (
            <li key={c.id} className="grid gap-2 px-5 py-4 md:grid-cols-[90px_1.6fr_1fr_1fr_1fr] md:items-center md:gap-4 md:px-6">
              <span className="text-xs font-bold text-tinta-suave">{c.id}</span>
              <span className="font-bold">{c.titulo}</span>
              <span className="flex flex-wrap items-center gap-2 text-sm">
                {c.tipo} <SeloPilar pilar={c.pilar} />
              </span>
              <span>
                <Selo tom={TOM_SITUACAO[c.situacao]}>{c.situacao}</Selo>
              </span>
              <span className="text-sm text-tinta-suave">{c.quando}</span>
            </li>
          ))}
        </ul>
      </Cartao>
    </ShellApp>
  );
}
