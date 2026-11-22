// Testes de tela em dois projetos: "computador" e "celular" (360 px de largura).
// PW_CHROME_CHANNEL=chrome usa o Chrome instalado na máquina, quando o Chromium do Playwright não estiver baixado.
import { defineConfig, devices } from "@playwright/test";

const channel = process.env.PW_CHROME_CHANNEL || undefined;
const PORT = Number(process.env.PORT_E2E || 3100);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}`, channel },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"], channel } },
    {
      name: "celular",
      use: { ...devices["Pixel 5"], viewport: { width: 360, height: 740 }, channel },
    },
  ],
  // Os testes rodam contra o build de produção, com a lista de espera em memória
  // (LEADS_STORE=memoria só é aceito fora da produção da Vercel).
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
    env: { LEADS_STORE: "memoria" },
  },
});
