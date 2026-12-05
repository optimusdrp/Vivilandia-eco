"use client";

/** App do professor · tela 1: minhas turmas sincronizadas com o Firestore e a aula de hoje. */
import { useEffect, useState } from "react";
import { MENU_PROFESSOR } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { PLANO_AULA, TURMAS } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  ensureSchoolWorkspace,
  subscribeSchoolClasses,
  updateClassProgress,
  type SchoolClassDoc,
} from "@/lib/firebase/services";

const USUARIO = { nome: "Lúcia Andrade", detalhe: "Professora · 2 turmas", inicial: "L" };

export default function InicioProfessor() {
  const { user, profile, authReady } = useFirebase();
  const [classes, setClasses] = useState<SchoolClassDoc[] | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setClasses(null);
      return;
    }
    let active = true;
    let unsub: (() => void) | undefined;
    void ensureSchoolWorkspace(uid).then(() => {
      if (!active) return;
      unsub = subscribeSchoolClasses(uid, setClasses);
    });
    return () => {
      active = false;
      unsub?.();
    };
  }, [authReady, uid]);

  const minhas = (classes && classes.length > 0
    ? classes
    : TURMAS.filter((t) => t.professora === "Prof.ª Lúcia").map((t, idx) => ({ id: `demo-${idx}`, schoolId: "demo", ownerId: "demo", ...t }))
  );

  const nomeProf = (profile?.displayName ?? user?.displayName ?? USUARIO.nome).split(" ")[0];

  return (
    <ShellApp app="App do professor" itens={MENU_PROFESSOR} ativo="/prototipo/professor" usuario={USUARIO}>
      <BannerLoginApp accountType="professor" mensagem="Entre com Google para acompanhar e registrar o andamento das suas turmas no Firestore." />
      <TituloPagina titulo={`Bom dia, ${nomeProf}! ☀️`} sub="Quinta-feira, 3 de dezembro" />

      <Cartao className="bg-gradient-to-br from-white to-ceu/60">
        <div className="flex flex-wrap gap-2">
          <Selo tom="terra">Hoje · 9h · Infantil 3 · Manhã</Selo>
          <SeloPilar pilar={PLANO_AULA.pilar} />
          <Selo>{PLANO_AULA.duracao}</Selo>
        </div>
        <h2 className="mt-4 text-3xl font-semibold">{PLANO_AULA.titulo}</h2>
        <p className="mt-2 text-tinta-suave">Encontro 1 de 2 · materiais: {PLANO_AULA.materiais.slice(0, 3).join(", ").toLowerCase()}…</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Botao href="/prototipo/professor/plano">Abrir o plano</Botao>
          <Botao href="/prototipo/professor/projetor" claro>
            📽️ Modo projetor
          </Botao>
        </div>
      </Cartao>

      <h2 className="mt-10 mb-4 text-2xl font-semibold">Minhas turmas</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {minhas.map((t) => {
          const editavel = Boolean(uid && !t.id.startsWith("demo-"));
          return (
            <li key={t.id}>
              <Cartao>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold">{t.nome}</h3>
                  <SeloPilar pilar={t.pilar} />
                </div>
                <p className="mt-1 text-sm text-tinta-suave">
                  {t.criancas} crianças · {t.faixa}
                </p>
                <div className="mt-4">
                  <Progresso valor={t.progresso} rotulo="Andamento do bimestre" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Botao href="/prototipo/professor/plano" claro>
                    📝 Planos
                  </Botao>
                  {editavel && t.progresso < 100 && (
                    <button
                      type="button"
                      onClick={() => void updateClassProgress(uid!, t.id, Math.min(100, t.progresso + 10))}
                      className="inline-flex min-h-11 items-center rounded-full bg-folha px-4 text-sm font-bold text-white hover:bg-folha-escura"
                    >
                      ✓ Registrar aula (+10%)
                    </button>
                  )}
                </div>
              </Cartao>
            </li>
          );
        })}
      </ul>
    </ShellApp>
  );
}
