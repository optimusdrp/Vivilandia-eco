"use client";

/** App da escola · tela 2: turmas sincronizadas com o Firestore (sem alunos identificados). */
import { useEffect, useState } from "react";
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { TURMAS, type Pilar } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  addSchoolClass,
  ensureSchoolWorkspace,
  subscribeSchoolClasses,
  updateClassProgress,
  type SchoolClassDoc,
} from "@/lib/firebase/services";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function TurmasEscola() {
  const { user, authReady } = useFirebase();
  const [classes, setClasses] = useState<SchoolClassDoc[] | null>(null);
  const [mostrandoForm, setMostrandoForm] = useState(false);
  const [nome, setNome] = useState("");
  const [faixa, setFaixa] = useState("4 anos");
  const [professora, setProfessora] = useState("Prof.ª Lúcia");
  const [criancas, setCriancas] = useState(18);
  const [pilar, setPilar] = useState<Pilar>("plantar");
  const [salvando, setSalvando] = useState(false);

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

  const lista = classes && classes.length > 0 ? classes : TURMAS.map((t, idx) => ({ id: `demo-${idx}`, schoolId: "demo", ownerId: "demo", ...t }));

  async function criarTurma(e: React.FormEvent) {
    e.preventDefault();
    if (!uid || !nome.trim()) return;
    setSalvando(true);
    try {
      await addSchoolClass(uid, { nome: nome.trim(), faixa, professora: professora.trim(), criancas, pilar });
      setNome("");
      setMostrandoForm(false);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola/turmas" usuario={USUARIO}>
      <BannerLoginApp accountType="escola" mensagem="Entre com Google para criar novas turmas e salvar o andamento no Firestore." />
      <TituloPagina
        titulo="Turmas"
        sub="As turmas não têm alunos identificados: só a quantidade e a faixa etária."
        acao={
          <button
            type="button"
            disabled={!uid}
            onClick={() => setMostrandoForm((v) => !v)}
            className="inline-flex min-h-11 items-center rounded-full bg-terra px-5 font-bold text-white hover:bg-terra-escura disabled:opacity-50"
          >
            {mostrandoForm ? "Cancelar" : "+ Nova turma"}
          </button>
        }
      />

      {mostrandoForm && uid && (
        <Cartao className="mb-6 bg-ceu/40">
          <h2 className="text-xl font-semibold">Cadastrar nova turma</h2>
          <form onSubmit={criarTurma} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Infantil 4 · Tarde"
              maxLength={80}
              required
              className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
            />
            <input
              value={faixa}
              onChange={(e) => setFaixa(e.target.value)}
              placeholder="Faixa etária"
              maxLength={30}
              required
              className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
            />
            <input
              value={professora}
              onChange={(e) => setProfessora(e.target.value)}
              placeholder="Professor(a)"
              maxLength={80}
              required
              className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
            />
            <input
              type="number"
              min={1}
              max={60}
              value={criancas}
              onChange={(e) => setCriancas(Number(e.target.value))}
              className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
            />
            <select value={pilar} onChange={(e) => setPilar(e.target.value as Pilar)} className="min-h-11 rounded-2xl border-2 border-areia bg-white px-3">
              <option value="plantar">🌱 Plantar</option>
              <option value="colher">🧺 Colher</option>
              <option value="cozinhar">🥗 Cozinhar</option>
            </select>
            <div className="sm:col-span-2 lg:col-span-5">
              <button
                type="submit"
                disabled={salvando}
                className="inline-flex min-h-11 items-center rounded-full bg-folha px-6 font-bold text-white hover:bg-folha-escura disabled:opacity-60"
              >
                {salvando ? "Salvando…" : "Salvar turma"}
              </button>
            </div>
          </form>
        </Cartao>
      )}

      <ul className="grid gap-5 md:grid-cols-2">
        {lista.map((t) => {
          const editavel = Boolean(uid && !t.id.startsWith("demo-"));
          return (
            <li key={t.id}>
              <Cartao>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-semibold">{t.nome}</h2>
                  <SeloPilar pilar={t.pilar} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Selo>👧 {t.criancas} crianças</Selo>
                  <Selo>{t.faixa}</Selo>
                  <Selo tom="azul">🧑‍🏫 {t.professora}</Selo>
                </div>
                <div className="mt-5">
                  <Progresso valor={t.progresso} rotulo="Projeto do bimestre" />
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Botao href="/prototipo/professor/plano" claro>
                    Planos de aula
                  </Botao>
                  {editavel && t.progresso < 100 && (
                    <button
                      type="button"
                      onClick={() => void updateClassProgress(uid!, t.id, Math.min(100, t.progresso + 10))}
                      className="inline-flex min-h-11 items-center rounded-full bg-folha px-5 text-sm font-bold text-white hover:bg-folha-escura"
                    >
                      +10% andamento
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
