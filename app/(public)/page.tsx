/**
 * Landing page definitiva da Vivilândia.
 *
 * Princípios desta página:
 *  - Fala com pais, mães, responsáveis e escolas, nunca diretamente com a criança (docs/marketing/REGRAS.md).
 *  - Nada de "em breve": o que funciona hoje está aqui para experimentar (jogo, horta, receita,
 *    quiz e calendário); o que ainda está sendo construído aparece com o selo "Em preparação",
 *    que vem dos dados (lib/plataforma.ts), nunca escrito à mão.
 *  - Chamada principal: garantir o acesso (o mesmo cadastro seguro da lista de espera).
 *  - O texto principal chega pronto no HTML (bom para o LCP); as experiências são
 *    componentes de navegador que não escondem conteúdo sem JavaScript.
 */
import Link from "next/link";
import { CenaHorta, IconeColher, IconeCozinhar, IconePlantar } from "@/components/public/Ilustracoes";
import { FormularioListaEspera } from "@/components/public/FormularioListaEspera";
import { Funcionalidades } from "@/components/public/Funcionalidades";
import { JogoSementePrato } from "@/components/public/experiencias/JogoSementePrato";
import { HortaVirtual } from "@/components/public/experiencias/HortaVirtual";
import { ReceitaInterativa } from "@/components/public/experiencias/ReceitaInterativa";
import { QuizHorta } from "@/components/public/experiencias/QuizHorta";
import { CalendarioPlantio } from "@/components/public/experiencias/CalendarioPlantio";
import { SITE, faixaEtariaTexto, instagramUrl } from "@/lib/site";
import { FUNCIONALIDADES, SELO } from "@/lib/plataforma";

/** Item das listas de famílias e escolas, com o selo de situação da funcionalidade ligada (vem dos dados). */
function ItemComSelo({ texto, id, cor }: { texto: string; id: string; cor: string }) {
  const f = FUNCIONALIDADES.find((x) => x.id === id);
  if (!f) throw new Error(`Funcionalidade desconhecida: ${id}`); // erro no build, nunca na tela
  const experimente = f.situacao === "experimente";
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className={`mt-2 size-2.5 shrink-0 rounded-full ${cor}`} />
      <span>
        {texto}{" "}
        {experimente && f.ancora ? (
          <a href={f.ancora} className="ml-1 inline-block rounded-full bg-broto/40 px-2.5 py-0.5 text-xs font-extrabold text-folha-escura underline-offset-2 hover:underline">
            {SELO[f.situacao]}
          </a>
        ) : (
          <span className="ml-1 inline-block rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-extrabold text-tinta-suave">{SELO[f.situacao]}</span>
        )}
      </span>
    </li>
  );
}

const ITENS_FAMILIAS = [
  { texto: "Receitas em que cada passo diz o que a criança faz e o que é só do adulto", id: "receitas" },
  { texto: "Calendário para saber o que plantar na sua região", id: "calendario" },
  { texto: "Sugestão de horta para o espaço que vocês têm em casa", id: "quiz" },
  { texto: "App dos pais com as atividades da semana e as descobertas da criança", id: "app-pais" },
  { texto: "Espaço da criança, pensado para quem ainda não lê", id: "espaco-crianca" },
];

const ITENS_ESCOLAS = [
  { texto: "Jogo da semente ao prato para fazer em roda com a turma", id: "semente-prato" },
  { texto: "Calendário de plantio para a horta da escola", id: "calendario" },
  { texto: "Planos de aula por pilar e faixa etária, com professores convidados e turmas sem alunos identificados", id: "app-escola" },
  { texto: "Horta coletiva da turma, sem dado individual de nenhuma criança", id: "horta-coletiva" },
];

const nomeVivi = `${SITE.criadora.titulo} ${SITE.criadora.nome}`;

/** Os três pilares (nomes vindos de SITE.pilares), cada um levando à sua amostra. */
const PILARES = [
  { nome: SITE.pilares[0], Icone: IconePlantar, ancora: "#horta",
    texto: "Semear, regar e acompanhar o crescimento: a criança descobre de onde vem o alimento e aprende a cuidar." },
  { nome: SITE.pilares[1], Icone: IconeColher, ancora: "#jogo",
    texto: "A colheita vira festa: cores, cheiros e texturas para explorar com todos os sentidos." },
  { nome: SITE.pilares[2], Icone: IconeCozinhar, ancora: "#receita",
    texto: "Receitas simples e seguras, feitas junto com um adulto, transformam o que foi colhido em comida de verdade." },
] as const;

const COMO_FUNCIONA = [
  { titulo: "Garanta seu acesso", texto: "Deixe seu nome e e-mail e diga se é família, escola ou professor(a). Leva menos de um minuto." },
  { titulo: "Receba o convite", texto: "Enviamos o convite de acesso por e-mail, com os planos para famílias e escolas." },
  { titulo: "Comece com a mão na terra", texto: "Famílias e turmas começam pelas atividades de Plantar, Colher e Cozinhar, no ritmo de cada uma." },
];

