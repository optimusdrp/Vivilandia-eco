/**
 * Filma o Story (story.html) quadro a quadro: render(t) e uma foto JPEG (qualidade 92) por quadro.
 * Uso: node story.mjs <story.html> <pasta-quadros> [segundos separados por vírgula para prévia]
 */
import { chromium } from "@playwright/test";
import { mkdirSync, rmSync } from "node:fs";
const [ARQ, OUT, PREVIA] = process.argv.slice(2); // ARQ: caminho absoluto do story.html
const DUR = 24, FPS = 30; // vídeo 3: 24 s
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto("file://" + ARQ);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
if (PREVIA) {
  mkdirSync(OUT, { recursive: true });
  for (const s of PREVIA.split(",")) { await p.evaluate((t) => window.render(t), Number(s)); await p.screenshot({ path: `${OUT}/previa-${s}.jpg`, type: "jpeg", quality: 85 }); }
} else {
  rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
  for (let i = 0; i < DUR * FPS; i++) {
    await p.evaluate((t) => window.render(t), i / FPS);
    await p.screenshot({ path: `${OUT}/${String(i).padStart(5, "0")}.jpg`, type: "jpeg", quality: 92 });
  }
}
console.log("fontes:", await p.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).join(",")));
await b.close();
