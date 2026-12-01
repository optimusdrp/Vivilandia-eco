/**
 * Grava a landing num celular de 360 px usando as 5 experiências de verdade (jogo, horta, receita, quiz e calendário).
 * Saída: quadros JPEG a 15 por segundo + roteiro.json com o arquivo de cada quadro e o instante de cada toque
 * (os toques viram os "cliques" da trilha sonora).
 * Uso: node gravar-celular.mjs <url-do-site> <pasta-saida> <inicio-no-video-em-segundos>
 */
import { chromium } from "@playwright/test";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const [BASE = "http://localhost:3300", OUT = "/tmp/celular", INICIO = "3.2"] = process.argv.slice(2);
const FPS = 15, POR_EXPERIENCIA = 43; // 43 quadros = 2,87 s por experiência
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
const p = await ctx.newPage();
await p.goto(BASE + "/?origem=video", { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
// Marca de toque: um círculo que aparece onde o dedo tocou e some em poucos quadros.
await p.evaluate(() => {
  const d = document.createElement("div");
  d.id = "toque";
  Object.assign(d.style, { position: "fixed", width: "46px", height: "46px", marginLeft: "-23px", marginTop: "-23px", borderRadius: "50%", background: "rgba(244,185,66,.55)", border: "3px solid #b14a22", zIndex: 99999, pointerEvents: "none", opacity: "0" });
  document.body.append(d);
});

const quadros = [], toques = [];
let n = 0, naExperiencia = 0, experiencia = 0;
const tempo = () => Number(INICIO) + n / FPS;
async function quadro(vezes = 1) {
  for (let i = 0; i < vezes; i++) {
    // o círculo de toque vai sumindo
    await p.evaluate(() => { const d = document.getElementById("toque"); d.style.opacity = String(Math.max(0, Number(d.style.opacity) - 0.22)); });
    const arq = `${OUT}/${String(n).padStart(4, "0")}.jpg`;
    await p.screenshot({ path: arq, type: "jpeg", quality: 90 });
    quadros.push({ arquivo: arq, experiencia });
    n++; naExperiencia++;
  }
}
/** Toca num elemento: mostra o círculo, registra o instante e clica de verdade. */
async function tocar(loc, depois = 6) {
  await loc.scrollIntoViewIfNeeded();
  const box = await loc.boundingBox();
  await p.evaluate(([x, y]) => Object.assign(document.getElementById("toque").style, { left: x + "px", top: y + "px", opacity: "1.2" }), [box.x + box.width / 2, box.y + box.height / 2]);
  toques.push(Number(tempo().toFixed(3)));
  await loc.click();
  await quadro(depois);
}
/** Começa uma experiência: rola até ela (com o cabeçalho fixo descontado). */
async function abrir(seletor, folga = 70) {
  await p.evaluate(([s, f]) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY - f), [seletor, folga]);
  naExperiencia = 0;
}
/** Completa a experiência até POR_EXPERIENCIA quadros, segurando a última tela. */
async function fechar() {
  await quadro(Math.max(0, POR_EXPERIENCIA - naExperiencia));
  experiencia++;
}

// 1. Jogo da semente ao prato
await abrir("#jogo");
const jogo = p.locator("#jogo");
await quadro(5);
for (const etapa of ["Semear", "Regar e cuidar", "Colher", "Lavar", "Preparar e saborear"]) await tocar(jogo.getByRole("button", { name: new RegExp(`^${etapa}`) }), 5);
await fechar();

// 2. Horta virtual
await abrir("#horta");
const horta = p.locator("#horta");
await quadro(4);
await tocar(horta.getByRole("button", { name: "Alface" }), 6);
await tocar(horta.getByRole("button", { name: /Regar/ }), 6);
for (let i = 0; i < 3; i++) await tocar(horta.getByRole("button", { name: "Ver a próxima etapa" }), 6);
await fechar();

// 3. Receita sem fogo
await abrir("#receita");
const receita = p.locator("#receita");
await quadro(5);
await tocar(receita.getByRole("button", { name: "4", exact: true }), 9);
await tocar(receita.getByRole("button", { name: "6", exact: true }), 9);
await p.evaluate(() => scrollBy(0, 260));
await quadro(3);
await tocar(receita.getByRole("checkbox").first(), 6);
await fechar();

// 4. Quiz: que horta cabe na sua casa?
await abrir("#quiz");
const quiz = p.locator("#quiz");
await quadro(4);
await tocar(quiz.getByText("Uma janela ou parapeito"), 6);
await tocar(quiz.getByText("De 3 a 5 horas"), 6);
await tocar(quiz.getByText("Uns minutinhos por dia"), 4);
await p.getByTestId("quiz-resultado").scrollIntoViewIfNeeded();
await quadro(3);
await fechar();

// 5. Calendário de plantio
await abrir("#calendario");
const cal = p.locator("#calendario");
await quadro(5);
await tocar(cal.getByLabel("Região"), 2);
await cal.getByLabel("Região").selectOption("sudeste");
await quadro(8);
await tocar(cal.getByLabel("Mês"), 2);
await cal.getByLabel("Mês").selectOption("5");
await quadro(6);
await p.evaluate(() => scrollBy(0, 220));
await fechar();

writeFileSync(`${OUT}/roteiro.json`, JSON.stringify({ fps: FPS, inicio: Number(INICIO), porExperiencia: POR_EXPERIENCIA, quadros, toques }, null, 1));
console.log("quadros:", n, "toques:", toques.length, "duração:", (n / FPS).toFixed(2), "s");
await b.close();
