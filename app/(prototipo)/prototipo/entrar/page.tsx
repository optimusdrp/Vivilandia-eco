"use client";

/** Autenticação · tela 1: entrar (família, escola ou professor) com Firebase Auth (Google). */
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MolduraAcesso } from "@/components/prototipo/MolduraAcesso";
import { BotaoEntrarGoogle } from "@/components/firebase/ContaFirebase";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { updateUserProfile, type AccountType } from "@/lib/firebase/services";

const PERFIS_CONTA: { id: AccountType; rotulo: string; destino: string }[] = [
  { id: "familia", rotulo: "Família", destino: "/prototipo/entrar/quem-usa" },
  { id: "escola", rotulo: "Escola", destino: "/prototipo/escola" },
  { id: "professor", rotulo: "Professor", destino: "/prototipo/professor" },
];

export default function Entrar() {
  const router = useRouter();
  const { user, profile, authReady, signOutUser, refreshProfile } = useFirebase();
  const [tipo, setTipo] = useState<AccountType>("familia");

  const destinoAtual = PERFIS_CONTA.find((p) => p.id === tipo)?.destino ?? "/prototipo/entrar/quem-usa";

  async function continuarLogado() {
    if (user && profile?.accountType !== tipo) {
      await updateUserProfile(user.uid, { accountType: tipo });
      await refreshProfile();
    }
    router.push(destinoAtual);
  }

  return (
    <MolduraAcesso titulo="Que bom ter você aqui" sub="Entre com sua conta Google para sincronizar sua família, turma ou escola na Vivilândia.">
      <div role="tablist" aria-label="Tipo de conta" className="mb-6 grid grid-cols-3 gap-1 rounded-full bg-areia p-1 text-sm font-bold">
        {PERFIS_CONTA.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={tipo === p.id}
            type="button"
            onClick={() => setTipo(p.id)}
            className={`min-h-11 rounded-full transition-colors ${tipo === p.id ? "bg-white text-folha-escura shadow-sm" : "text-tinta-suave"}`}
          >
            {p.rotulo}
          </button>
        ))}
      </div>

      {authReady && user ? (
        <div className="grid gap-4 rounded-[var(--radius-bolha)] bg-white p-5 shadow-sm ring-1 ring-areia">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-folha text-lg font-bold text-white">
              {(profile?.displayName?.[0] ?? user.displayName?.[0] ?? "V").toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold text-folha-escura">{profile?.displayName ?? user.displayName ?? "Conta conectada"}</p>
              <p className="truncate text-xs text-tinta-suave">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void continuarLogado()}
            className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-terra px-7 text-lg font-bold text-white hover:bg-terra-escura"
          >
            Continuar como {PERFIS_CONTA.find((p) => p.id === tipo)?.rotulo}
          </button>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-folha px-5 text-sm font-bold text-folha-escura hover:bg-folha/10"
          >
            Trocar de conta
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          <BotaoEntrarGoogle
            rotulo={`Entrar com Google (${PERFIS_CONTA.find((p) => p.id === tipo)?.rotulo})`}
            accountType={tipo}
            grande
            onSuccess={() => router.push(destinoAtual)}
          />
          <p className="rounded-2xl bg-areia/60 p-4 text-xs leading-relaxed text-tinta-suave">
            A autenticação usa o login seguro do Google via Firebase Authentication. Seus perfis e atividades ficam salvos no Firestore.
          </p>
        </div>
      )}

      <p className="mt-8 text-center text-sm text-tinta-suave">
        Primeira vez na Vivilândia?{" "}
        <Link href="/prototipo/entrar/criar-conta" className="font-bold text-terra underline">
          Configurar conta da família
        </Link>
        <br />
        <Link href="/prototipo" className="mt-2 inline-block font-bold text-folha underline">
          Ver todos os aplicativos do ecossistema
        </Link>
      </p>
    </MolduraAcesso>
  );
}
