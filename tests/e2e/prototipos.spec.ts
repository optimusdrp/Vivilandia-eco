/**
 * Protótipos de layout: todas as telas abrem, têm título e cabem na largura (computador e celular 360 px).
 * O espaço da criança não tem link para a loja nem para fora do site.
 */
import { expect, test } from "@playwright/test";

const ROTAS = [
  "", "/entrar", "/entrar/criar-conta", "/entrar/quem-usa", "/entrar/verificacao",
  "/pais", "/pais/atividades", "/pais/criancas", "/pais/assinatura",
  "/crianca", "/crianca/atividade", "/crianca/pausa", "/crianca/radio", "/crianca/biblioteca", "/crianca/biblioteca/leitor",
  "/escola", "/escola/turmas", "/escola/equipe", "/escola/licenca",
  "/professor", "/professor/plano", "/professor/projetor",
  "/backoffice", "/backoffice/catalogo", "/backoffice/editor", "/backoffice/registro",
  "/loja", "/loja/produto", "/loja/carrinho",
];

test("todas as telas de protótipo abrem e cabem na largura", async ({ page }) => {
  test.setTimeout(120_000);
  for (const r of ROTAS) {
    const resposta = await page.goto(`/prototipo${r}`);
    expect(resposta?.status(), r).toBe(200);
    await expect(page.getByTestId("etiqueta-prototipo"), r).toBeVisible();
    const [larg, janela] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(larg, `rolagem lateral em ${r}`).toBeLessThanOrEqual(janela!);
  }
});

test("espaço da criança: sem link para a loja nem para fora do site", async ({ page }) => {
  for (const r of ["/crianca", "/crianca/atividade", "/crianca/pausa", "/crianca/radio", "/crianca/biblioteca", "/crianca/biblioteca/leitor"]) {
    await page.goto(`/prototipo${r}`);
    const links = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    expect(links.filter((h) => /loja|^https?:/.test(h)), r).toEqual([]);
  }
});