const COMPROMISSOS = [
  { titulo: "Nada de propaganda para crianças", texto: "Sem anúncios, sem compras e sem links para fora no espaço das crianças." },
  { titulo: "O mínimo de dados", texto: "Da criança, só um apelido e a faixa etária, com autorização do responsável." },
  { titulo: "Conteúdo revisado por pessoas", texto: "Tudo o que chega às crianças passa pela equipe da Vivi antes." },
  { titulo: "Sem rastreamento", texto: "Este site não usa cookies de rastreamento nem anúncios que seguem você." },
];

const PERGUNTAS = [
  { p: "Como recebo o acesso?", r: "Garanta seu acesso no formulário desta página. Enviamos o convite por e-mail, por ordem de cadastro." },
  { p: "Quanto custa?", r: "Os planos para famílias e escolas vão junto com o convite de acesso. Cadastrar-se não gera nenhuma cobrança." },
  { p: "Para qual idade é?", r: `As atividades são pensadas para crianças de ${faixaEtariaTexto}, sempre com um adulto acompanhando.` },
  { p: "Precisamos ter quintal?", r: "Não. Dá para começar com vasos na janela ou germinando sementes dentro de casa. Faça o quiz “Que horta cabe na sua casa?” nesta página." },
  { p: "As experiências desta página guardam alguma informação?", r: "Não. O jogo, a horta, a receita, o quiz e o calendário funcionam só na sua tela: nada é guardado nem enviado." },
  { p: "Que dados vocês guardam no cadastro?", r: "Só o seu nome, seu e-mail e se você é família, escola ou professor(a). Não pedimos nada sobre as crianças." },
];

