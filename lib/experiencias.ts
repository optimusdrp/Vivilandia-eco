/**
 * Dados e regras das experiências interativas da landing (amostras do método da Vivi).
 * Tudo aqui é puro (sem tela), para ser testado com Vitest e reaproveitado nos apps depois.
 *
 * Princípios: sem cronômetro, sem pontos, sem perder; erro vira dica.
 * Nada aqui coleta dado de ninguém: as escolhas ficam só na tela de quem está usando.
 */

/* ============================ Jogo: da semente ao prato ============================ */

export type Etapa = { id: string; titulo: string; texto: string; pilar: "Plantar" | "Colher" | "Cozinhar" };

/** Ordem certa do caminho do alimento. */
export const ETAPAS_SEMENTE_PRATO: readonly Etapa[] = [
  { id: "semear", titulo: "Semear", texto: "A semente vai para a terra fofinha.", pilar: "Plantar" },
  { id: "cuidar", titulo: "Regar e cuidar", texto: "Água, sol e paciência: o broto aparece.", pilar: "Plantar" },
  { id: "colher", titulo: "Colher", texto: "A planta cresceu e está pronta para a colheita.", pilar: "Colher" },
  { id: "lavar", titulo: "Lavar", texto: "Antes de cozinhar, tudo bem lavado em água corrente.", pilar: "Cozinhar" },
  { id: "cozinhar", titulo: "Preparar e saborear", texto: "Com um adulto, vira comida de verdade.", pilar: "Cozinhar" },
];

/** Ordem embaralhada fixa (igual no servidor e no navegador, para a página não "pular"). */
export const EMBARALHADO = ["colher", "cozinhar", "semear", "lavar", "cuidar"] as const;

export type ResultadoToque = { certo: boolean; proximo: number; terminou: boolean; dica?: string };

/**
 * A pessoa tocou na carta `id` tendo já acertado `acertos` etapas.
 * Errar não tira nada: só devolve uma dica do que vem antes.
 */
export function tocarEtapa(id: string, acertos: number): ResultadoToque {
  const esperado = ETAPAS_SEMENTE_PRATO[acertos];
  if (!esperado) return { certo: false, proximo: acertos, terminou: true };
  if (esperado.id === id) {
    const proximo = acertos + 1;
    return { certo: true, proximo, terminou: proximo === ETAPAS_SEMENTE_PRATO.length };
  }
  return { certo: false, proximo: acertos, terminou: false, dica: `Quase! O que vem logo depois de "${ETAPAS_SEMENTE_PRATO[acertos - 1]?.titulo ?? "começar"}"?` };
}

/* ============================ Horta virtual de amostra ============================ */

export type EstagioHorta = { id: string; nome: string; texto: string };

export const ESTAGIOS_HORTA: readonly EstagioHorta[] = [
  { id: "semente", nome: "Semente na terra", texto: "Plantamos a semente pertinho da superfície e regamos com cuidado." },
  { id: "broto", nome: "O broto apareceu", texto: "Depois de alguns dias, a semente germina e o primeiro broto sai da terra." },
  { id: "folhas", nome: "Folhas crescendo", texto: "Com sol e rega todos os dias, as folhas aumentam." },
  { id: "colheita", nome: "Hora da colheita", texto: "Chegou a hora de colher junto com a criança e levar para a cozinha." },
];

/** Plantas da horta de amostra (ids do calendário, para reaproveitar o tempo de colheita). */
export const PLANTAS_HORTA = ["rabanete", "alface", "vagem"] as const;

/* ============================ Receita interativa ============================ */

export type QuemFaz = "todos" | "crianca" | "adulto";
export type Ingrediente = { nome: string; quantidade: number; unidade: string; plural?: string };
export type Passo = { texto: string; quem: QuemFaz; seguranca?: string };

export const RECEITA_AMOSTRA = {
  titulo: "Salada arco-íris",
  pilar: "Cozinhar" as const,
  semFogo: true,
  porcoesBase: 2,
  tempo: "15 minutos",
  ingredientes: [
    { nome: "folhas de alface", quantidade: 6, unidade: "" },
    { nome: "tomatinhos (tomate-cereja)", quantidade: 10, unidade: "" },
    { nome: "cenoura pequena", quantidade: 1, unidade: "", plural: "cenouras pequenas" },
    { nome: "azeite", quantidade: 1, unidade: "colher de sopa", plural: "colheres de sopa" },
    { nome: "limão", quantidade: 0.5, unidade: "", plural: "limões" },
    { nome: "sal", quantidade: 1, unidade: "pitada", plural: "pitadas" },
  ] satisfies Ingrediente[],
  passos: [
    { texto: "Todo mundo lava as mãos com água e sabão.", quem: "todos" },
    { texto: "Lavar as folhas e os tomatinhos em água corrente.", quem: "crianca" },
    { texto: "Rasgar as folhas de alface com as mãos, em pedaços pequenos.", quem: "crianca" },
    { texto: "Cortar os tomatinhos em 4 pedaços.", quem: "adulto", seguranca: "Para crianças pequenas, tomatinho inteiro pode causar engasgo: sempre em 4 pedaços." },
    { texto: "Ralar a cenoura.", quem: "adulto", seguranca: "O ralador é só do adulto." },
    { texto: "Montar a salada: cada cor numa faixa do prato, como um arco-íris.", quem: "crianca" },
    { texto: "Temperar com azeite, limão e uma pitada de sal.", quem: "adulto" },
  ] satisfies Passo[],
};

