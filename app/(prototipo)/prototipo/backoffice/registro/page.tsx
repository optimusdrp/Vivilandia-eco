"use client";

/** Backoffice · tela 4: registro imutável de ações no Firestore (/audit_logs). */
import { useEffect, useState } from "react";
import { AvisoBackoffice } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, TituloPagina } from "@/components/prototipo/ui";
import { REGISTRO } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { subscribeAuditLogs, type AuditLogDoc } from "@/lib/firebase/services";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };

export default function RegistroBackoffice() {
  const { user, authReady, isAdmin } = useFirebase();
  const [logs, setLogs] = useState<AuditLogDoc[] | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid || !isAdmin) {
      setLogs(null);
      return;
    }
    return subscribeAuditLogs(setLogs);
  }, [authReady, uid, isAdmin]);

  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/registro" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <BannerLoginApp mensagem="Entre com a conta administradora Google para consultar o registro imutável no Firestore." />
      <TituloPagina titulo="Registro de ações" sub="Guarda a ação e o item. O conteúdo e os dados pessoais nunca entram aqui." />
      <Cartao>
        <ol className="relative grid gap-6 border-l-2 border-areia pl-6">
          {logs && logs.length > 0
            ? logs.map((r) => (
                <li key={r.id} className="relative">
                  <span className="absolute top-1 -left-[33px] size-4 rounded-full border-4 border-white bg-folha" aria-hidden="true" />
                  <p className="text-xs font-bold text-tinta-suave">
                    {r.createdAt ? r.createdAt.toDate().toLocaleString("pt-BR") : "agora"}
                  </p>
                  <p className="mt-1 text-lg">
                    <b>{r.quem}</b> · {r.acao} · <span className="rounded-lg bg-areia px-2 py-0.5 font-bold">{r.item}</span>
                  </p>
                </li>
              ))
            : REGISTRO.map((r) => (
                <li key={r.quando + r.item} className="relative">
                  <span className="absolute top-1 -left-[33px] size-4 rounded-full border-4 border-white bg-folha" aria-hidden="true" />
                  <p className="text-xs font-bold text-tinta-suave">{r.quando}</p>
                  <p className="mt-1 text-lg">
                    <b>{r.quem}</b> · {r.acao} · <span className="rounded-lg bg-areia px-2 py-0.5 font-bold">{r.item}</span>
                  </p>
                </li>
              ))}
        </ol>
      </Cartao>
    </ShellApp>
  );
}
