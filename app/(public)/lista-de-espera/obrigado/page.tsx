/**
 * Confirmação do cadastro de acesso para quem enviou o formulário sem JavaScript
 * (com JavaScript, a confirmação aparece no próprio formulário).
 */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Acesso garantido", robots: { index: false } };

export default function ObrigadoPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6" data-testid="lista-sucesso">
      <h1 className="text-4xl font-semibold">Acesso garantido! 🌱</h1>
      <p className="mt-4 text-lg text-tinta-suave">Enviamos o convite de acesso por e-mail, por ordem de cadastro.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-extrabold text-white hover:bg-terra-escura">
        Voltar para a página inicial
      </Link>
    </section>
  );
}
