/**
 * Filma o Story 2 quadro a quadro: para cada quadro, coloca na tela do celular a gravação certa
 * (roteiro.json de gravar-celular.mjs), chama render(t) e tira uma foto JPEG (qualidade 92).
 * Uso: node filmar.mjs <story.html absoluto> <roteiro.json> <pasta-quadros> [segundos para prévia]
 */
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync, rmSync } from "node:fs";

const [ARQ, ROTEIRO, OUT, PREVIA] = process.argv.slice(2);
const R = JSON.parse(readFileSync(ROTEIRO, "utf8"));
const DUR = 22, FPS = 30;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto("file://" + ARQ);
await p.evaluate(() => document.fonts.ready);

/** Quadro da gravação do celular para o instante t (fica no primeiro/último fora do intervalo). */
const telaPara = (t) => {
  const i = Math.max(0, Math.min(R.quadros.length - 1, Math.floor((t - R.inicio) * R.fps)));
  return R.quadros[i].arquivo;
};
async function desenhar(t) {
  await p.evaluate(async ([t, a]) => { await window.tela(a); window.render(t); }, [t, telaPara(t)]);
}
mkdirSync(OUT, { recursive: true });
if (PREVIA) {
  for (const s of PREVIA.split(",")) { await desenhar(Number(s)); await p.screenshot({ path: `${OUT}/previa-${s}.jpg`, type: "jpeg", quality: 85 }); }
} else {
  rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
  for (let i = 0; i < DUR * FPS; i++) { await desenhar(i / FPS); await p.screenshot({ path: `${OUT}/${String(i).padStart(5, "0")}.jpg`, type: "jpeg", quality: 92 }); }
}
await b.close();
