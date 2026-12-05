// Testes de integração com o emulador do Firestore (precisa de Java 11+).
// Rodam com: npm run db:regras (o firebase-tools liga o emulador, roda os testes e desliga).
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/unit/stubs/server-only.ts", import.meta.url)),
    },
  },
  test: { include: ["tests/integracao/**/*.test.ts"], environment: "node", testTimeout: 20000 },
});
