"use client";

/** App dos pais · tela 1: painel da semana sincronizado com Firestore. */
import { useEffect, useState } from "react";
import { MENU_PAIS } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Progresso, Selo, SeloPilar } from "@/components/prototipo/ui";
import { CRIANCAS, RESPONSAVEL, SEMANA } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import { subscribeActivities, subscribeChildren, type ChildProfileDoc, type FamilyActivityDoc } from "@/lib/firebase/services";

export default function PainelPais() {
  const { user, profile, authReady } = useFirebase();
  const [children, setChildren] = useState<ChildProfileDoc[] | null>(null);
  const [activities, setActivities] = useState<FamilyActivityDoc[] | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setChildren(null);
      setActivities(null);
      return;
    }
    const unsubChildren = subscribeChildren(uid, setChildren);
    const unsubActs = subscribeActivities(uid, setActivities);
    return () => {
      unsubChildren();
      unsubActs();
    };
  }, [authReady, uid]);

  const listaAtividades = activities && activities.length > 0 ? activities : SEMANA.map((a, idx) => ({ id: `demo-${idx}`, ownerId: "demo", ...a, passoAtual: a.feito ? 5 : 1 }));
  const listaCriancas = children && children.length > 0 ? children : CRIANCAS.map((c, idx) => ({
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

  const proxima = listaAtividades.find((a) => !a.feito) ?? listaAtividades[0]!;
  const feitas = listaAtividades.filter((a) => a.feito).length;
  const nomeAdulto = profile?.displayName ?? user?.displayName ?? RESPONSAVEL.nome;
  const planoAtual = profile?.planName ?? RESPONSAVEL.plano;

  return (
    <ShellApp app="App dos pais" itens={MENU_PAIS} ativo="/prototipo/pais" usuario={{ nome: nomeAdulto, detalhe: planoAtual, inicial: nomeAdulto[0] ?? "M" }}>
      <BannerLoginApp mensagem="Entre com sua conta Google para sincronizar o progresso da família em tempo real." />
      <h1 className="text-3xl font-semibold sm:text-4xl">Olá, {nomeAdulto.split(" ")[0]}! 🌿</h1>
      <p className="mt-1 mb-6 text-tinta-suave">Esta semana o tema é a horta de janela.</p>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Cartao className="bg-gradient-to-br from-white to-[#fdf0e6]">
          <div className="flex flex-wrap items-center gap-2">
            <Selo tom="terra">Próxima atividade · {proxima.dia}</Selo>
            <SeloPilar pilar={proxima.pilar} />
            {proxima.juntos && <Selo tom="azul">👐 Para fazer juntos</Selo>}
          </div>
          <h2 className="mt-4 text-3xl font-semibold">{proxima.titulo}</h2>
          <p className="mt-2 text-tinta-suave">
            {proxima.tempo} · sem fogo · a criança lava, rasga as folhas e monta o arco-íris; o adulto corta os tomatinhos em 4 pedaços.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Botao href="/prototipo/crianca/atividade">Começar com a criança</Botao>
            <Botao href="/prototipo/pais/atividades" claro>
              Ver a semana
            </Botao>
          </div>
        </Cartao>

        <Cartao className="bg-ceu/60">
          <p className="text-sm font-bold uppercase tracking-wide text-folha">Lembrete da horta</p>
          <p className="mt-3 text-5xl" aria-hidden="true">
            💧🌱
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Hoje é dia de regar o rabanete</h2>
          <p className="mt-1 text-sm text-tinta-suave">Semeado na segunda. Na horta de verdade, fica pronto em 25 a 30 dias.</p>
        </Cartao>
      </div>

      <h2 className="mt-10 mb-4 text-2xl font-semibold">As crianças</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {listaCriancas.map((c) => (
          <Cartao key={c.id}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className={`grid size-16 place-items-center rounded-full text-4xl ${c.cor}`}>
                {c.avatar}
              </span>
              <div>
                <p className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{c.apelido}</p>
                <p className="text-sm text-tinta-suave">{c.faixa}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4">
              <Progresso valor={Math.round((feitas / Math.max(1, listaAtividades.length)) * 100)} rotulo={`${feitas} de ${listaAtividades.length} atividades da semana`} />
              <Progresso valor={Math.min(100, Math.round((c.minutosHoje / Math.max(1, c.limiteMinutos)) * 100))} rotulo={`Tela hoje: ${c.minutosHoje} de ${c.limiteMinutos} min`} />
            </div>
            <p className="mt-4 rounded-2xl bg-areia/60 p-3 text-sm">
              <b>Horta de {c.apelido}:</b> {c.etapasHorta} de 5 etapas alcançadas. 🌱
            </p>
          </Cartao>
        ))}
      </div>

      <Cartao className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-bold">
            Semana da família: {feitas} de {listaAtividades.length} atividades
          </p>
          <p className="text-sm text-tinta-suave">Sem pontos nem ranking: o que importa é o tempo junto.</p>
        </div>
        <Botao href="/prototipo/pais/atividades" claro>
          Planejar a semana
        </Botao>
      </Cartao>
    </ShellApp>
  );
}
