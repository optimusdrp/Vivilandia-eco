"use client";

/** App dos pais · tela 2: atividades da semana com filtro e conclusão persistida no Firestore. */
import { useEffect, useState } from "react";
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Cartao, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { PILARES, RESPONSAVEL, SEMANA, type Pilar } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { subscribeActivities, updateActivityProgress, type FamilyActivityDoc } from "@/lib/firebase/services";

export default function SemanaPais() {
  const { user, profile, authReady } = useFirebase();
  const [activities, setActivities] = useState<FamilyActivityDoc[] | null>(null);
  const [filtro, setFiltro] = useState<Pilar | "todas">("todas");
  const [salvandoId, setSalvandoId] = useState<string | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setActivities(null);
      return;
    }
    return subscribeActivities(uid, setActivities);
  }, [authReady, uid]);

  const lista = (activities && activities.length > 0
    ? activities
    : SEMANA.map((a, idx) => ({ id: `demo-${idx}`, ownerId: "demo", ...a, passoAtual: a.feito ? 5 : 1 }))
  ).filter((a) => filtro === "todas" || a.pilar === filtro);

  async function alternarFeito(item: FamilyActivityDoc) {
    if (!uid || item.id.startsWith("demo-")) return;
    setSalvandoId(item.id);
    try {
      await updateActivityProgress(uid, item.id, { feito: !item.feito });
    } finally {
      setSalvandoId(null);
    }
  }

  const nomeAdulto = profile?.displayName ?? user?.displayName ?? RESPONSAVEL.nome;

  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais/atividades" usuario={{ nome: nomeAdulto, detalhe: profile?.planName ?? RESPONSAVEL.plano, inicial: nomeAdulto[0] ?? "M" }}>
      <BannerLoginApp mensagem="Entre com Google para marcar atividades como feitas e salvar no Firestore." />
      <TituloPagina titulo="Semana da horta de janela" sub="24 a 29 de novembro · uma atividade curta por dia" />

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFiltro("todas")}
          className={`rounded-full px-4 py-2 text-sm font-bold ${filtro === "todas" ? "bg-folha text-white" : "bg-white text-folha-escura ring-1 ring-areia"}`}
        >
          Todas
        </button>
        {(Object.entries(PILARES) as [Pilar, (typeof PILARES)[Pilar]][]).map(([chave, p]) => (
          <button
            key={chave}
            type="button"
            onClick={() => setFiltro(chave)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${filtro === chave ? "bg-folha text-white" : `${p.claro} text-folha-escura`}`}
          >
            {p.emoji} {p.nome}
          </button>
        ))}
      </div>

      <ol className="grid gap-4">
        {lista.map((a) => (
          <li key={a.id}>
            <Cartao className={`flex flex-wrap items-center gap-4 ${a.feito ? "opacity-85" : ""}`}>
              <span className={`grid size-16 shrink-0 place-items-center rounded-2xl font-[family-name:var(--font-titulo)] text-xl font-semibold ${a.feito ? "bg-broto/30 text-folha-escura" : "bg-areia"}`}>
                {a.dia}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2">
                  <SeloPilar pilar={a.pilar} />
                  {a.juntos && <Selo tom="azul">👐 Juntos</Selo>}
                  <Selo>{a.tempo}</Selo>
                </div>
                <p className={`mt-2 text-lg font-bold ${a.feito ? "line-through decoration-broto decoration-2" : ""}`}>{a.titulo}</p>
              </div>
              <button
                type="button"
                disabled={!uid || salvandoId === a.id}
                onClick={() => void alternarFeito(a)}
                className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold transition-colors disabled:opacity-60 ${
                  a.feito
                    ? "bg-broto/30 text-folha-escura hover:bg-broto/50"
                    : "border-2 border-folha text-folha-escura hover:bg-folha hover:text-white"
                }`}
              >
                {salvandoId === a.id ? "Salvando…" : a.feito ? "✓ Feita" : "Marcar como feita"}
              </button>
            </Cartao>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-tinta-suave">Cada atividade traz o passo a passo, o que a criança faz, o que é só do adulto e os avisos de segurança.</p>
    </ShellApp>
  );
}
