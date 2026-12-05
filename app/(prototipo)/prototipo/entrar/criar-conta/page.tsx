"use client";

/**
 * Autenticação · tela 2: criar / configurar conta da família com Firebase Auth + Firestore.
 * LGPD art. 14: o adulto cria a conta e dá o consentimento; da criança só apelido e faixa etária.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MolduraAcesso } from "@/components/prototipo/MolduraAcesso";
import { BotaoEntrarGoogle } from "@/components/firebase/ContaFirebase";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { updateUserProfile } from "@/lib/firebase/services";

export default function CriarConta() {
  const router = useRouter();
  const { user, profile, authReady, refreshProfile } = useFirebase();
  const [nome, setNome] = useState("");
  const [consentimento, setConsentimento] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (profile?.displayName) setNome(profile.displayName);
    else if (user?.displayName) setNome(user.displayName);
  }, [profile?.displayName, user?.displayName]);

  async function salvarConta(e: React.FormEvent) {
    e.preventDefault();
    if (!consentimento) {
      setErro("É preciso confirmar a autorização como adulto responsável.");
      return;
    }
    if (!user) {
      setErro("Conecte sua conta Google primeiro.");
      return;
    }
    setErro("");
    setSalvando(true);
    try {
      await updateUserProfile(user.uid, {
        displayName: nome.trim() || user.displayName || "Responsável",
        accountType: "familia",
      });
      await refreshProfile();
      router.push("/prototipo/entrar/quem-usa");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <MolduraAcesso titulo="Criar conta da família" sub="A conta é sempre de um adulto responsável. As crianças entram depois, só com um apelido.">
      <ol className="mb-6 flex gap-2 text-xs font-bold" aria-label="Etapas">
        {["Seus dados", "Crianças", "Plano"].map((e, i) => (
          <li key={e} className={`flex-1 rounded-full px-3 py-2 text-center ${i === 0 ? "bg-folha text-white" : "bg-areia text-tinta-suave"}`}>
            {i + 1}. {e}
          </li>
        ))}
      </ol>

      {authReady && !user ? (
        <div className="grid gap-4">
          <BotaoEntrarGoogle rotulo="Criar conta com Google" accountType="familia" grande />
          <p className="text-center text-xs text-tinta-suave">
            Depois de entrar com sua conta Google, você personaliza seu nome e cadastra o apelido das crianças.
          </p>
        </div>
      ) : (
        <form onSubmit={salvarConta} className="grid gap-4">
          {erro && (
            <p role="alert" className="rounded-2xl bg-terra/10 p-3 text-sm font-semibold text-terra-escura">
              {erro}
            </p>
          )}
          <div className="grid gap-1.5">
            <label htmlFor="nome" className="text-sm font-bold text-tinta">
              Seu nome
            </label>
            <input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={80}
              required
              className="min-h-12 w-full rounded-2xl border-2 border-areia bg-white px-4 text-base outline-none focus:border-folha"
            />
          </div>
          <div className="grid gap-1.5">
            <span className="text-sm font-bold text-tinta">E-mail verificado (Google)</span>
            <p className="flex min-h-12 items-center rounded-2xl border-2 border-areia bg-areia/40 px-4 text-sm text-tinta-suave">
              {user?.email ?? "Carregando…"}
            </p>
          </div>
          <fieldset className="grid gap-3 rounded-2xl bg-areia/60 p-4 text-sm">
            <legend className="sr-only">Autorizações</legend>
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={consentimento}
                onChange={(e) => setConsentimento(e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-folha"
              />
              <span>
                Sou mãe, pai ou responsável legal e autorizo o uso da Vivilândia pelas crianças da minha família, conforme a{" "}
                <Link href="/privacidade" className="font-bold text-terra underline">
                  política de privacidade
                </Link>
                .
              </span>
            </label>
          </fieldset>
          <button
            type="submit"
            disabled={salvando}
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-terra px-7 text-lg font-bold text-white hover:bg-terra-escura disabled:opacity-70"
          >
            {salvando ? "Salvando…" : "Continuar"}
          </button>
          <p className="text-center text-xs text-tinta-suave">Da criança pedimos só um apelido e a faixa etária. Nada de nome completo, foto ou escola.</p>
        </form>
      )}
    </MolduraAcesso>
  );
}
