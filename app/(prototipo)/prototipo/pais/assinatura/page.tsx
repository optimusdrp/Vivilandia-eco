"use client";

/**
 * App dos pais · tela 4: assinatura (preferência de plano e pagamento persistidas no Firestore).
 */
import { useState } from "react";
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, Selo, TituloPagina } from "@/components/prototipo/ui";
import { HISTORICO_PAGAMENTOS, PLANOS_FAMILIA as PLANOS, RESPONSAVEL, brl } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { updateUserProfile, type PaymentMethod } from "@/lib/firebase/services";

export default function AssinaturaPais() {
  const { user, profile, refreshProfile } = useFirebase();
  const [salvando, setSalvando] = useState(false);

  const planoAtual = profile?.planName ?? RESPONSAVEL.plano;
  const metodoAtual: PaymentMethod = profile?.paymentMethod ?? "cartao";
  const nomeAdulto = profile?.displayName ?? user?.displayName ?? RESPONSAVEL.nome;

  async function escolherPlano(nomePlano: string) {
    if (!user) return;
    setSalvando(true);
    try {
      await updateUserProfile(user.uid, { planName: nomePlano });
      await refreshProfile();
    } finally {
      setSalvando(false);
    }
  }

  async function escolherPagamento(metodo: PaymentMethod) {
    if (!user) return;
    setSalvando(true);
    try {
      await updateUserProfile(user.uid, { paymentMethod: metodo });
      await refreshProfile();
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/assinatura" usuario={{ nome: nomeAdulto, detalhe: planoAtual, inicial: nomeAdulto[0] ?? "M" }}>
      <BannerLoginApp mensagem="Entre com Google para salvar sua escolha de plano e forma de pagamento no Firestore." />
      <TituloPagina titulo="Assinatura" sub="Preferências sincronizadas com o seu perfil no Firestore." />
      <div className="grid gap-5 md:grid-cols-2">
        {PLANOS.map((p) => {
          const ativo = planoAtual === p.nome;
          return (
            <Cartao key={p.nome} className={ativo ? "ring-4 ring-folha" : ""}>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{p.nome}</h2>
                {ativo && <Selo tom="verde">Seu plano</Selo>}
              </div>
              <p className="mt-3">
                <span className="font-[family-name:var(--font-titulo)] text-4xl font-semibold text-folha-escura">{brl(p.preco)}</span>{" "}
                <span className="text-tinta-suave">{p.periodo}</span>
              </p>
              <ul className="mt-4 grid gap-2">
                {p.itens.map((i) => (
                  <li key={i}>✓ {i}</li>
                ))}
              </ul>
              <div className="mt-5">
                {ativo ? (
                  <span className="inline-flex min-h-11 items-center rounded-full border-2 border-folha px-5 font-bold text-folha-escura">
                    Plano ativo
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!user || salvando}
                    onClick={() => void escolherPlano(p.nome)}
                    className="inline-flex min-h-11 items-center rounded-full bg-terra px-5 font-bold text-white hover:bg-terra-escura disabled:opacity-50"
                  >
                    {salvando ? "Atualizando…" : "Mudar para este plano"}
                  </button>
                )}
              </div>
            </Cartao>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Cartao>
          <h2 className="text-2xl font-semibold">Forma de pagamento</h2>
          <div className="mt-4 grid gap-3">
            <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${metodoAtual === "cartao" ? "border-folha bg-broto/10" : "border-areia"}`}>
              <input
                type="radio"
                name="pg"
                checked={metodoAtual === "cartao"}
                disabled={!user || salvando}
                onChange={() => void escolherPagamento("cartao")}
                className="size-5 accent-folha"
              />
              <span className="font-bold">💳 Cartão de crédito</span>
              <span className="ml-auto text-sm text-tinta-suave">renovação automática</span>
            </label>
            <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${metodoAtual === "pix" ? "border-folha bg-broto/10" : "border-areia"}`}>
              <input
                type="radio"
                name="pg"
                checked={metodoAtual === "pix"}
                disabled={!user || salvando}
                onChange={() => void escolherPagamento("pix")}
                className="size-5 accent-folha"
              />
              <span className="font-bold">⚡ Pix</span>
              <span className="ml-auto text-sm text-tinta-suave">aviso 5 dias antes</span>
            </label>
          </div>
        </Cartao>
        <Cartao>
          <h2 className="text-2xl font-semibold">Histórico</h2>
          <ul className="mt-4 divide-y divide-areia">
            {HISTORICO_PAGAMENTOS.map(([d, p, v]) => (
              <li key={d} className="flex justify-between gap-3 py-3 text-sm">
                <span>{d}</span>
                <span className="text-tinta-suave">{p}</span>
                <span className="font-bold">{v}</span>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </ShellApp>
  );
}
