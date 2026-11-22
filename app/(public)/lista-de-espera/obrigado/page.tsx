/**
 * Confirmação da lista de espera para quem enviou o formulário sem JavaScript
 * (com JavaScript, a confirmação aparece no próprio formulário).
 */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Você está na lista", robots: { index: false } };

export default function ObrigadoPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6" data-testid="lista-sucesso">
      <h1 className="text-4xl font-semibold">Prontinho, você está na lista! 🌱</h1>
      <p className="mt-4 text-lg text-tinta-suave">Vamos avisar por e-mail quando a Vivilândia abrir.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-extrabold text-white hover:bg-terra-escura">
        Voltar para a página inicial
      </Link>
    </section>
  );
}
