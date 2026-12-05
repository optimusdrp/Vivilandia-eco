/**
 * Regras do Firestore (firestore.rules): o navegador e o app nunca acessam o banco.
 *
 * Só o servidor, com o Admin SDK e a conta de serviço, lê e grava (ele não passa pelas regras).
 * Este teste confere o arquivo de regras sem emulador; o teste de verdade contra o emulador
 * fica em tests/integracao (npm run db:regras, precisa de Java).
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const raiz = process.cwd();
// Sem comentários, para "if false" num comentário não enganar o teste.
const regras = readFileSync(join(raiz, "firestore.rules"), "utf8").replace(/\/\/.*$/gm, "");
const allows = [...regras.matchAll(/allow\s+([^:]+):\s*if\s+([^;]+);/g)].map((m) => ({ ops: m[1]!.trim(), cond: m[2]!.trim() }));

describe("firestore.rules", () => {
  it("usa a versão 2 das regras", () => {
    expect(regras).toMatch(/rules_version\s*=\s*'2'/);
  });

  it("cobre todos os documentos e nega leitura e escrita", () => {
    expect(regras).toMatch(/match \/\{documento=\*\*\}/);
    expect(allows).toEqual([{ ops: "read, write", cond: "false" }]);
  });

  it("nenhuma regra libera acesso (nada de if true, request.auth ou condição aberta)", () => {
    expect(allows.every((a) => a.cond === "false")).toBe(true);
    // "allow read;" sem condição libera tudo: toda linha allow precisa ter "if".
    expect(regras).not.toMatch(/allow\s+[a-z, ]+\s*;/);
  });

  it("firebase.json aponta para estas regras e o emulador fica só na própria máquina", () => {
    const cfg = JSON.parse(readFileSync(join(raiz, "firebase.json"), "utf8"));
    expect(cfg.firestore.rules).toBe("firestore.rules");
    expect(cfg.emulators.firestore.host).toBe("127.0.0.1");
  });
});
