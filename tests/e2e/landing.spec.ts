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

test("garante o acesso pelo formulário (com JavaScript)", async ({ page }, info) => {
  await page.goto("/?origem=teste-e2e");
  const form = page.locator("#acesso form");
  await form.getByLabel("Seu nome").fill("Responsável Teste");
  await form.getByLabel("Seu e-mail").fill(emailUnico(info));
  await form.getByText("Família (mãe, pai ou responsável)").click();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Garantir meu acesso" }).click();
  await expect(page.getByTestId("lista-sucesso")).toBeVisible();
});

test("mostra o que falta quando o formulário vem incompleto", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("#acesso form");
  await form.getByLabel("Seu e-mail").fill("sem-arroba");
  await form.getByRole("button", { name: "Garantir meu acesso" }).click();
  await expect(form.getByRole("alert")).toContainText("Confira os campos");
  await expect(form.getByText("Confira o e-mail")).toBeVisible();
  await expect(form.getByText("Precisamos da sua autorização")).toBeVisible();
});

test("não grava cookies ao visitar e se inscrever", async ({ page, context }, info) => {
  await page.goto("/");
  const form = page.locator("#acesso form");
  await form.getByLabel("Seu nome").fill("Responsável Teste");
  await form.getByLabel("Seu e-mail").fill(emailUnico(info));
  await form.getByText("Escola (direção ou coordenação)").click();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Garantir meu acesso" }).click();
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
    for (const titulo of ["Três verbos, um jeito de aprender", "Experimente agora", "O que a Vivilândia reúne", "Dúvidas frequentes"]) {
      await expect(page.getByRole("heading", { name: titulo })).toBeVisible();
    }
    const form = page.locator("#acesso form");
    await form.getByLabel("Seu nome").fill("Responsável Teste");
    await form.getByLabel("Seu e-mail").fill(emailUnico(info));
    await form.getByText("Professora ou professor").click();
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Garantir meu acesso" }).click();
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

/* ------------------------- Landing definitiva e experiências ------------------------- */

test("não trata mais a plataforma como 'em breve'", async ({ page }) => {
  await page.goto("/");
  const texto = await page.locator("main").innerText();
  expect(texto).not.toMatch(/em breve|pré-lançamento|lista de espera aberta/i);
});

test("selos de situação vêm dos dados e cada 'Experimente aqui' leva a uma amostra que existe", async ({ page }) => {
  await page.goto("/");
  const cartoes = page.locator("#plataforma li[data-situacao]");
  expect(await cartoes.count()).toBeGreaterThan(5);
  const ancoras = await page.locator('#plataforma li[data-situacao="experimente"] a').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  for (const a of ancoras) expect(await page.locator(a!).count()).toBe(1);
  await expect(page.locator('#plataforma li[data-situacao="em-preparacao"]').first()).toContainText("Em preparação");
});

test("botão da escola marca o perfil escola no formulário", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Quero para minha escola" }).first().click();
  await expect(page.locator('#acesso input[value="escola"]')).toBeChecked();
});

test("jogo da semente ao prato: erro vira dica e a ordem certa termina", async ({ page }) => {
  await page.goto("/");
  const jogo = page.locator("#jogo");
  await jogo.getByRole("button", { name: /^Colher/ }).click();
  await expect(page.getByTestId("jogo-aviso")).toContainText("Quase");
  for (const etapa of ["Semear", "Regar e cuidar", "Colher", "Lavar", "Preparar e saborear"]) {
    await jogo.getByRole("button", { name: new RegExp(`^${etapa}`) }).click();
  }
  await expect(page.getByTestId("jogo-aviso")).toContainText("Da semente ao prato!");
  await expect(jogo.getByRole("button", { name: "Jogar de novo" })).toBeVisible();
});

test("horta virtual chega à colheita sem perder nada", async ({ page }) => {
  await page.goto("/");
  const horta = page.locator("#horta");
  await horta.getByRole("button", { name: "Alface" }).click();
  await horta.getByRole("button", { name: /Regar/ }).click();
  for (let i = 0; i < 3; i++) await horta.getByRole("button", { name: "Ver a próxima etapa" }).click();
  await expect(page.getByTestId("horta-etapa")).toContainText("Hora da colheita");
  await expect(page.getByTestId("horta-etapa")).toContainText("dia 50");
});

test("receita ajusta porções e celebra ao marcar todos os passos", async ({ page }) => {
  await page.goto("/");
  const receita = page.locator("#receita");
  await receita.getByRole("button", { name: "4", exact: true }).click();
  await expect(page.getByTestId("receita-ingredientes")).toContainText("12 folhas de alface");
  const caixas = receita.getByRole("checkbox");
  for (let i = 0; i < (await caixas.count()); i++) await caixas.nth(i).check();
  await expect(page.getByTestId("receita-pronta")).toContainText("Salada pronta");
});

test("quiz sugere uma horta e o calendário mostra o que plantar", async ({ page }) => {
  await page.goto("/");
  const quiz = page.locator("#quiz");
  await quiz.getByText("Uma janela ou parapeito").click();
  await quiz.getByText("De 3 a 5 horas").click();
  await quiz.getByText("Uns minutinhos por dia").click();
  await expect(page.getByTestId("quiz-resultado")).toContainText("Horta de janela");

  const cal = page.locator("#calendario");
  await cal.getByLabel("Região").selectOption("sudeste");
  await cal.getByLabel("Mês").selectOption("5");
  await expect(page.getByTestId("calendario-resultado")).toContainText("Rabanete");
});

test.describe("experiências sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("o conteúdo das amostras aparece e o calendário completo está no HTML", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#receita")).toContainText("Cortar os tomatinhos em 4 pedaços");
    await expect(page.locator("#jogo")).toContainText("Semear");
    await page.locator("#calendario summary").click();
    await expect(page.locator("#calendario table")).toContainText("Tomate-cereja");
  });
});
