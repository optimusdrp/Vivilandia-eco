/**
 * Moldura das páginas públicas (landing, privacidade, páginas da lista de espera).
 * Link "Pular para o conteúdo" ajuda quem navega pelo teclado ou leitor de tela.
 */
import { Cabecalho } from "@/components/public/Cabecalho";
import { Rodape } from "@/components/public/Rodape";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-folha px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">{children}</main>
      <Rodape />
    </>
  );
}
