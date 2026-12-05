"use client";

/**
 * Backoffice · tela 2: catálogo sincronizado com Firestore + filtro e busca.
 */
import { useEffect, useState } from "react";
import { AvisoBackoffice, TOM_SITUACAO } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { CATALOGO, type Situacao } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { subscribeCatalog, type CatalogItemDoc } from "@/lib/firebase/services";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };
const FILTROS: ("Todos" | Situacao)[] = ["Todos", "Rascunho", "Em revisão", "Agendado", "Publicado"];

export default function CatalogoBackoffice() {
  const { user, authReady, isAdmin } = useFirebase();
  const [catalogo, setCatalogo] = useState<CatalogItemDoc[] | null>(null);
  const [filtro, setFiltro] = useState<"Todos" | Situacao>("Todos");
  const [busca, setBusca] = useState("");

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setCatalogo(null);
      return;
    }
    return subscribeCatalog(isAdmin, setCatalogo);
  }, [authReady, uid, isAdmin]);

  const base =
    catalogo && catalogo.length > 0
      ? catalogo
      : CATALOGO.map((c) => ({
          id: c.id,
          code: c.id,
          titulo: c.titulo,
          tipo: c.tipo,
          pilar: c.pilar,
          faixa: "3 a 6 anos",
          tempo: "20 min",
          situacao: c.situacao,
          quando: c.quando,
          avisoSeguranca: "",
          authorId: "demo",
        }));

  const filtrados = base.filter((c) => {
    if (filtro !== "Todos" && c.situacao !== filtro) return false;
    if (busca.trim() && !`${c.code} ${c.titulo} ${c.tipo}`.toLowerCase().includes(busca.trim().toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/catalogo" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <BannerLoginApp mensagem="Entre com sua conta Google para visualizar e gerenciar o catálogo editorial no Firestore." />
      <TituloPagina titulo="Catálogo" sub="Receitas, atividades, jogos, livros, rádio e planos de aula" acao={<Botao href="/prototipo/backoffice/editor">+ Novo conteúdo</Botao>} />
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {FILTROS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFiltro(f)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${filtro === f ? "bg-folha text-white" : "bg-white text-tinta ring-1 ring-areia"}`}
          >
            {f}
          </button>
        ))}
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="🔎 Buscar no catálogo"
          aria-label="Buscar no catálogo"
          className="ml-auto min-h-10 min-w-52 rounded-full bg-white px-4 py-2 text-sm text-tinta ring-1 ring-areia focus:outline-none focus:ring-2 focus:ring-folha"
        />
      </div>
      <Cartao className="p-0 sm:p-0">
        <div className="hidden grid-cols-[90px_1.6fr_1fr_1fr_1fr] gap-4 border-b border-areia px-6 py-3 text-xs font-bold tracking-wide text-tinta-suave uppercase md:grid">
          <span>Código</span>
          <span>Título</span>
          <span>Tipo e pilar</span>
          <span>Situação</span>
          <span>Quando</span>
        </div>
        <ul className="divide-y divide-areia">
          {filtrados.map((c) => (
            <li key={c.id} className="grid gap-2 px-5 py-4 md:grid-cols-[90px_1.6fr_1fr_1fr_1fr] md:items-center md:gap-4 md:px-6">
              <span className="text-xs font-bold text-tinta-suave">{c.code}</span>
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
