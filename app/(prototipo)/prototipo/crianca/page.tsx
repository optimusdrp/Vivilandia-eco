"use client";

/**
 * Vivilândia das crianças · tela 1: início (conectada ao perfil ativo da criança no Firestore).
 * Pré-leitores: tudo por ícone grande + áudio; nenhum texto é obrigatório para entender.
 * Sem anúncios, sem loja, sem links externos, sem contadores de pontos.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { BotaoOuvir } from "@/components/prototipo/ui";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { subscribeChildren, type ChildProfileDoc } from "@/lib/firebase/services";

const PORTAS = [
  { href: "/prototipo/crianca/atividade", emoji: "🌱", nome: "Plantar", cor: "bg-broto" },
  { href: "/prototipo/crianca/atividade", emoji: "🧺", nome: "Colher", cor: "bg-milho" },
  { href: "/prototipo/crianca/atividade", emoji: "🥗", nome: "Cozinhar", cor: "bg-[#f2a385]" },
  { href: "/prototipo/crianca/biblioteca", emoji: "📚", nome: "Livros", cor: "bg-[#b9d7f0]" },
  { href: "/prototipo/crianca/radio", emoji: "📻", nome: "Rádio", cor: "bg-[#d9c4f0]" },
  { href: "/prototipo/crianca/atividade", emoji: "🎨", nome: "Jogos", cor: "bg-[#f6d0dc]" },
];

export default function InicioCrianca() {
  const { user, profile, authReady } = useFirebase();
  const [children, setChildren] = useState<ChildProfileDoc[]>([]);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setChildren([]);
      return;
    }
    return subscribeChildren(uid, setChildren);
  }, [authReady, uid]);

  const ativa =
    children.find((c) => c.id === profile?.activeChildId) ??
    children[0] ?? {
      apelido: "Girassol",
      avatar: "🌻",
      etapasHorta: 3,
    };

  return (
    <ShellCrianca titulo="Vivilândia" emoji="🌻" avatar={ativa.avatar}>
      <div className="flex flex-wrap items-center gap-4 rounded-[2rem] bg-white/90 p-4 shadow-md sm:p-6">
        <span aria-hidden="true" className="grid size-20 place-items-center rounded-full bg-areia text-5xl">
          👩‍🌾
        </span>
        <p className="flex-1 font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura sm:text-3xl">
          Oi, {ativa.apelido}! Hoje tem salada colorida.
        </p>
        <BotaoOuvir />
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {PORTAS.map((p) => (
          <li key={p.nome}>
            <Link
              href={p.href}
              className={`flex aspect-square flex-col items-center justify-center gap-2 rounded-[2rem] ${p.cor} shadow-md ring-4 ring-white/70 transition active:scale-95`}
            >
              <span aria-hidden="true" className="text-6xl sm:text-7xl">
                {p.emoji}
              </span>
              <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{p.nome}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center gap-4 rounded-[2rem] bg-white/80 p-4 shadow-sm">
        <span aria-hidden="true" className="text-4xl">
          🪴
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap gap-2" aria-label={`Sua horta cresceu ${ativa.etapasHorta} de 5 etapas`}>
          {["🌰", "🌱", "🌿", "🥬", "🥗"].map((e, i) => (
            <span key={e} className={`grid size-10 place-items-center rounded-full text-xl sm:size-12 sm:text-2xl ${i < ativa.etapasHorta ? "bg-broto/50" : "bg-areia opacity-50"}`}>
              {e}
            </span>
          ))}
        </div>
      </div>
    </ShellCrianca>
  );
}
