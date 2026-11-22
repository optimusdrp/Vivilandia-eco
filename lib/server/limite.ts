/**
 * Limite de tentativas por visitante (anti-spam simples, só no servidor).
 *
 * - O IP nunca é guardado como está: vira um resumo (hash) com um "sal" que muda
 *   a cada processo, e some sozinho depois da janela de tempo.
 * - Fica na memória do processo. Na Vercel cada instância tem a sua memória, então
 *   isto segura abusos simples, não ataques distribuídos (risco registrado no guia).
 */
import "server-only";
import { createHash, randomBytes } from "node:crypto";

const SAL = randomBytes(16).toString("hex");

export type Limitador = {
  /** true = pode seguir; false = passou do limite. */
  permitir(chaveBruta: string, agora?: number): boolean;
};

export function criarLimitador(maximo: number, janelaMs: number): Limitador {
  const tentativas = new Map<string, number[]>();
  return {
    permitir(chaveBruta, agora = Date.now()) {
      const chave = createHash("sha256").update(SAL + chaveBruta).digest("hex");
      const recentes = (tentativas.get(chave) ?? []).filter((t) => agora - t < janelaMs);
      if (recentes.length >= maximo) {
        tentativas.set(chave, recentes);
        return false;
      }
      recentes.push(agora);
      tentativas.set(chave, recentes);
      // Limpeza ocasional para a memória não crescer sem fim.
      if (tentativas.size > 5000) {
        for (const [k, v] of tentativas) if (!v.some((t) => agora - t < janelaMs)) tentativas.delete(k);
      }
      return true;
    },
  };
}

/** Descobre o IP do visitante a partir dos cabeçalhos da Vercel/proxy. */
export function ipDaRequisicao(headers: Headers): string {
  const encaminhado = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return encaminhado || headers.get("x-real-ip") || "desconhecido";
}