const FRACOES: Record<string, string> = { "0.5": "½", "1.5": "1 e ½", "2.5": "2 e ½" };

/** Quantidade ajustada ao número de porções, escrita do jeito que se fala na cozinha. */
export function quantidadePara(ing: Ingrediente, porcoes: number, base = RECEITA_AMOSTRA.porcoesBase): string {
  const bruto = (ing.quantidade * porcoes) / base;
  const arred = Math.round(bruto * 2) / 2; // de meio em meio
  const numero = FRACOES[String(arred)] ?? String(arred);
  const plural = arred > 1;
  const nome = plural && ing.plural && !ing.unidade ? ing.plural : ing.nome;
  const unidade = ing.unidade ? `${plural && ing.plural ? ing.plural : ing.unidade} de ` : "";
  return `${numero} ${unidade}${nome}`.replace(/\s+/g, " ");
}

/* ============================ Quiz: que horta cabe na sua casa? ============================ */

export const QUIZ_HORTA = [
  { id: "espaco", pergunta: "Qual espaço vocês têm?", opcoes: [
    { id: "janela", texto: "Uma janela ou parapeito" },
    { id: "varanda", texto: "Varanda ou área de serviço" },
    { id: "quintal", texto: "Quintal ou canteiro na terra" },
  ] },
  { id: "sol", pergunta: "Quanto sol direto bate ali por dia?", opcoes: [
    { id: "pouco", texto: "Menos de 3 horas" },
    { id: "medio", texto: "De 3 a 5 horas" },
    { id: "muito", texto: "Mais de 5 horas" },
  ] },
  { id: "tempo", pergunta: "Quanto tempo a família tem por semana?", opcoes: [
    { id: "pouco", texto: "Uns minutinhos por dia" },
    { id: "medio", texto: "Uma tarde por semana" },
    { id: "muito", texto: "Bastante: queremos um projeto" },
  ] },
] as const;

export type RespostasQuiz = { espaco: string; sol: string; tempo: string };
export type Recomendacao = { titulo: string; texto: string; plantas: string[]; experimento?: string };

/**
 * Sugestão de primeira horta a partir das respostas.
 * Regra geral das hortaliças: pouca luz direta limita muito; aí sugerimos germinar
 * sementes dentro de casa (experimento) e ervas mais tolerantes.
 */
export function recomendarHorta(r: RespostasQuiz): Recomendacao {
  if (r.sol === "pouco") {
    return {
      titulo: "Comece pela germinação, dentro de casa",
      texto: "Com pouco sol, a maioria das hortaliças cresce fraca. Que tal começar observando sementes brotarem? E, se houver um cantinho mais claro, um vaso de cebolinha.",
      plantas: ["cebolinha"],
      experimento: "Feijão no algodão úmido: em poucos dias a criança vê a raiz e o broto aparecerem.",
    };
  }
  if (r.espaco === "janela") {
    return {
      titulo: "Horta de janela: temperos em vasos",
      texto: "Vasos pequenos na janela já rendem cheiros-verdes para a comida da família.",
      plantas: r.tempo === "pouco" ? ["cebolinha", "salsa"] : ["cebolinha", "salsa", "coentro"],
    };
  }
  if (r.espaco === "varanda") {
    return {
      titulo: "Jardineiras na varanda",
      texto: "Jardineiras e caixas de 20 cm de terra dão conta de folhas e de raízes rápidas.",
      plantas: r.sol === "muito" && r.tempo !== "pouco" ? ["rabanete", "alface", "tomate-cereja"] : ["rabanete", "alface"],
    };
  }
  return {
    titulo: r.tempo === "muito" ? "Um canteiro de verdade" : "Um canteiro pequeno para começar",
    texto: "Com terra e sol, dá para acompanhar todo o caminho: semear, regar, colher e cozinhar.",
    plantas: r.tempo === "muito" ? ["rabanete", "alface", "cenoura", "vagem"] : ["rabanete", "alface"],
  };
}
