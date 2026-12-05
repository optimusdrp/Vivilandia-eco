"use client";

/**
 * Autenticação · tela 3: quem vai usar agora?
 * Lê os perfis das crianças do Firestore, salva o perfil ativo ao tocar e valida o portão dos pais.
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MarcaBroto } from "@/components/public/Ilustracoes";
import { CRIANCAS, RESPONSAVEL } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { subscribeChildren, updateUserProfile, type ChildProfileDoc } from "@/lib/firebase/services";

export default function QuemUsa() {
  const router = useRouter();
  const { user, profile, authReady, refreshProfile } = useFirebase();
  const [criancas, setCriancas] = useState<ChildProfileDoc[] | null>(null);
  const [resposta, setResposta] = useState("42");
  const [erroPortao, setErroPortao] = useState("");

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setCriancas(null);
      return;
    }
    return subscribeChildren(uid, setCriancas);
  }, [authReady, uid]);

  const lista = criancas ?? CRIANCAS.map((c, idx) => ({
    id: `demo-${idx}`,
    ownerId: "demo",
    apelido: c.apelido,
    faixa: c.faixa,
    avatar: c.avatar,
    cor: c.cor,
    limiteMinutos: c.limite,
    minutosHoje: c.minutosHoje,
    narracaoAtiva: true,
    radioAtiva: false,
    etapasHorta: c.semana,
  }));

  async function escolherCrianca(childId: string) {
    if (uid && !childId.startsWith("demo-")) {
      await updateUserProfile(uid, { activeChildId: childId });
      await refreshProfile();
    }
    router.push("/prototipo/crianca");
  }

  function entrarAreaPais(e: React.FormEvent) {
    e.preventDefault();
    if (resposta.trim() !== "42") {
      setErroPortao("Ops! Confira a multiplicação (7 vezes 6) para entrar na área dos adultos.");
      return;
    }
    setErroPortao("");
    router.push("/prototipo/pais");
  }

  const nomeAdulto = profile?.displayName ?? user?.displayName ?? RESPONSAVEL.nome;

  return (
    <main className="min-h-dvh bg-gradient-to-b from-ceu to-creme px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <MarcaBroto className="mx-auto size-14" />
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Quem vai usar agora?</h1>
        <p className="mt-2 text-tinta-suave">Toque no seu desenho.</p>

        <div className="mx-auto mt-6 max-w-2xl text-left">
          <BannerLoginApp mensagem="Entre com Google para carregar os perfis reais da sua família salvos no Firestore." />
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-6">
          {lista.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => void escolherCrianca(c.id)}
                className="flex w-40 flex-col items-center gap-3 rounded-[2rem] bg-white p-5 shadow-md ring-4 ring-transparent transition hover:ring-milho"
              >
                <span aria-hidden="true" className={`grid size-28 place-items-center rounded-full text-6xl ${c.cor}`}>
                  {c.avatar}
                </span>
                <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</span>
              </button>
            </li>
          ))}
          <li>
            <a
              href="#portao"
              className="flex w-40 flex-col items-center gap-3 rounded-[2rem] bg-white/70 p-5 shadow-sm ring-4 ring-transparent transition hover:ring-folha"
            >
              <span aria-hidden="true" className="grid size-28 place-items-center rounded-full bg-folha text-5xl text-white">
                🔒
              </span>
              <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{nomeAdulto.split(" ")[0]}</span>
              <span className="text-xs font-bold text-tinta-suave">Área dos pais</span>
            </a>
          </li>
        </ul>

        <section aria-labelledby="portao" className="mx-auto mt-12 max-w-md rounded-[var(--radius-bolha)] bg-white p-6 text-left shadow-md">
          <h2 id="portao" className="text-2xl font-semibold">
            Portão dos pais
          </h2>
          <p className="mt-1 text-sm text-tinta-suave">Para entrar na área dos adultos, responda:</p>
          <p className="mt-4 text-lg font-bold">Quanto é 7 vezes 6?</p>
          <form onSubmit={entrarAreaPais} className="mt-3 flex flex-wrap gap-3">
            <input
              aria-label="Resposta"
              value={resposta}
              onChange={(e) => setResposta(e.target.value)}
              className="min-h-12 w-28 rounded-2xl border-2 border-areia px-4 text-lg"
            />
            <button type="submit" className="inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-bold text-white hover:bg-terra-escura">
              Entrar
            </button>
          </form>
          {erroPortao && (
            <p role="alert" className="mt-2 text-xs font-semibold text-terra-escura">
              {erroPortao}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
