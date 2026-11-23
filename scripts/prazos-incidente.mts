/**
 * Calculadora de prazos de incidente, para usar no terminal durante um incidente (Q12).
 *
 *   npm run incidente:prazos -- 2026-11-23              (dia da ciência)
 *   npm run incidente:prazos -- 2026-11-23 2026-11-25   (ciência e dia em que a ANPD foi avisada)
 *
 * Roda direto no Node 22.18+ (que já entende TypeScript simples), sem compilar.
 * A extensão .mts diz ao Node que é um módulo ES (sem aviso no terminal).
 * Não recebe nem imprime nenhum dado pessoal: só datas.
 */
import {
  avisoPublicoAte,
  formatarData,
  prazoComplementacao,
  prazosDoIncidente,
} from "../lib/operacao/prazos-incidente.ts";

const [ciencia, comunicadoEm] = process.argv.slice(2);

if (!ciencia) {
  console.log("Uso: npm run incidente:prazos -- AAAA-MM-DD [AAAA-MM-DD do comunicado à ANPD]");
  process.exit(1);
}

try {
  const p = prazosDoIncidente(ciencia);
  console.log(`Ciência do incidente: ${formatarData(p.ciencia)}`);
  console.log(`Comunicar a ANPD até: ${formatarData(p.comunicarAnpd)}`);
  console.log(`Avisar os responsáveis até: ${formatarData(p.comunicarResponsaveis)}`);
  console.log(`Declarar à ANPD que avisou os responsáveis até: ${formatarData(p.declararAvisoAosResponsaveis)}`);
  console.log(`Guardar o registro no mínimo até: ${formatarData(p.guardarRegistroAte)}`);
  if (comunicadoEm) {
    console.log(`Complementar o comunicado à ANPD até: ${formatarData(prazoComplementacao(comunicadoEm))}`);
    console.log(`Se publicar aviso público nesse dia, mantê-lo no ar até: ${formatarData(avisoPublicoAte(comunicadoEm))}`);
  }
  console.log("Os prazos são conservadores: Carnaval, Corpus Christi e feriados locais contam como dias úteis.");
} catch (e) {
  console.error(e instanceof Error ? e.message : "Data inválida.");
  process.exit(1);
}
