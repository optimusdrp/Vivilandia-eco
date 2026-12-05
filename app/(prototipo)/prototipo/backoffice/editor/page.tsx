"use client";

/**
 * Backoffice · tela 3: editor de conteúdo sincronizado com Firestore (/catalog + /audit_logs).
 */
import { useState } from "react";
import { AvisoBackoffice, TOM_SITUACAO } from "@/components/prototipo/AvisoBackoffice";
import { MENU_BACKOFFICE } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, Selo } from "@/components/prototipo/ui";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { saveCatalogItem } from "@/lib/firebase/services";
import type { Pilar, Situacao } from "@/lib/prototipo/dados";

const USUARIO = { nome: "Vivi Pretz", detalhe: "Administradora", inicial: "V" };
const ETAPAS: Situacao[] = ["Rascunho", "Em revisão", "Agendado", "Publicado"];

export default function EditorBackoffice() {
  const { user, profile, isAdmin } = useFirebase();
  const [code, setCode] = useState("MAT-118");
  const [titulo, setTitulo] = useState("Salada arco-íris sem fogo");
  const [tipo, setTipo] = useState("Receita");
  const [pilar, setPilar] = useState<Pilar>("cozinhar");
  const [faixa, setFaixa] = useState("3 a 6 anos");
  const [tempo, setTempo] = useState("20 min");
  const [quando, setQuando] = useState("05/12/2026 08:00");
  const [avisoSeguranca, setAvisoSeguranca] = useState(
    "Para crianças pequenas, tomatinho inteiro pode causar engasgo: sempre em 4 pedaços.",
  );
  const [situacao, setSituacao] = useState<Situacao>("Em revisão");
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function salvarComSituacao(proximaSituacao: Situacao) {
    if (!user || !isAdmin) return;
    setSalvando(true);
    setFeedback("");
    try {
      await saveCatalogItem(user.uid, profile?.displayName ?? user.displayName ?? "Administradora", {
        code,
        titulo,
        tipo,
        pilar,
        faixa,
        tempo,
        situacao: proximaSituacao,
        quando: proximaSituacao === "Publicado" ? "publicado agora" : quando,
        avisoSeguranca,
      });
      setSituacao(proximaSituacao);
      setFeedback(`Conteúdo salvo no Firestore como "${proximaSituacao}" e registrado na auditoria.`);
    } finally {
      setSalvando(false);
    }
  }

  const idxAtual = ETAPAS.indexOf(situacao);

  return (
    <ShellApp app="Backoffice" itens={MENU_BACKOFFICE} ativo="/prototipo/backoffice/editor" usuario={USUARIO} aviso={<AvisoBackoffice />}>
      <BannerLoginApp mensagem="Entre com a conta administradora Google para salvar conteúdos editoriais no Firestore." />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold">{titulo || "Novo conteúdo"}</h1>
        <Selo tom={TOM_SITUACAO[situacao]}>{situacao}</Selo>
        <span className="text-sm text-tinta-suave">{code}</span>
      </div>

      <ol className="mb-6 grid grid-cols-2 gap-2 text-center text-xs font-bold sm:grid-cols-4">
        {ETAPAS.map((e, i) => (
          <li key={e} className={`rounded-full px-3 py-2 ${i < idxAtual ? "bg-broto/40 text-folha-escura" : i === idxAtual ? "bg-milho text-tinta" : "bg-white text-tinta-suave ring-1 ring-areia"}`}>
            {i + 1}. {e}
          </li>
        ))}
      </ol>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Cartao>
          <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
              <div className="grid gap-1.5">
                <label htmlFor="ed-code" className="text-sm font-bold">
                  Código
                </label>
                <input
                  id="ed-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  maxLength={20}
                  className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4"
                />
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="ed-titulo" className="text-sm font-bold">
                  Título
                </label>
                <input
                  id="ed-titulo"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  maxLength={120}
                  className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="grid gap-1.5">
                <label htmlFor="ed-tipo" className="text-sm font-bold">
                  Tipo
                </label>
                <select id="ed-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} className="min-h-12 rounded-2xl border-2 border-areia bg-white px-3">
                  <option value="Receita">Receita</option>
                  <option value="Livro-jogo">Livro-jogo</option>
                  <option value="Jogo">Jogo</option>
                  <option value="Rádio">Rádio</option>
                  <option value="Plano de aula">Plano de aula</option>
                </select>
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="ed-pilar" className="text-sm font-bold">
                  Pilar
                </label>
                <select id="ed-pilar" value={pilar} onChange={(e) => setPilar(e.target.value as Pilar)} className="min-h-12 rounded-2xl border-2 border-areia bg-white px-3">
                  <option value="plantar">Plantar</option>
                  <option value="colher">Colher</option>
                  <option value="cozinhar">Cozinhar</option>
                </select>
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="ed-faixa" className="text-sm font-bold">
                  Faixa etária
                </label>
                <input id="ed-faixa" value={faixa} onChange={(e) => setFaixa(e.target.value)} maxLength={40} className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4" />
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="ed-tempo" className="text-sm font-bold">
                  Tempo
                </label>
                <input id="ed-tempo" value={tempo} onChange={(e) => setTempo(e.target.value)} maxLength={30} className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4" />
              </div>
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="ed-seguranca" className="text-sm font-bold">
                Aviso de segurança
              </label>
              <textarea
                id="ed-seguranca"
                rows={2}
                value={avisoSeguranca}
                onChange={(e) => setAvisoSeguranca(e.target.value)}
                maxLength={300}
                className="rounded-2xl border-2 border-areia bg-milho/20 p-3 text-sm"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="ed-agenda" className="text-sm font-bold">
                Publicar em / nota
              </label>
              <input id="ed-agenda" value={quando} onChange={(e) => setQuando(e.target.value)} maxLength={80} className="min-h-12 rounded-2xl border-2 border-areia bg-white px-4" />
            </div>
            {feedback && (
              <p role="status" className="rounded-2xl bg-broto/25 p-3 text-sm font-bold text-folha-escura">
                {feedback}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!isAdmin || salvando}
                onClick={() => void salvarComSituacao("Publicado")}
                className="inline-flex min-h-11 items-center rounded-full bg-folha px-5 font-bold text-white hover:bg-folha-escura disabled:opacity-50"
              >
                {salvando ? "Salvando…" : "Publicar agora"}
              </button>
              <button
                type="button"
                disabled={!isAdmin || salvando}
                onClick={() => void salvarComSituacao("Agendado")}
                className="inline-flex min-h-11 items-center rounded-full bg-terra px-5 font-bold text-white hover:bg-terra-escura disabled:opacity-50"
              >
                Aprovar e agendar
              </button>
              <button
                type="button"
                disabled={!isAdmin || salvando}
                onClick={() => void salvarComSituacao("Rascunho")}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-folha px-5 font-bold text-folha-escura hover:bg-folha/10 disabled:opacity-50"
              >
                Salvar rascunho
              </button>
            </div>
          </form>
        </Cartao>

        <div>
          <p className="mb-3 text-sm font-bold text-tinta-suave">Prévia no celular da família</p>
          <div className="mx-auto w-full max-w-[300px] rounded-[2.5rem] bg-tinta p-3 shadow-xl">
            <div className="overflow-hidden rounded-[2rem] bg-creme">
              <div className="grid aspect-[4/3] place-items-center bg-ceu text-7xl" aria-hidden="true">
                {pilar === "plantar" ? "🌱" : pilar === "colher" ? "🧺" : "🥗"}
              </div>
              <div className="grid gap-2 p-4">
                <p className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-folha-escura">{titulo}</p>
                <p className="text-xs text-tinta-suave">
                  {tempo} · {faixa} · {tipo}
                </p>
                <span className="w-fit rounded-full bg-broto/40 px-3 py-1 text-xs font-bold">A criança faz</span>
                <p className="text-xs text-tinta-suave">{avisoSeguranca}</p>
                <span className="mt-2 rounded-full bg-terra py-2 text-center text-sm font-bold text-white">Começar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ShellApp>
  );
}
