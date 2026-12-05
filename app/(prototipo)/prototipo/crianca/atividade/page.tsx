"use client";

/**
 * Vivilândia das crianças · tela 2: passo a passo de atividade sincronizado com o Firestore.
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShellCrianca } from "@/components/prototipo/ShellCrianca";
import { BotaoOuvir } from "@/components/prototipo/ui";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { subscribeChildren, updateChildProfile, type ChildProfileDoc } from "@/lib/firebase/services";

const PASSOS = [
  { emoji: "🧼", quem: "Você faz", quemEmoji: "🧒", texto: "Lave bem as mãos e as folhas de alface.", dica: "Água fresquinha para deixar tudo limpinho!" },
  { emoji: "🍅", quem: "Só o adulto", quemEmoji: "🧑", texto: "Um adulto corta os tomatinhos em 4 pedaços.", dica: "Tomatinho inteiro pode engasgar: sempre em 4." },
  { emoji: "🥬", quem: "Você faz", quemEmoji: "🧒", texto: "Rasgue as folhas de alface com as mãos.", dica: "Mãos lavadinhas antes!" },
  { emoji: "🥕", quem: "Você faz", quemEmoji: "🧒", texto: "Monte um arco-íris de cores no prato.", dica: "Verde, vermelho, laranja e amarelo!" },
  { emoji: "🥗", quem: "Juntos", quemEmoji: "👐", texto: "Regue com um fiozinho de azeite e aproveite!", dica: "Hora de saborear juntos." },
];

export default function AtividadeCrianca() {
  const router = useRouter();
  const { user, profile, authReady } = useFirebase();
  const [children, setChildren] = useState<ChildProfileDoc[]>([]);
  const [passoIdx, setPassoIdx] = useState(2);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setChildren([]);
      return;
    }
    return subscribeChildren(uid, setChildren);
  }, [authReady, uid]);

  const ativa = children.find((c) => c.id === profile?.activeChildId) ?? children[0];
  const atual = PASSOS[passoIdx] ?? PASSOS[0]!;

  async function avancar() {
    if (passoIdx < PASSOS.length - 1) {
      setPassoIdx((n) => n + 1);
      return;
    }
    if (uid && ativa) {
      await updateChildProfile(uid, ativa.id, {
        etapasHorta: Math.min(5, ativa.etapasHorta + 1),
        minutosHoje: Math.min(ativa.limiteMinutos, ativa.minutosHoje + 5),
      });
    }
    router.push("/prototipo/crianca/pausa");
  }

  return (
    <ShellCrianca titulo="Salada arco-íris" emoji="🥗" avatar={ativa?.avatar ?? "🌻"} fundo="from-[#fde9dc] to-creme">
      <ol className="mb-6 flex justify-center gap-3" aria-label={`Passo ${passoIdx + 1} de ${PASSOS.length}`}>
        {PASSOS.map((_, i) => (
          <li key={i} className={`size-5 rounded-full ${i < passoIdx ? "bg-folha" : i === passoIdx ? "bg-terra ring-4 ring-terra/30" : "bg-white"}`} />
        ))}
      </ol>

      <div className="grid items-center gap-6 rounded-[2rem] bg-white p-5 shadow-md sm:p-8 md:grid-cols-[1fr_1.1fr]">
        <div className="grid aspect-square place-items-center rounded-[1.5rem] bg-ceu text-[9rem] leading-none" aria-hidden="true">
          {atual.emoji}
        </div>
        <div className="grid gap-5">
          <span className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-lg font-extrabold ${atual.quem === "Só o adulto" ? "bg-terra/15 text-terra-escura" : "bg-broto/40 text-folha-escura"}`}>
            <span aria-hidden="true">{atual.quemEmoji}</span> {atual.quem}
          </span>
          <p className="font-[family-name:var(--font-titulo)] text-4xl leading-tight font-semibold text-folha-escura">{atual.texto}</p>
          <BotaoOuvir rotulo="Ouvir de novo" />
          <p className="flex items-center gap-2 rounded-2xl bg-milho/30 p-3 font-bold">
            <span aria-hidden="true" className="text-2xl">
              🧼
            </span>
            {atual.dica}
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          disabled={passoIdx === 0}
          onClick={() => setPassoIdx((n) => Math.max(0, n - 1))}
          aria-label="Voltar um passo"
          className="grid size-20 place-items-center rounded-full bg-white text-4xl shadow-md disabled:opacity-40"
        >
          ⬅️
        </button>
        <button
          type="button"
          onClick={() => void avancar()}
          aria-label="Próximo passo"
          className="grid size-20 place-items-center rounded-full bg-terra text-4xl shadow-md"
        >
          ➡️
        </button>
      </div>
    </ShellCrianca>
  );
}
