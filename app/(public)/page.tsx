/**
 * Landing page da Vivilândia (pré-lançamento).
 *
 * Princípios desta página:
 *  - Fala com pais, mães, responsáveis e escolas, nunca diretamente com a criança.
 *  - Só promete o que existe: a plataforma está em preparação, então os textos
 *    dizem "estamos preparando" e o pedido principal é entrar na lista de espera.
 *  - Componente de servidor e página estática: o texto principal (o maior elemento
 *    da primeira tela) chega pronto no HTML, bom para o LCP em 4G.
 *  - Nenhuma animação esconde conteúdo; todas param com prefers-reduced-motion.
 */
import Link from "next/link";
import { CenaHorta, IconeColher, IconeCozinhar, IconePlantar } from "@/components/public/Ilustracoes";
import { FormularioListaEspera } from "@/components/public/FormularioListaEspera";
import { SITE, faixaEtariaTexto, instagramUrl } from "@/lib/site";

const nomeVivi = `${SITE.criadora.titulo} ${SITE.criadora.nome}`;

/** Os três pilares. Os nomes vêm de SITE.pilares para não divergirem do resto do site. */
const PILARES = [
  {
    nome: SITE.pilares[0],
    Icone: IconePlantar,
    texto: "Semear, regar e acompanhar o crescimento: a criança descobre de onde vem o alimento e aprende a cuidar.",
  },
  {
    nome: SITE.pilares[1],
    Icone: IconeColher,
    texto: "O momento da colheita vira festa: cores, cheiros e texturas para explorar com todos os sentidos.",
  },
  {
    nome: SITE.pilares[2],
    Icone: IconeCozinhar,
    texto: "Receitas simples e seguras, feitas junto com um adulto, para transformar o que foi colhido em comida de verdade.",
  },
] as const;

const PARA_FAMILIAS = [
  "Atividades para fazer em casa, no vaso da janela ou no quintal",
  "Receitas pensadas para mãos pequenas, sempre com um adulto por perto",
  "Um espaço para a criança explorar, sem anúncios e sem compras",
  "Acompanhamento das descobertas da criança, só para a família",
];

const PARA_ESCOLAS = [
  "Propostas de horta e culinária para a rotina da educação infantil",
  "Materiais para professoras e professores planejarem as atividades",
  "Professores entram por convite da escola",
  "Turmas organizadas sem identificar as crianças",
];

const COMPROMISSOS = [
  { titulo: "Sem anúncios para crianças", texto: "A área das crianças não tem propaganda, compras nem links para fora." },
  { titulo: "O mínimo de dados", texto: "Da criança, só um apelido e a faixa etária, com autorização do responsável." },
  { titulo: "Conteúdo revisado por pessoas", texto: "Tudo o que chega às crianças passa pela equipe da Vivi antes." },
  { titulo: "Sem rastreamento", texto: "Este site não usa cookies de rastreamento nem anúncios que seguem você." },
];

