/**
 * Prazos de um incidente de segurança com dados pessoais (Q12).
 *
 * Base: Regulamento de Comunicação de Incidente de Segurança da ANPD
 * (Resolução CD/ANPD nº 15/2024):
 *  - art. 6º: comunicar a ANPD em 3 dias úteis contados da ciência de que o incidente
 *    afetou dados pessoais; complementar em até 20 dias úteis da comunicação (§ 3º);
 *  - art. 9º: comunicar os titulares (aqui, os responsáveis) também em 3 dias úteis;
 *    § 4º: juntar a declaração de que os titulares foram avisados em até 3 dias úteis
 *    depois do fim desse prazo; § 3º: aviso público fica no ar por no mínimo 3 meses;
 *  - art. 10: guardar o registro do incidente por no mínimo 5 anos.
 *
 * Decisões para errar sempre para o lado seguro (prazo mais cedo, nunca mais tarde):
 *  - O dia da ciência não conta; a contagem começa no dia útil seguinte.
 *  - Só contam como "não úteis": sábado, domingo, feriados nacionais fixos e a
 *    Sexta-feira Santa. Carnaval, Corpus Christi e feriados estaduais/municipais
 *    são tratados como dias úteis (assim o prazo calculado nunca passa do real).
 *  - O prazo em dobro para agente de pequeno porte (art. 6º, § 8º) NÃO é aplicado:
 *    tratar dados de crianças costuma tirar a empresa desse regime, e o jurídico
 *    decide caso a caso.
 *
 * Este arquivo não importa nada de propósito: assim ele roda tanto no app/testes
 * quanto direto no Node (npm run incidente:prazos), sem compilar.
 * Datas são sempre "AAAA-MM-DD" (calendário de Brasília), sem hora e sem fuso.
 */

/** Data no formato AAAA-MM-DD. */
export type DataISO = string;

const RE_DATA = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Converte "AAAA-MM-DD" para um Date em UTC à meia-noite (evita surpresas de fuso). */
function lerData(data: DataISO): Date {
  const m = RE_DATA.exec(data);
  if (!m) throw new Error(`Data inválida: use AAAA-MM-DD (recebido "${data}").`);
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  // Rejeita datas que não existem (ex.: 2026-02-30 viraria 2 de março).
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) {
    throw new Error(`Data inexistente: "${data}".`);
  }
  return d;
}

/** Volta um Date (UTC) para "AAAA-MM-DD". */
function escrever(d: Date): DataISO {
  return d.toISOString().slice(0, 10);
}

/** Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher, calendário gregoriano). */
export function pascoa(ano: number): DataISO {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return escrever(new Date(Date.UTC(ano, mes - 1, dia)));
}

/**
 * Feriados nacionais fixos (Lei 662/1949, Lei 6.802/1980, Lei 14.759/2023 para o 20/11).
 * Formato "MM-DD".
 */
const FERIADOS_FIXOS = ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"];

/** Lista os feriados nacionais considerados num ano (fixos + Sexta-feira Santa). */
export function feriadosNacionais(ano: number): DataISO[] {
  const sextaSanta = lerData(pascoa(ano));
  sextaSanta.setUTCDate(sextaSanta.getUTCDate() - 2);
  return [...FERIADOS_FIXOS.map((md) => `${ano}-${md}`), escrever(sextaSanta)].sort();
}

/** true se a data é dia útil (nem fim de semana, nem feriado nacional da lista acima). */
export function ehDiaUtil(data: DataISO): boolean {
  const d = lerData(data);
  const semana = d.getUTCDay(); // 0 = domingo, 6 = sábado
  if (semana === 0 || semana === 6) return false;
  return !feriadosNacionais(d.getUTCFullYear()).includes(data);
}

/** Soma n dias úteis a partir do dia seguinte à data dada (o dia de início não conta). */
export function somarDiasUteis(inicio: DataISO, n: number): DataISO {
  if (!Number.isInteger(n) || n < 1) throw new Error("n precisa ser um inteiro a partir de 1.");
  const d = lerData(inicio);
  let contados = 0;
  while (contados < n) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (ehDiaUtil(escrever(d))) contados++;
  }
  return escrever(d);
}

/** Soma meses corridos; se o dia não existir no mês final, usa o último dia desse mês. */
export function somarMeses(inicio: DataISO, meses: number): DataISO {
  const d = lerData(inicio);
  const alvo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + meses, 1));
  const ultimoDia = new Date(Date.UTC(alvo.getUTCFullYear(), alvo.getUTCMonth() + 1, 0)).getUTCDate();
  alvo.setUTCDate(Math.min(d.getUTCDate(), ultimoDia));
  return escrever(alvo);
}

/** Os prazos que começam a correr na ciência do incidente. */
export interface PrazosIncidente {
  /** Dia em que a equipe soube que dados pessoais foram afetados. */
  ciencia: DataISO;
  /** Último dia para enviar o comunicado à ANPD (art. 6º). */
  comunicarAnpd: DataISO;
  /** Último dia para avisar os responsáveis afetados (art. 9º). */
  comunicarResponsaveis: DataISO;
  /** Último dia para juntar à ANPD a declaração de que os responsáveis foram avisados (art. 9º, § 4º). */
  declararAvisoAosResponsaveis: DataISO;
  /** Guardar o registro do incidente no mínimo até esta data (art. 10). */
  guardarRegistroAte: DataISO;
}

/** Calcula os prazos a partir do dia da ciência. */
export function prazosDoIncidente(ciencia: DataISO): PrazosIncidente {
  lerData(ciencia); // valida antes de calcular
  const comunicarResponsaveis = somarDiasUteis(ciencia, 3);
  return {
    ciencia,
    comunicarAnpd: somarDiasUteis(ciencia, 3),
    comunicarResponsaveis,
    declararAvisoAosResponsaveis: somarDiasUteis(comunicarResponsaveis, 3),
    guardarRegistroAte: somarMeses(ciencia, 12 * 5),
  };
}

/** Último dia para complementar o comunicado à ANPD (20 dias úteis da comunicação, art. 6º, § 3º). */
export function prazoComplementacao(dataDaComunicacao: DataISO): DataISO {
  return somarDiasUteis(dataDaComunicacao, 20);
}

/** Até quando o aviso público precisa ficar no ar (no mínimo 3 meses, art. 9º, § 3º). */
export function avisoPublicoAte(dataDaPublicacao: DataISO): DataISO {
  return somarMeses(dataDaPublicacao, 3);
}

/** Mostra uma data como DD/MM/AAAA (dia da semana), para o terminal e os registros. */
export function formatarData(data: DataISO): string {
  const d = lerData(data);
  const dias = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  return `${data.slice(8, 10)}/${data.slice(5, 7)}/${data.slice(0, 4)} (${dias[d.getUTCDay()]})`;
}
