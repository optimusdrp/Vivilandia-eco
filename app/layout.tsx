/**
 * Layout raiz de todo o ecossistema (landing, pais, escola, crianças e backoffice).
 * Aqui ficam só o idioma, as fontes e os metadados gerais.
 */
import type { Metadata, Viewport } from "next";
// Fontes servidas pelo próprio site (pacotes @fontsource), sem chamadas a terceiros.
import "@fontsource-variable/fraunces";
import "@fontsource-variable/nunito";
import "./globals.css";
import { SITE, faixaEtariaTexto } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE.nome}: plantar, colher e cozinhar na infância`,
    template: `%s | ${SITE.nome}`,
  },
  description:
    `Plataforma de educação ambiental e culinária infantil criada pela ${SITE.criadora.titulo} ${SITE.criadora.nome}, para famílias e escolas com crianças de ${faixaEtariaTexto}, com jogo, horta, receita e calendário de plantio para experimentar. Garanta seu acesso.`,
  icons: { icon: "/icone.svg" },
};

export const viewport: Viewport = {
  themeColor: "#fff8ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
