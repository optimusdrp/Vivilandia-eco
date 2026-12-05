"use client";

import Link from "next/link";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import type { AccountType } from "@/lib/firebase/services";

export function BotaoEntrarGoogle({
  rotulo = "Entrar com Google",
  accountType = "familia",
  onSuccess,
  grande = false,
}: {
  rotulo?: string;
  accountType?: AccountType;
  onSuccess?: () => void;
  grande?: boolean;
}) {
  const { signInWithGoogle, authBusy, authError } = useFirebase();

  async function handleClick() {
    const signed = await signInWithGoogle(accountType);
    if (signed && onSuccess) onSuccess();
  }

  return (
    <div className="grid gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={authBusy}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-terra font-bold text-white shadow-sm transition-colors hover:bg-terra-escura disabled:opacity-70 ${
          grande ? "min-h-14 px-7 text-lg" : "min-h-11 px-5 text-sm"
        }`}
      >
        <span aria-hidden="true">🔑</span>
        {authBusy ? "Conectando…" : rotulo}
      </button>
      {authError && (
        <p role="alert" className="text-center text-xs font-semibold text-terra-escura">
          {authError}
        </p>
      )}
    </div>
  );
}

export function BannerLoginApp({
  accountType = "familia",
  mensagem = "Entre com sua conta Google para salvar e sincronizar seus dados no Firestore.",
}: {
  accountType?: AccountType;
  mensagem?: string;
}) {
  const { user, authReady } = useFirebase();
  if (!authReady || user) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-bolha)] bg-ceu/80 p-4 ring-1 ring-folha/20 sm:px-6">
      <p className="min-w-0 flex-1 text-sm font-semibold text-folha-escura">{mensagem}</p>
      <div className="w-full sm:w-auto">
        <BotaoEntrarGoogle rotulo="Entrar com Google" accountType={accountType} />
      </div>
    </div>
  );
}

export function BotaoContaCabecalho() {
  const { user, profile, authReady } = useFirebase();
  if (!authReady) return null;

  if (user) {
    const nomeCurto = (profile?.displayName ?? user.displayName ?? "Minha conta").split(" ")[0];
    return (
      <Link
        href="/prototipo"
        className="hidden min-h-11 items-center gap-2 rounded-full border-2 border-folha px-4 text-sm font-bold text-folha-escura hover:bg-folha/10 sm:inline-flex"
      >
        <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-folha text-xs text-white">
          {(nomeCurto?.[0] ?? "V").toUpperCase()}
        </span>
        {nomeCurto}
      </Link>
    );
  }

  return (
    <Link
      href="/prototipo/entrar"
      className="hidden min-h-11 items-center rounded-full border-2 border-folha px-4 text-sm font-bold text-folha-escura hover:bg-folha/10 sm:inline-flex"
    >
      Entrar
    </Link>
  );
}
