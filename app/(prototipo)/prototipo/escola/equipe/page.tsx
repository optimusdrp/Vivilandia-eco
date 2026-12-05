"use client";

/** App da escola · tela 3: equipe e convites persistidos no Firestore. */
import { useEffect, useState } from "react";
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, Selo, TituloPagina } from "@/components/prototipo/ui";
import { EQUIPE } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  ensureSchoolWorkspace,
  inviteSchoolStaff,
  subscribeSchoolStaff,
  type SchoolStaffDoc,
} from "@/lib/firebase/services";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function EquipeEscola() {
  const { user, authReady } = useFirebase();
  const [staff, setStaff] = useState<SchoolStaffDoc[] | null>(null);
  const [emailConvite, setEmailConvite] = useState("");
  const [papel, setPapel] = useState("Professor(a)");
  const [enviando, setEnviando] = useState(false);
  const [confirmacao, setConfirmacao] = useState("");

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setStaff(null);
      return;
    }
    let active = true;
    let unsub: (() => void) | undefined;
    void ensureSchoolWorkspace(uid).then(() => {
      if (!active) return;
      unsub = subscribeSchoolStaff(uid, setStaff);
    });
    return () => {
      active = false;
      unsub?.();
    };
  }, [authReady, uid]);

  const lista = staff && staff.length > 0 ? staff : EQUIPE.map((p, idx) => ({
    id: `demo-${idx}`,
    schoolId: "demo",
    ownerId: "demo",
    nome: p.nome,
    papel: p.papel,
    turmas: p.turmas,
    situacao: (p.situacao === "Convite enviado" ? "Convite enviado" : p.situacao === "Ativo" ? "Ativo" : "Ativa") as "Ativa" | "Ativo" | "Convite enviado",
  }));

  async function enviarConvite(e: React.FormEvent) {
    e.preventDefault();
    if (!uid || !emailConvite.trim()) return;
    setEnviando(true);
    setConfirmacao("");
    try {
      await inviteSchoolStaff(uid, emailConvite.trim(), papel);
      setEmailConvite("");
      setConfirmacao("Convite registrado no Firestore!");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola/equipe" usuario={USUARIO}>
      <BannerLoginApp accountType="escola" mensagem="Entre com Google para registrar convites da equipe pedagógica no Firestore." />
      <TituloPagina titulo="Equipe" sub="Professores entram por convite da coordenação." />
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Cartao>
          <ul className="divide-y divide-areia">
            {lista.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-4 py-4">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-areia font-bold">
                  {(p.nome[0] ?? "P").toUpperCase()}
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
          <form onSubmit={enviarConvite} className="mt-4 grid gap-4">
            <div className="grid gap-1.5">
              <label htmlFor="convite-email" className="text-sm font-bold">
                E-mail ou nome do professor
              </label>
              <input
                id="convite-email"
                value={emailConvite}
                onChange={(e) => setEmailConvite(e.target.value)}
                placeholder="lucas.prof@escola.com"
                maxLength={80}
                required
                className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="convite-papel" className="text-sm font-bold">
                Função
              </label>
              <select
                id="convite-papel"
                value={papel}
                onChange={(e) => setPapel(e.target.value)}
                className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4"
              >
                <option value="Professor(a)">Professor(a)</option>
                <option value="Coordenação">Coordenação</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={!uid || enviando}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-terra px-5 font-bold text-white hover:bg-terra-escura disabled:opacity-50"
            >
              {enviando ? "Enviando…" : "Enviar convite"}
            </button>
            {confirmacao && <p className="text-xs font-bold text-folha">{confirmacao}</p>}
            <p className="text-xs text-tinta-suave">O convite vale por 7 dias. O professor entra com sua conta Google.</p>
          </form>
        </Cartao>
      </div>
    </ShellApp>
  );
}
