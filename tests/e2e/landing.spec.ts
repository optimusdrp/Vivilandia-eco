/**
 * Testes de tela da landing, rodados nos projetos "computador" e "celular" (360 px).
 * Usam e-mails fictícios de adultos; nenhum dado de criança.
 */
import { expect, test } from "@playwright/test";

// E-mail único por execução e por projeto, para não colidir entre testes paralelos.
const emailUnico = (info: { project: { name: string }; workerIndex: number }) =>
  `teste-${info.project.name}-${info.workerIndex}-${Date.now()}@exemplo.com`;

// Cada teste simula um visitante diferente: o limite de 5 envios por visitante
// (proteção anti-spam) não deve misturar os testes entre si.
test.beforeEach(async ({ context }, info) => {
  const n = info.workerIndex * 1000 + Math.floor(Math.random() * 1000);
  await context.setExtraHTTPHeaders({ "x-forwarded-for": `10.20.${n % 250}.${(n * 7) % 250}` });
});

test("abre a landing com o título principal e sem rolagem lateral", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Plantar, colher e cozinhar");
  const larguras = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(larguras[0]).toBeLessThanOrEqual(larguras[1] ?? 0);
});

test("não tem link para áreas internas", async ({ page }) => {
  await page.goto("/");
  const links = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
  expect(links.some((h) => /backoffice|admin/i.test(h))).toBe(false);
});

test("entra na lista de espera (com JavaScript)", async ({ page }, info) => {
  await page.goto("/?origem=teste-e2e");
  const form = page.locator("#lista-de-espera form");
  await form.getByLabel("Seu nome").fill("Responsável Teste");
  await form.getByLabel("Seu e-mail").fill(emailUnico(info));
  await form.getByText("Família (mãe, pai ou responsável)").click();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Quero ser avisado(a)" }).click();
  await expect(page.getByTestId("lista-sucesso")).toBeVisible();
});

test("mostra o que falta quando o formulário vem incompleto", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("#lista-de-espera form");
  await form.getByLabel("Seu e-mail").fill("sem-arroba");
  await form.getByRole("button", { name: "Quero ser avisado(a)" }).click();
  await expect(form.getByRole("alert")).toContainText("Confira os campos");
  await expect(form.getByText("Confira o e-mail")).toBeVisible();
  await expect(form.getByText("Precisamos da sua autorização")).toBeVisible();
});

test("não grava cookies ao visitar e se inscrever", async ({ page, context }, info) => {
  await page.goto("/");
  const form = page.locator("#lista-de-espera form");
  await form.getByLabel("Seu nome").fill("Responsável Teste");
  await form.getByLabel("Seu e-mail").fill(emailUnico(info));
  await form.getByText("Escola (direção ou coordenação)").click();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Quero ser avisado(a)" }).click();
  await expect(page.getByTestId("lista-sucesso")).toBeVisible();
  expect(await context.cookies()).toEqual([]);
});

test("abre a política de privacidade", async ({ page }) => {
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidade");
  await expect(page.getByText("Não pedimos nenhum dado de crianças")).toBeVisible();
});

test.describe("sem JavaScript", () => {
  // reducedMotion desliga a rolagem suave: sem isso o Playwright às vezes tenta clicar
  // enquanto a página ainda está rolando (instabilidade só do teste, não da página).
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });

  test("todo o conteúdo aparece e o formulário funciona", async ({ page }, info) => {
    await page.goto("/");
    for (const titulo of ["Três verbos, um jeito de aprender", "Dúvidas frequentes"]) {
      await expect(page.getByRole("heading", { name: titulo })).toBeVisible();
    }
    const form = page.locator("#lista-de-espera form");
    await form.getByLabel("Seu nome").fill("Responsável Teste");
    await form.getByLabel("Seu e-mail").fill(emailUnico(info));
    await form.getByText("Professora ou professor").click();
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Quero ser avisado(a)" }).click();
    await expect(page).toHaveURL(/\/lista-de-espera\/obrigado$/);
    await expect(page.getByTestId("lista-sucesso")).toBeVisible();
  });
});

test.describe("com movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });

  test("nenhuma animação roda", async ({ page }) => {
    await page.goto("/");
    const animacoes = await page.evaluate(() =>
      [...document.querySelectorAll(".balanco, .vapor, .sol-gira")].map((el) => getComputedStyle(el).animationName),
    );
    expect(animacoes.length).toBeGreaterThan(0);
    expect(animacoes.every((n) => n === "none")).toBe(true);
  });
});
