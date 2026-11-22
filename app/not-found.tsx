/** Página "não encontrada", com o visual da Vivilândia. */
import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-semibold">Essa página ainda não brotou</h1>
      <p className="mt-4 text-lg text-tinta-suave">O endereço pode estar errado ou a página mudou de lugar.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-terra px-6 font-extrabold text-white">
        Ir para a página inicial
      </Link>
    </main>
  );
}
