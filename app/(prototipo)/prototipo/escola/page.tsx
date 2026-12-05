"use client";

/** App da escola (coordenação) · tela 1: painel sincronizado com Firestore. */
import { useEffect, useState } from "react";
import { MENU_ESCOLA } from "@/components/prototipo/menus";
import { ShellApp } from "@/components/prototipo/ShellApp";
import { Botao, Cartao, Indicador, Progresso, Selo, SeloPilar, TituloPagina } from "@/components/prototipo/ui";
import { ESCOLA, EQUIPE, TURMAS } from "@/lib/prototipo/dados";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";
import {
  ensureSchoolWorkspace,
  subscribeSchoolClasses,
  subscribeSchoolStaff,
  type SchoolClassDoc,
  type SchoolStaffDoc,
  type SchoolWorkspaceDoc,
} from "@/lib/firebase/services";

const USUARIO = { nome: "Rita Campos", detalhe: "Coordenação", inicial: "R" };

export default function PainelEscola() {
  const { user, authReady } = useFirebase();
  const [school, setSchool] = useState<SchoolWorkspaceDoc | null>(null);
  const [classes, setClasses] = useState<SchoolClassDoc[] | null>(null);
  const [staff, setStaff] = useState<SchoolStaffDoc[] | null>(null);

  const uid = user?.uid;
  useEffect(() => {
    if (!authReady || !uid) {
      setSchool(null);
      setClasses(null);
      setStaff(null);
      return;
    }
    let active = true;
    let unsubClasses: (() => void) | undefined;
    let unsubStaff: (() => void) | undefined;

    void ensureSchoolWorkspace(uid).then((ws) => {
      if (!active) return;
      setSchool(ws);
      unsubClasses = subscribeSchoolClasses(uid, setClasses);
      unsubStaff = subscribeSchoolStaff(uid, setStaff);
    });

    return () => {
      active = false;
      unsubClasses?.();
      unsubStaff?.();
    };
  }, [authReady, uid]);

  const listaTurmas = classes && classes.length > 0 ? classes : TURMAS.map((t, idx) => ({ id: `demo-${idx}`, schoolId: "demo", ownerId: "demo", ...t }));
  const listaEquipe = staff && staff.length > 0 ? staff : EQUIPE.map((e, idx) => ({
    id: `demo-${idx}`,
    schoolId: "demo",
    ownerId: "demo",
    nome: e.nome,
    papel: e.papel,
    turmas: e.turmas,
    situacao: (e.situacao === "Convite enviado" ? "Convite enviado" : e.situacao === "Ativo" ? "Ativo" : "Ativa") as "Ativa" | "Ativo" | "Convite enviado",
  }));

  const criancas = listaTurmas.reduce((s, t) => s + t.criancas, 0);
  const professores = listaEquipe.filter((e) => e.papel.startsWith("Prof") && e.situacao !== "Convite enviado").length;
  const pendentes = listaEquipe.filter((e) => e.situacao === "Convite enviado");

  return (
    <ShellApp app="App da escola" itens={MENU_ESCOLA} ativo="/prototipo/escola" usuario={USUARIO}>
      <BannerLoginApp accountType="escola" mensagem="Entre com sua conta Google para gerenciar turmas e equipe da escola no Firestore." />
      <TituloPagina
        titulo={school?.nome ?? ESCOLA.nome}
        sub={`${school?.plano ?? ESCOLA.plano} · vigência ${school?.vigencia ?? ESCOLA.vigencia}`}
        acao={<Botao href="/prototipo/escola/equipe">+ Convidar professor</Botao>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador emoji="🧺" valor={`${listaTurmas.length} de 6`} rotulo="turmas na licença" />
        <Indicador emoji="🧑‍🏫" valor={String(professores)} rotulo="professores ativos" />
        <Indicador emoji="🌱" valor={String(criancas)} rotulo="crianças (sem identificação)" />
        <Indicador emoji="📝" valor="14" rotulo="planos de aula usados no mês" />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao>
          <h2 className="text-2xl font-semibold">Andamento das turmas</h2>
          <ul className="mt-5 grid gap-5">
            {listaTurmas.map((t) => (
              <li key={t.id} className="grid gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{t.nome}</p>
                  <SeloPilar pilar={t.pilar} />
                </div>
                <Progresso valor={t.progresso} rotulo={`${t.professora} · projeto do bimestre`} />
              </li>
            ))}
          </ul>
        </Cartao>
        <div className="grid content-start gap-5">
          <Cartao className="bg-ceu/60">
            <p className="text-sm font-bold uppercase tracking-wide text-folha">Horta coletiva</p>
            <h2 className="mt-2 text-2xl font-semibold">Canteiro 2 pronto para colher</h2>
            <p className="mt-1 text-sm text-tinta-suave">Alface semeada pelo Infantil 5 · Tarde em 01/10.</p>
          </Cartao>
          <Cartao>
            <h2 className="text-xl font-semibold">Avisos</h2>
            <ul className="mt-3 grid gap-3 text-sm">
              {pendentes.slice(0, 2).map((p) => (
                <li key={p.id} className="flex gap-2">
                  <Selo tom="amarelo">Convite</Selo> {p.nome} ainda não aceitou.
                </li>
              ))}
              <li className="flex gap-2">
                <Selo tom="verde">Novo</Selo> 3 planos de aula de Cozinhar publicados.
              </li>
            </ul>
          </Cartao>
        </div>
      </div>
    </ShellApp>
  );
}