export default function LandingPage() {
  return (
    <>
      {/* ------------------------------- HERO ------------------------------- */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div>
          <p className="inline-flex rounded-full bg-milho/30 px-4 py-1.5 text-sm font-extrabold text-folha-escura">
            Educação ambiental e culinária na infância
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
            Plantar, colher e cozinhar: a natureza vira aprendizado na infância.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-tinta-suave sm:text-xl">
            A {SITE.nome} é a plataforma de educação ambiental e culinária infantil criada pela {nomeVivi}, para famílias e
            escolas com crianças de {faixaEtariaTexto}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#acesso-familia" className="inline-flex min-h-14 items-center justify-center rounded-full bg-terra px-7 text-lg font-extrabold text-white shadow-sm hover:bg-terra-escura">
              Garantir acesso da família
            </a>
            <a href="#acesso-escola" className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-folha px-7 text-lg font-extrabold text-folha hover:bg-folha hover:text-white">
              Quero para minha escola
            </a>
          </div>
          <a href="#experimente" className="mt-4 inline-flex min-h-11 items-center font-extrabold text-folha underline underline-offset-4">
            Ou experimente agora, aqui mesmo ↓
          </a>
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
            {PILARES.map(({ nome, Icone, texto, ancora }, i) => (
              <li key={nome} className="flex flex-col rounded-[var(--radius-bolha)] bg-creme p-6 shadow-sm">
                <Icone className="size-16" />
                <h3 className="mt-4 text-2xl font-semibold">
                  <span className="sr-only">{i + 1}. </span>
                  {nome}
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-tinta-suave">{texto}</p>
                <a href={ancora} className="mt-3 inline-flex min-h-11 items-center font-extrabold text-terra underline underline-offset-4">
                  Experimentar
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------- EXPERIMENTE ---------------------------- */}
      <section id="experimente" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="experimente-titulo">
        <h2 id="experimente-titulo" className="text-center text-3xl font-semibold sm:text-4xl">Experimente agora</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-tinta-suave">
          Amostras do método da Vivi para fazer com a criança, aqui mesmo: sem cadastro, sem cronômetro e sem pontos. Nada do que
          vocês escolherem é guardado.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <JogoSementePrato />
          <HortaVirtual />
          <ReceitaInterativa />
          <QuizHorta />
        </div>
        <div className="mt-6">
          <CalendarioPlantio />
        </div>
      </section>

      {/* -------------------------- O QUE A VIVILÂNDIA REÚNE -------------------------- */}
      <section id="plataforma" className="bg-white/60 py-16" aria-labelledby="plataforma-titulo">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="plataforma-titulo" className="text-center text-3xl font-semibold sm:text-4xl">O que a {SITE.nome} reúne</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-tinta-suave">
            Cada parte tem um selo honesto: o que você já pode experimentar nesta página e o que está em preparação.
          </p>
          <div className="mt-10">
            <Funcionalidades />
          </div>
        </div>
      </section>

      {/* ------------------------ FAMÍLIAS E ESCOLAS ------------------------ */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
        <article id="familias" className="flex flex-col rounded-[var(--radius-bolha)] bg-ceu/70 p-6 sm:p-8">
          <p className="text-sm font-extrabold tracking-wider text-folha uppercase">Para as famílias</p>
          <h2 className="mt-2 text-3xl font-semibold">Tempo junto, com a mão na terra</h2>
          <ul className="mt-4 grid flex-1 gap-3">
            {ITENS_FAMILIAS.map((i) => <ItemComSelo key={i.id} {...i} cor="bg-folha" />)}
          </ul>
          <a href="#acesso-familia" className="mt-6 inline-flex min-h-12 items-center self-start rounded-full bg-terra px-6 font-extrabold text-white hover:bg-terra-escura">
            Garantir acesso da família
          </a>
        </article>

        <article id="escolas" className="flex flex-col rounded-[var(--radius-bolha)] bg-areia p-6 sm:p-8">
          <p className="text-sm font-extrabold tracking-wider text-terra-escura uppercase">Para as escolas</p>
          <h2 className="mt-2 text-3xl font-semibold">Horta e cozinha no projeto pedagógico</h2>
          <ul className="mt-4 grid flex-1 gap-3">
            {ITENS_ESCOLAS.map((i) => <ItemComSelo key={i.id} {...i} cor="bg-terra" />)}
          </ul>
          <a href="#acesso-escola" className="mt-6 inline-flex min-h-12 items-center self-start rounded-full bg-folha px-6 font-extrabold text-white hover:bg-folha-escura">
            Quero a {SITE.nome} na minha escola
          </a>
        </article>
      </section>

      {/* ----------------------------- QUEM É A VIVI ----------------------------- */}
      <section id="vivi" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-[var(--radius-bolha)] bg-folha-escura p-6 text-creme sm:p-10 md:grid-cols-[auto_1fr]">
          {/* Monograma no lugar de foto (sem foto autorizada ainda: item L01.5). */}
          <div aria-hidden="true" className="mx-auto grid size-32 place-items-center rounded-full bg-milho font-[family-name:var(--font-titulo)] text-5xl font-bold text-folha-escura sm:size-40">
            VP
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-wider text-milho uppercase">Quem cria a {SITE.nome}</p>
            <h2 className="mt-2 text-3xl font-semibold text-creme sm:text-4xl">{nomeVivi}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-creme/90">
              Doutora e professora, a Vivi criou a {SITE.nome} para levar a horta e a cozinha para o dia a dia das crianças,
              em casa e na escola. Cada atividade nasce do olhar de quem estuda e vive a educação na infância.
            </p>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-creme px-6 font-extrabold text-folha-escura hover:bg-white">
              Acompanhe a Vivi no Instagram @{SITE.criadora.instagram}
            </a>
          </div>
        </div>
      </section>

      {/* ----------------------------- COMO FUNCIONA ----------------------------- */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="como-titulo">
        <h2 id="como-titulo" className="text-center text-3xl font-semibold sm:text-4xl">Como funciona o acesso</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {COMO_FUNCIONA.map((c, i) => (
            <li key={c.titulo} className="rounded-[var(--radius-bolha)] bg-white p-6 shadow-sm">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-terra font-[family-name:var(--font-titulo)] text-xl font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-texto)] text-lg font-extrabold text-folha-escura">{c.titulo}</h3>
              <p className="mt-1 text-tinta-suave">{c.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ----------------------------- COMPROMISSOS ----------------------------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="compromissos-titulo">
        <h2 id="compromissos-titulo" className="text-center text-3xl font-semibold sm:text-4xl">Feita com cuidado, do começo ao fim</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPROMISSOS.map((c) => (
            <li key={c.titulo} className="rounded-[var(--radius-bolha)] border-2 border-areia bg-white p-6">
              <h3 className="font-[family-name:var(--font-texto)] text-lg font-extrabold text-folha-escura">{c.titulo}</h3>
              <p className="mt-2 text-tinta-suave">{c.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ----------------------------- ACESSO ----------------------------- */}
      <section id="acesso" className="bg-areia/60 py-16">
        {/* Âncora antiga mantida: links já divulgados com #lista-de-espera continuam caindo aqui. */}
        <span id="lista-de-espera" aria-hidden="true" />
        {/* Âncoras dos botões "família" e "escola": o formulário lê o final do endereço e marca o perfil. */}
        <span id="acesso-familia" aria-hidden="true" />
        <span id="acesso-escola" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Garanta seu acesso</h2>
            <p className="mt-4 text-lg leading-relaxed text-tinta-suave">
              Deixe seu contato e enviamos o convite de acesso da {SITE.nome} por e-mail, com os planos para famílias e escolas.
              Cadastrar-se não gera nenhuma cobrança.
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
                <span aria-hidden="true" className="text-2xl text-terra transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-tinta-suave">{r}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center text-tinta-suave">
          Quer saber como cuidamos dos seus dados? Leia a{" "}
          <Link href="/privacidade" className="font-semibold text-terra underline underline-offset-4">política de privacidade</Link>.
        </p>
      </section>
    </>
  );
}