const PERGUNTAS = [
  {
    p: "Quando a Vivilândia vai abrir?",
    r: "Estamos na fase de pré-lançamento. Quem entra na lista de espera recebe o aviso primeiro, por e-mail.",
  },
  {
    p: "Quanto vai custar?",
    r: "Os planos para famílias e escolas ainda estão sendo definidos. Vamos contar para a lista de espera antes de abrir.",
  },
  {
    p: `Para qual idade é?`,
    r: `As atividades são pensadas para crianças de ${faixaEtariaTexto}, sempre com um adulto acompanhando.`,
  },
  {
    p: "Que dados vocês guardam na lista de espera?",
    r: "Só o seu nome, seu e-mail e se você é família, escola ou professor(a). Não pedimos nada sobre as crianças.",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* ------------------------------- HERO ------------------------------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div>
          <p className="inline-flex rounded-full bg-milho/30 px-4 py-1.5 text-sm font-extrabold text-folha-escura">
            Em breve · lista de espera aberta
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
            Plantar, colher e cozinhar: a natureza vira aprendizado na infância.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-tinta-suave sm:text-xl">
            A {SITE.nome} é a plataforma de educação ambiental e culinária infantil criada pela {nomeVivi}, para famílias e
            escolas com crianças de {faixaEtariaTexto}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#lista-de-espera"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-terra px-7 text-lg font-extrabold text-white shadow-sm hover:bg-terra-escura"
            >
              Entrar na lista de espera
            </a>
            <a
              href="#escolas"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-folha px-7 text-lg font-extrabold text-folha hover:bg-folha hover:text-white"
            >
              Sou escola
            </a>
          </div>
        </div>
        <CenaHorta className="h-auto w-full max-w-[560px] justify-self-center" />
      </section>

      {/* ------------------------------ PILARES ----------------------------- */}
      <section id="pilares" className="bg-white/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Três verbos, um jeito de aprender</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-tinta-suave">
            A {SITE.nome} acompanha o caminho do alimento, da semente ao prato, e transforma cada etapa em brincadeira com sentido.
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {PILARES.map(({ nome, Icone, texto }, i) => (
              <li key={nome} className="rounded-[var(--radius-bolha)] bg-creme p-6 shadow-sm">
                <Icone className="size-16" />
                <h3 className="mt-4 text-2xl font-semibold">
                  <span className="sr-only">{i + 1}. </span>
                  {nome}
                </h3>
                <p className="mt-2 leading-relaxed text-tinta-suave">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------ FAMÍLIAS E ESCOLAS ------------------------ */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
        <article id="familias" className="rounded-[var(--radius-bolha)] bg-ceu/70 p-6 sm:p-8">
          <p className="text-sm font-extrabold tracking-wider text-folha uppercase">Para as famílias</p>
          <h2 className="mt-2 text-3xl font-semibold">Tempo junto, com a mão na terra</h2>
          <p className="mt-3 text-tinta-suave">Estamos preparando um app para mães, pais e responsáveis com:</p>
          <ul className="mt-4 grid gap-3">
            {PARA_FAMILIAS.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-folha" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article id="escolas" className="rounded-[var(--radius-bolha)] bg-areia p-6 sm:p-8">
          <p className="text-sm font-extrabold tracking-wider text-terra-escura uppercase">Para as escolas</p>
          <h2 className="mt-2 text-3xl font-semibold">Horta e cozinha no projeto pedagógico</h2>
          <p className="mt-3 text-tinta-suave">Estamos preparando um app para a coordenação e para professores com:</p>
          <ul className="mt-4 grid gap-3">
            {PARA_ESCOLAS.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-terra" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href="#lista-de-espera"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-folha px-6 font-extrabold text-white hover:bg-folha-escura"
          >
            Quero a {SITE.nome} na minha escola
          </a>
        </article>
      </section>

      {/* ----------------------------- QUEM É A VIVI ----------------------------- */}
      <section id="vivi" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-[var(--radius-bolha)] bg-folha-escura p-6 text-creme sm:p-10 md:grid-cols-[auto_1fr]">
          {/* Monograma no lugar de foto (sem foto autorizada ainda). */}
          <div
            aria-hidden="true"
            className="mx-auto grid size-32 place-items-center rounded-full bg-milho font-[family-name:var(--font-titulo)] text-5xl font-bold text-folha-escura sm:size-40"
          >
            VP
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-wider text-milho uppercase">Quem cria a {SITE.nome}</p>
            <h2 className="mt-2 text-3xl font-semibold text-creme sm:text-4xl">{nomeVivi}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-creme/90">
              Doutora e professora, a Vivi criou a {SITE.nome} para levar a horta e a cozinha para o dia a dia das crianças,
              em casa e na escola. Cada atividade nasce do olhar de quem estuda e vive a educação na infância.
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center rounded-full bg-creme px-6 font-extrabold text-folha-escura hover:bg-white"
            >
              Acompanhe a Vivi no Instagram @{SITE.criadora.instagram}
            </a>
          </div>
        </div>
      </section>

      {/* ----------------------------- COMPROMISSOS ----------------------------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="compromissos-titulo">
        <h2 id="compromissos-titulo" className="text-center text-3xl font-semibold sm:text-4xl">
          Feita com cuidado, do começo ao fim
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPROMISSOS.map((c) => (
            <li key={c.titulo} className="rounded-[var(--radius-bolha)] border-2 border-areia bg-white p-6">
              <h3 className="font-[family-name:var(--font-texto)] text-lg font-extrabold text-folha-escura">{c.titulo}</h3>
              <p className="mt-2 text-tinta-suave">{c.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ----------------------------- LISTA DE ESPERA ----------------------------- */}
      <section id="lista-de-espera" className="bg-areia/60 py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Seja das primeiras famílias e escolas a conhecer</h2>
            <p className="mt-4 text-lg leading-relaxed text-tinta-suave">
              Deixe seu contato e avisamos por e-mail quando a {SITE.nome} abrir, com tudo o que você vai poder fazer.
              Leva menos de um minuto.
            </p>
          </div>
          <FormularioListaEspera />
        </div>
      </section>

      {/* ----------------------------- PERGUNTAS ----------------------------- */}
      <section id="perguntas" className="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
        <h2 className="text-center text-3xl font-semibold sm:text-4xl">Dúvidas frequentes</h2>
        <div className="mt-8 grid gap-3">
          {PERGUNTAS.map(({ p, r }) => (
            <details key={p} className="group rounded-2xl bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-folha-escura">
                {p}
                <span aria-hidden="true" className="text-2xl text-terra transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-tinta-suave">{r}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center text-tinta-suave">
          Quer saber como cuidamos dos seus dados? Leia a{" "}
          <Link href="/privacidade" className="font-semibold text-terra underline underline-offset-4">
            política de privacidade
          </Link>
          .
        </p>
      </section>
    </>
  );
}
