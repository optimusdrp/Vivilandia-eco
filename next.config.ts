import type { NextConfig } from "next";
import { NAO_INDEXAR, emAmbienteDeTestes } from "./lib/ambiente";

/**
 * Cabeçalhos de segurança para todas as páginas.
 * - A página não carrega nada de outros domínios (fontes e imagens são servidas pelo próprio site).
 * - frame-ancestors 'none' impede que outro site "embrulhe" a Vivilândia num iframe.
 * - form-action 'self' garante que o formulário só envia para o nosso servidor.
 * Em desenvolvimento o Next precisa de 'unsafe-eval' para o recarregamento rápido.
 */
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          // Ambiente de testes: pede aos buscadores para não indexar (lido no build/start do servidor).
          ...(emAmbienteDeTestes() ? [{ key: "X-Robots-Tag", value: NAO_INDEXAR }] : []),
        ],
      },
    ];
  },
};

export default nextConfig;
