"use client";

/** Backoffice · tela 1: painel da equipe sincronizado com Firestore (/catalog e /audit_logs). */
import { useEffect, useState } from "react";
import Link from "next/link";
import { AvisoBackoffice, TOM_SITUACAO } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Indicador, Selo, TituloPagina } from "@/components/prototipo/ui";
import { CATALOGO, REGISTRO } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  seedInitialCatalogForAdmin,
  subscribeAuditLogs,
  subscribeCatalog,
  type AuditLogDoc,
  type CatalogItemDoc,
} from "@/lib/firebase/services";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function PainelBackoffice() {
  const { user, profile, authReady, isAdmin } = useFirebase();
  const [catalogo, setCatalogo] = useState<CatalogItemDoc[] | null>(null);
  const [logs, setLogs] = useState<AuditLogDoc[] | null>(null);
  const [seeding, setSeeding] = useState(false);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setCatalogo(null);
      setLogs(null);
      return;
    }
    const unsubCat = subscribeCatalog(isAdmin, setCatalogo);
    const unsubLogs = isAdmin ? subscribeAuditLogs(setLogs) : () => {};
    return () => {
      unsubCat();
      unsubLogs();
    };
  }, [authReady, uid, isAdmin]);

  const listaCatalogo =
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

  const conta = (s: string) => listaCatalogo.filter((c) => c.situacao === s).length;
  const nomeAdmin = profile?.displayName ?? user?.displayName ?? USUARIO.nome;

  async function inicializarCatalogo() {
    if (!uid || !isAdmin) return;
    setSeeding(true);
    try {
      await seedInitialCatalogForAdmin(uid, nomeAdmin);
    } finally {
      setSeeding(false);
    }
  }

  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <BannerLoginApp mensagem="Entre com a conta administradora Google para gerenciar o catálogo e o registro de ações no Firestore." />
      {user && !isAdmin && (
        <div className="mb-6 rounded-2xl bg-milho/30 p-4 text-sm font-semibold text-tinta">
          Você está conectado como usuário comum (visualização somente de itens publicados). Para editar o catálogo, entre com uma conta administradora.
        </div>
      )}
      <TituloPagina
        titulo={`Bom dia, ${nomeAdmin.split(" ")[0]}`}
        sub="O que precisa da sua atenção hoje"
        acao={
          <div className="flex flex-wrap gap-2">
            {isAdmin && catalogo && catalogo.length === 0 && (
              <button
                type="button"
                disabled={seeding}
                onClick={() => void inicializarCatalogo()}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-folha px-5 text-sm font-bold text-folha-escura hover:bg-folha/10 disabled:opacity-60"
              >
                {seeding ? "Carregando…" : "Carregar catálogo inicial"}
              </button>
            )}
            <Botao href="/prototipo/backoffice/editor">+ Novo conteúdo</Botao>
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador emoji="📝" valor={String(conta("Rascunho"))} rotulo="rascunhos" />
        <Indicador emoji="👀" valor={String(conta("Em revisão"))} rotulo="esperando revisão" />
        <Indicador emoji="⏰" valor={String(conta("Agendado"))} rotulo="publicações agendadas" />
        <Indicador emoji="✅" valor={String(conta("Publicado"))} rotulo="itens publicados" />
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Fila de revisão e agenda</h2>
            <Link href="/prototipo/backoffice/catalogo" className="text-sm font-bold text-terra">
              Ver catálogo →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-areia">
            {listaCatalogo
              .filter((c) => c.situacao !== "Publicado")
              .map((c) => (
                <li key={c.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="w-20 text-xs font-bold text-tinta-suave">{c.code}</span>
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
            {logs && logs.length > 0
              ? logs.slice(0, 5).map((r) => (
                  <li key={r.id}>
                    <p>
                      <b>{r.quem}</b> · {r.acao.toLowerCase()} <b>{r.item}</b>
                    </p>
                    <p className="text-xs text-tinta-suave">
                      {r.createdAt ? r.createdAt.toDate().toLocaleString("pt-BR") : "agora"}
                    </p>
                  </li>
                ))
              : REGISTRO.slice(0, 4).map((r) => (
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
