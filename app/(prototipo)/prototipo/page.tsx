"use client";

/**
 * Índice dos aplicativos do ecossistema Vivilândia, conectado ao Firebase Authentication e Firestore.
 */
import Link from "next/link";
import { MarcaBroto } from "@/components/public/Ilustracoes";
import { useFirebase } from "@/components/firebase/FirebaseProvider";
import { BannerLoginApp } from "@/components/firebase/ContaFirebase";

const LAYOUTS = [
  { href: "/prototipo/entrar", nome: "Autenticação", desc: "Entrar com Google, configurar conta da família e escolher quem vai usar.", emoji: "🔑", telas: 4 },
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
  const { user, profile, authReady, isAdmin, signOutUser } = useFirebase();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MarcaBroto className="size-12" />
          <div>
            <h1 className="text-4xl font-semibold">Ecossistema Vivilândia</h1>
            <p className="text-tinta-suave">Todos os aplicativos integrados ao Firebase Authentication e Cloud Firestore.</p>
          </div>
        </div>
        {authReady && user && (
          <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-areia">
            <span className="grid size-9 place-items-center rounded-full bg-folha text-sm font-bold text-white">
              {(profile?.displayName?.[0] ?? user.displayName?.[0] ?? "V").toUpperCase()}
            </span>
            <div className="text-sm">
              <p className="font-bold text-folha-escura">
                {profile?.displayName ?? user.displayName} {isAdmin && <span className="text-xs text-terra">(Admin)</span>}
              </p>
              <p className="text-xs text-tinta-suave">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="ml-2 rounded-full border border-folha/30 px-3 py-1 text-xs font-bold text-folha-escura hover:bg-areia"
            >
              Sair
            </button>
          </div>
        )}
      </div>

      <BannerLoginApp mensagem="Entre com sua conta Google para sincronizar dados de família, escola, loja e backoffice no Firestore." />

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
