/**
 * Calendário de plantio por região (usado na landing e, depois, no app dos pais).
 *
 * Fonte: Catálogo Brasileiro de Hortaliças: das espécies mais comercializadas no País.
 * Sebrae e Embrapa Hortaliças, 2010 (conteúdo técnico de Débora de Faria Albernaz Vieira).
 * As épocas são indicações gerais: microclima e cultivar podem mudar a melhor época.
 *
 * Meses: 1 = janeiro … 12 = dezembro. Uma faixa [de, ate] pode atravessar o ano
 * (ex.: [11, 1] = novembro a janeiro). Faixa vazia = "não recomendável" na região.
 */

export const REGIOES = {
  sul: "Sul",
  sudeste: "Sudeste",
  "centro-oeste": "Centro-Oeste",
  nordeste: "Nordeste",
  norte: "Norte",
} as const;
export type Regiao = keyof typeof REGIOES;

export const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
] as const;

type Faixa = readonly [number, number];
const ANO_TODO: Faixa[] = [[1, 12]];

export type Planta = {
  id: string;
  nome: string;
  /** Dias do plantio até a colheita [mínimo, máximo], conforme o catálogo. */
  colheita: readonly [number, number];
  /** Onde dá para plantar com crianças (vaso, jardineira, canteiro). */
  onde: string;
  epocas: Record<Regiao, Faixa[]>;
  /** Observação curta para os pais, quando ajuda. */
  dica?: string;
};

export const PLANTAS: readonly Planta[] = [
  { id: "alface", nome: "Alface (cultivares de verão)", colheita: [50, 70], onde: "vaso fundo, jardineira ou canteiro",
    epocas: { sul: ANO_TODO, sudeste: ANO_TODO, "centro-oeste": ANO_TODO, nordeste: ANO_TODO, norte: ANO_TODO } },
  { id: "rucula", nome: "Rúcula", colheita: [40, 60], onde: "jardineira ou canteiro",
    epocas: { sul: [[3, 8]], sudeste: [[3, 8]], "centro-oeste": [[3, 7]], nordeste: [[3, 7]], norte: [] } },
  { id: "rabanete", nome: "Rabanete", colheita: [25, 30], onde: "jardineira ou caixa com 20 cm de terra",
    dica: "O mais rápido da lista: ótimo para a primeira horta das crianças.",
    epocas: { sul: [[3, 8]], sudeste: [[3, 8]], "centro-oeste": [[4, 9]], nordeste: [[3, 7]], norte: [[3, 8]] } },
  { id: "cenoura", nome: "Cenoura", colheita: [85, 110], onde: "caixa funda ou canteiro",
    dica: "Há cultivares de inverno e de verão: confira na embalagem da semente.",
    epocas: { sul: [[2, 8], [11, 1]], sudeste: [[10, 7]], "centro-oeste": [[10, 7]], nordeste: [[10, 3]], norte: [[10, 3]] } },
  { id: "beterraba", nome: "Beterraba", colheita: [60, 70], onde: "caixa funda ou canteiro",
    epocas: { sul: ANO_TODO, sudeste: ANO_TODO, "centro-oeste": [[4, 8]], nordeste: [[4, 8]], norte: [] } },
  { id: "cebolinha", nome: "Cebolinha", colheita: [80, 100], onde: "vaso pequeno na janela",
    epocas: { sul: ANO_TODO, sudeste: ANO_TODO, "centro-oeste": [[4, 8]], nordeste: [[3, 7]], norte: [[4, 10]] } },
  { id: "salsa", nome: "Salsa", colheita: [60, 70], onde: "vaso na janela",
    dica: "Deixe as sementes de molho em água por uma noite para germinarem mais rápido.",
    epocas: { sul: [[3, 9]], sudeste: [[3, 9]], "centro-oeste": [[3, 8]], nordeste: [[3, 8]], norte: [] } },
  { id: "coentro", nome: "Coentro", colheita: [50, 60], onde: "vaso ou jardineira",
    epocas: { sul: [[9, 1]], sudeste: [[8, 2]], "centro-oeste": [[8, 4]], nordeste: ANO_TODO, norte: [[4, 10]] } },
  { id: "couve", nome: "Couve-manteiga", colheita: [80, 90], onde: "vaso grande ou canteiro",
    epocas: { sul: [[2, 7]], sudeste: [[2, 7]], "centro-oeste": [[2, 7]], nordeste: [[4, 8]], norte: [[4, 7]] } },
  { id: "tomate-cereja", nome: "Tomate-cereja", colheita: [100, 120], onde: "vaso grande com tutor, em lugar de muito sol",
    epocas: { sul: [[9, 2]], sudeste: ANO_TODO, "centro-oeste": ANO_TODO, nordeste: ANO_TODO, norte: [[3, 7]] } },
  { id: "abobora", nome: "Abóbora", colheita: [90, 120], onde: "canteiro com bastante espaço",
    epocas: { sul: [[10, 2]], sudeste: [[9, 3]], "centro-oeste": ANO_TODO, nordeste: [[3, 10]], norte: [[4, 8]] } },
  { id: "vagem", nome: "Feijão-vagem", colheita: [60, 70], onde: "vaso grande ou canteiro, com apoio para subir",
    epocas: { sul: [[9, 3]], sudeste: [[8, 3]], "centro-oeste": [[3, 8]], nordeste: ANO_TODO, norte: [[4, 7]] } },
  { id: "ervilha", nome: "Ervilha", colheita: [60, 70], onde: "canteiro, com apoio para subir",
    epocas: { sul: [[4, 5]], sudeste: [[4, 5]], "centro-oeste": [[4, 5]], nordeste: [], norte: [] } },
  { id: "espinafre", nome: "Espinafre", colheita: [60, 80], onde: "jardineira ou canteiro",
    epocas: { sul: [[2, 9]], sudeste: [[2, 9]], "centro-oeste": [[3, 8]], nordeste: [[3, 8]], norte: [[3, 5]] } },
];

/** O mês está dentro da faixa? Trata faixas que viram o ano (ex.: novembro a janeiro). */
export function mesNaFaixa(mes: number, [de, ate]: Faixa): boolean {
  return de <= ate ? mes >= de && mes <= ate : mes >= de || mes <= ate;
}

export function podePlantar(planta: Planta, regiao: Regiao, mes: number): boolean {
  return planta.epocas[regiao].some((f) => mesNaFaixa(mes, f));
}

/** Plantas indicadas para a região no mês, das mais rápidas para as mais demoradas. */
export function plantasDoMes(regiao: Regiao, mes: number): Planta[] {
  return PLANTAS.filter((p) => podePlantar(p, regiao, mes)).sort((a, b) => a.colheita[0] - b.colheita[0]);
}

/** Texto da época para a tabela completa (ex.: "mar. a ago." ou "ano todo"). */
export function epocaTexto(faixas: Faixa[]): string {
  if (!faixas.length) return "não indicado";
  if (faixas.length === 1 && faixas[0]![0] === 1 && faixas[0]![1] === 12) return "ano todo";
  const curto = (m: number) => `${MESES[m - 1]!.slice(0, 3)}.`;
  return faixas.map(([de, ate]) => (de === ate ? curto(de) : `${curto(de)} a ${curto(ate)}`)).join(" e ");
}

export const FONTE_CALENDARIO =
  "Catálogo Brasileiro de Hortaliças (Sebrae e Embrapa Hortaliças, 2010). Indicações gerais: o clima da sua cidade pode mudar a melhor época.";
