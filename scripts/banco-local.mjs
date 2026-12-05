/**
 * Liga o banco local (emulador do Firestore) para o projeto fictício "demo-vivilandia".
 *
 * - Os dados de teste ficam em .firebase/dados-locais (fora do Git) e voltam na próxima vez:
 *   o emulador salva ao desligar (Ctrl+C) e este script só pede para importar se já houver dados salvos.
 * - Projeto "demo-": o emulador nunca fala com a nuvem, mesmo que alguém tenha feito login no Firebase.
 * - Precisa de Java 11 ou mais novo (o emulador é um programa Java).
 * Uso: npm run db:iniciar
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const PASTA = ".firebase/dados-locais";
const args = ["--yes", "firebase-tools@14", "emulators:start", "--only", "firestore", "--project", "demo-vivilandia", `--export-on-exit=${PASTA}`];
if (existsSync(`${PASTA}/firebase-export-metadata.json`)) args.push(`--import=${PASTA}`);

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const processo = spawn(npx, args, { stdio: "inherit", shell: process.platform === "win32" });
processo.on("exit", (codigo) => process.exit(codigo ?? 0));
