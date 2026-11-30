/**
 * Índice dos protótipos de layout: uma porta para cada aplicação do ecossistema.
 */
import Link from "next/link";
import { MarcaBroto } from "@/components/public/Ilustracoes";

const LAYOUTS = [
  { href: "/prototipo/entrar", nome: "Autenticação", desc: "Entrar, criar conta da família, quem vai usar agora e verificação em duas etapas.", emoji: "🔑", telas: 4 },
  { href: "/prototipo/pais", nome: "App dos pais", desc: "Painel da semana, atividades, perfis das crianças com privacidade e assinatura.", emoji: "👨‍👩‍👧", telas: 4 },
  { href: "/prototipo/crianca", nome: "Vivilândia das crianças", desc: "Início com ícones grandes, atividade com áudio e hora de pausar.", emoji: "🌻", telas: 3 },
  { href: "/prototipo/escola", nome: "App da escola", desc: "Painel da coordenação, turmas, equipe e licença.", emoji: "🏫", telas: 4 },
  { href: "/prototipo/professor", nome: "App do professor", desc: "Minhas turmas, plano de aula com BNCC e modo projetor.", emoji: "🧑‍🏫", telas: 3 },
  { href: "/prototipo/backoffice", nome: "Backoffice", desc: "Painel da equipe, catálogo com publicação agendada, editor com prévia e registro de ações.", emoji: "🗂️", telas: 4 },
  { href: "/prototipo/loja", nome: "Loja (e-commerce)", desc: "Vitrine, produto e carrinho com Pix ou cartão.", emoji: "🛍️", telas: 3 },
  { href: "/prototipo/crianca/radio", nome: "Rádio da Vivi", desc: "Canções e histórias para ouvir, sem tocar sem parar.", emoji: "📻", telas: 1 },
  { href: "/prototipo/crianca/biblioteca", nome: "Biblioteca e livros-jogo", desc: "Estante de livros e leitor com escolhas por imagem e áudio.", emoji: "📚", telas: 2 },
];

export default function IndicePrototipos() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <div className="mb-10 flex items-center gap-3">
        <MarcaBroto className="size-12" />
        <div>
          <h1 className="text-4xl font-semibold">Layouts do ecossistema</h1>
          <p className="text-tinta-suave">Protótipos só de visual, com dados fictícios, para apresentação e aprovação.</p>
        </div>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LAYOUTS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex h-full flex-col gap-3 rounded-[var(--radius-bolha)] bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:ring-terra">
              <span aria-hidden="true" className="text-4xl">
                {l.emoji}
              </span>
              <span className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">{l.nome}</span>
              <span className="text-tinta-suave">{l.desc}</span>
              <span className="mt-auto text-sm font-bold text-terra">
                {l.telas} {l.telas === 1 ? "tela" : "telas"} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
