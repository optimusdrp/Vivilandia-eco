import type { NextConfig } from "next";
import { NAO_INDEXAR, emAmbienteDeTestes } from "./lib/ambiente";
import { montarCsp } from "./lib/seguranca/csp";

// Regras da CSP e a única exceção (prévia do AI Studio, só em desenvolvimento): lib/seguranca/csp.ts.
const csp = montarCsp();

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
