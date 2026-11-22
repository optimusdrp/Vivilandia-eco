/**
 * Página de erro da lista de espera para envios sem JavaScript.
 * Só mostra mensagens fixas conforme o "motivo" (nada do que veio na URL é exibido).
 */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Não deu certo", robots: { index: false } };

const MENSAGENS: Record<string, string> = {
  dados: "Algum campo ficou incompleto. Confira nome, e-mail, perfil e a autorização, e tente de novo.",
  limite: "Recebemos muitas tentativas seguidas. Espere alguns minutos e tente de novo.",
  indisponivel: "Não conseguimos guardar agora. Tente de novo daqui a pouco.",
  origem: "Não foi possível enviar daqui. Volte para a página inicial e tente de novo.",
};

export default async function ErroPage({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  const { motivo } = await searchParams;
  const mensagem = MENSAGENS[motivo ?? ""] ?? MENSAGENS.indisponivel;
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-4xl font-semibold">Ops, não deu certo</h1>
      <p className="mt-4 text-lg text-tinta-suave" role="alert">{mensagem}</p>
      <Link href="/#lista-de-espera" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-extrabold text-white hover:bg-terra-escura">
        Tentar de novo
      </Link>
    </section>
  );
}
