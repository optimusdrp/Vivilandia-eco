"use client";

/**
 * App dos pais · tela 3: perfis das crianças, tempo de tela e privacidade (Firestore CRUD).
 * Só apelido e faixa etária (LGPD art. 14); controles do responsável.
 */
import { useEffect, useState } from "react";
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, TituloPagina } from "@/components/prototipo/ui";
import { CRIANCAS, RESPONSAVEL } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  addChildProfile,
  deleteChildProfile,
  subscribeChildren,
  updateChildProfile,
  type ChildProfileDoc,
} from "@/lib/firebase/services";

const AVATARES = [
  { emoji: "🌻", cor: "bg-milho/40" },
  { emoji: "🍅", cor: "bg-[#fbd3c4]" },
  { emoji: "🥕", cor: "bg-[#fde2c4]" },
  { emoji: "🌱", cor: "bg-broto/40" },
  { emoji: "🍓", cor: "bg-[#f6d0dc]" },
];

function Interruptor({
  ligado,
  rotulo,
  detalhe,
  disabled,
  onToggle,
}: {
  ligado: boolean;
  rotulo: string;
  detalhe: string;
  disabled?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-bold">{rotulo}</p>
        <p className="text-sm text-tinta-suave">{detalhe}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-label={rotulo}
        disabled={disabled}
        onClick={onToggle}
        className={`relative h-8 w-14 shrink-0 rounded-full transition-colors disabled:opacity-50 ${ligado ? "bg-folha" : "bg-areia"}`}
      >
        <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-all ${ligado ? "left-7" : "left-1"}`} />
      </button>
    </div>
  );
}

export default function CriancasPais() {
  const { user, profile, authReady } = useFirebase();
  const [children, setChildren] = useState<ChildProfileDoc[] | null>(null);
  const [mostrandoForm, setMostrandoForm] = useState(false);
  const [apelido, setApelido] = useState("");
  const [faixa, setFaixa] = useState("4 a 5 anos");
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [limiteMinutos, setLimiteMinutos] = useState(25);
  const [salvando, setSalvando] = useState(false);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setChildren(null);
      return;
    }
    return subscribeChildren(uid, setChildren);
  }, [authReady, uid]);

  const lista = children ?? CRIANCAS.map((c, idx) => ({
    id: `demo-${idx}`,
    ownerId: "demo",
    apelido: c.apelido,
    faixa: c.faixa,
    avatar: c.avatar,
    cor: c.cor,
    limiteMinutos: c.limite,
    minutosHoje: c.minutosHoje,
    narracaoAtiva: true,
    radioAtiva: idx === 0,
    etapasHorta: c.semana,
  }));

  async function criarCrianca(e: React.FormEvent) {
    e.preventDefault();
    if (!uid || !apelido.trim()) return;
    setSalvando(true);
    try {
      const escolhido = AVATARES[avatarIdx] ?? AVATARES[0]!;
      await addChildProfile(uid, {
        apelido: apelido.trim(),
        faixa,
        avatar: escolhido.emoji,
        cor: escolhido.cor,
        limiteMinutos,
      });
      setApelido("");
      setMostrandoForm(false);
    } finally {
      setSalvando(false);
    }
  }

  function baixarMeusDados() {
    const payload = {
      conta: profile ?? { nome: user?.displayName, email: user?.email },
      criancas: lista.map(({ apelido: a, faixa: f, limiteMinutos: l, etapasHorta: e }) => ({
        apelido: a,
        faixa: f,
        limiteMinutos: l,
        etapasHorta: e,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vivilandia-meus-dados.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  const nomeAdulto = profile?.displayName ?? user?.displayName ?? RESPONSAVEL.nome;

  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/criancas" usuario={{ nome: nomeAdulto, detalhe: profile?.planName ?? RESPONSAVEL.plano, inicial: nomeAdulto[0] ?? "M" }}>
      <BannerLoginApp mensagem="Entre com Google para adicionar, editar ou remover perfis de crianças no Firestore." />
      <TituloPagina
        titulo="Crianças e privacidade"
        sub="Você decide o tempo de tela e o que a Vivilândia guarda."
        acao={
          <button
            type="button"
            disabled={!uid}
            onClick={() => setMostrandoForm((v) => !v)}
            className="inline-flex min-h-11 items-center rounded-full bg-terra px-5 font-bold text-white hover:bg-terra-escura disabled:opacity-50"
          >
            {mostrandoForm ? "Cancelar" : "+ Adicionar criança"}
          </button>
        }
      />

      {mostrandoForm && uid && (
        <Cartao className="mb-6 bg-ceu/40">
          <h2 className="text-xl font-semibold">Novo perfil (só apelido e faixa etária)</h2>
          <form onSubmit={criarCrianca} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-1">
              <label htmlFor="novo-apelido" className="text-sm font-bold">
                Apelido
              </label>
              <input
                id="novo-apelido"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
                maxLength={40}
                required
                placeholder="Ex.: Cenourinha"
                className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
              />
            </div>
            <div className="grid gap-1">
              <label htmlFor="nova-faixa" className="text-sm font-bold">
                Faixa etária
              </label>
              <select
                id="nova-faixa"
                value={faixa}
                onChange={(e) => setFaixa(e.target.value)}
                className="min-h-11 rounded-2xl border-2 border-areia bg-white px-3"
              >
                <option value="3 anos">3 anos</option>
                <option value="4 a 5 anos">4 a 5 anos</option>
                <option value="6 anos">6 anos</option>
              </select>
            </div>
            <div className="grid gap-1">
              <label htmlFor="novo-limite" className="text-sm font-bold">
                Tela por dia (min)
              </label>
              <input
                id="novo-limite"
                type="number"
                min={5}
                max={120}
                value={limiteMinutos}
                onChange={(e) => setLimiteMinutos(Number(e.target.value))}
                className="min-h-11 rounded-2xl border-2 border-areia bg-white px-4"
              />
            </div>
            <div className="grid gap-1">
              <span className="text-sm font-bold">Desenho</span>
              <div className="flex gap-2">
                {AVATARES.map((av, idx) => (
                  <button
                    key={av.emoji}
                    type="button"
                    onClick={() => setAvatarIdx(idx)}
                    className={`grid size-11 place-items-center rounded-full text-2xl ${av.cor} ${avatarIdx === idx ? "ring-2 ring-folha" : ""}`}
                  >
                    {av.emoji}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <button
                type="submit"
                disabled={salvando}
                className="inline-flex min-h-11 items-center rounded-full bg-folha px-6 font-bold text-white hover:bg-folha-escura disabled:opacity-60"
              >
                {salvando ? "Salvando…" : "Salvar perfil"}
              </button>
            </div>
          </form>
        </Cartao>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {lista.map((c) => {
          const editavel = Boolean(uid && !c.id.startsWith("demo-"));
          return (
            <Cartao key={c.id}>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className={`grid size-16 place-items-center rounded-full text-4xl ${c.cor}`}>
                  {c.avatar}
                </span>
                <div className="flex-1">
                  <p className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</p>
                  <p className="text-sm text-tinta-suave">{c.faixa} · apelido escolhido pela família</p>
                </div>
                {editavel && (
                  <button
                    type="button"
                    onClick={() => void deleteChildProfile(uid!, c.id)}
                    className="text-xs font-bold text-terra underline"
                  >
                    Remover
                  </button>
                )}
              </div>
              <div className="mt-4 divide-y divide-areia">
                <div className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-bold">Tempo de tela por dia</p>
                    <p className="text-sm text-tinta-suave">Ao acabar, aparece a &quot;Hora de pausar&quot;.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!editavel || c.limiteMinutos <= 10}
                      onClick={() => void updateChildProfile(uid!, c.id, { limiteMinutos: c.limiteMinutos - 5 })}
                      className="grid size-8 place-items-center rounded-full bg-areia font-bold disabled:opacity-40"
                    >
                      −
                    </button>
                    <span className="min-w-16 text-center font-bold">{c.limiteMinutos} min</span>
                    <button
                      type="button"
                      disabled={!editavel || c.limiteMinutos >= 120}
                      onClick={() => void updateChildProfile(uid!, c.id, { limiteMinutos: c.limiteMinutos + 5 })}
                      className="grid size-8 place-items-center rounded-full bg-areia font-bold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                </div>
                <Interruptor
                  ligado={c.narracaoAtiva}
                  rotulo="Histórias com narração"
                  detalhe="Áudio liga sozinho nas instruções."
                  disabled={!editavel}
                  onToggle={() => void updateChildProfile(uid!, c.id, { narracaoAtiva: !c.narracaoAtiva })}
                />
                <Interruptor
                  ligado={c.radioAtiva}
                  rotulo="Rádio da Vivi"
                  detalhe="Canções e histórias para ouvir."
                  disabled={!editavel}
                  onToggle={() => void updateChildProfile(uid!, c.id, { radioAtiva: !c.radioAtiva })}
                />
              </div>
            </Cartao>
          );
        })}
      </div>

      <Cartao className="mt-8">
        <h2 className="text-2xl font-semibold">O que guardamos</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["✅", "Apelido e faixa etária", "para escolher atividades da idade certa"],
            ["✅", "Atividades concluídas", "para mostrar a semana para você"],
            ["🚫", "Nome, foto, voz ou escola", "nunca pedimos"],
          ].map(([e, t, d]) => (
            <li key={t} className="rounded-2xl bg-areia/50 p-4">
              <p className="font-bold">
                <span aria-hidden="true">{e}</span> {t}
              </p>
              <p className="text-sm text-tinta-suave">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={baixarMeusDados}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-folha px-5 font-bold text-folha-escura hover:bg-folha/10"
          >
            Baixar meus dados (JSON)
          </button>
        </div>
      </Cartao>
    </ShellApp>
  );
}
