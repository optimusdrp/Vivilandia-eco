/**
 * Dados FICTÍCIOS dos protótipos de layout. Nada aqui é de pessoa real.
 * - Crianças aparecem só como apelido inventado + faixa etária (o mesmo mínimo que a plataforma vai pedir).
 * - Adultos têm nomes inventados.
 * - Preços e quantidades são valores de exemplo para o layout: na plataforma de verdade virão dos planos
 *   e do catálogo publicados pela equipe (nunca escritos à mão nas telas).
 */

export type Pilar = "plantar" | "colher" | "cozinhar";

export const PILARES: Record<Pilar, { nome: string; cor: string; claro: string; emoji: string }> = {
  plantar: { nome: "Plantar", cor: "bg-folha", claro: "bg-ceu", emoji: "🌱" },
  colher: { nome: "Colher", cor: "bg-milho", claro: "bg-areia", emoji: "🧺" },
  cozinhar: { nome: "Cozinhar", cor: "bg-terra", claro: "bg-[#fbe3d6]", emoji: "🥗" },
};

/* ------------------------------- Família ------------------------------- */
export const RESPONSAVEL = { nome: "Marina", plano: "Família Anual" };

/** Planos de exemplo (na plataforma virão dos planos publicados pela equipe). */
export const PLANOS_FAMILIA = [
  { nome: "Família Mensal", preco: 29.9, periodo: "por mês", itens: ["Até 3 crianças", "Atividades da semana", "Livros e rádio"], atual: false },
  { nome: "Família Anual", preco: 249.0, periodo: "por ano", itens: ["Tudo do mensal", "2 meses de presente", "Kit de sementes no 1º mês"], atual: true },
];
export const HISTORICO_PAGAMENTOS: [string, string, string][] = [
  ["12/11/2026", "Família Anual", "R$ 249,00"],
  ["12/10/2026", "Família Mensal", "R$ 29,90"],
  ["12/09/2026", "Família Mensal", "R$ 29,90"],
];

export const CRIANCAS = [
  { apelido: "Girassol", faixa: "4 a 5 anos", avatar: "🌻", cor: "bg-milho/40", semana: 3, minutosHoje: 15, limite: 30 },
  { apelido: "Tomatinho", faixa: "3 anos", avatar: "🍅", cor: "bg-[#fbd3c4]", semana: 2, minutosHoje: 10, limite: 20 },
];

export const SEMANA = [
  { dia: "Seg", titulo: "Semear rabanete no copinho", pilar: "plantar" as Pilar, tempo: "15 min", feito: true, juntos: true },
  { dia: "Ter", titulo: "História: A sementinha curiosa", pilar: "plantar" as Pilar, tempo: "8 min", feito: true, juntos: false },
  { dia: "Qua", titulo: "Regar e medir o broto", pilar: "colher" as Pilar, tempo: "5 min", feito: true, juntos: true },
  { dia: "Qui", titulo: "Salada arco-íris sem fogo", pilar: "cozinhar" as Pilar, tempo: "20 min", feito: false, juntos: true },
  { dia: "Sex", titulo: "Jogo: cores da feira", pilar: "colher" as Pilar, tempo: "10 min", feito: false, juntos: false },
  { dia: "Sáb", titulo: "Feira com a família: escolher 3 cores", pilar: "colher" as Pilar, tempo: "30 min", feito: false, juntos: true },
];

/* ------------------------------- Escola e professores ------------------------------- */
export const ESCOLA = { nome: "Escola Jardim das Ideias", plano: "Escola · até 6 turmas", vigencia: "fev/2027 a dez/2027" };

export const TURMAS = [
  { nome: "Infantil 3 · Manhã", faixa: "3 anos", professora: "Prof.ª Lúcia", criancas: 18, pilar: "plantar" as Pilar, progresso: 40 },
  { nome: "Infantil 4 · Manhã", faixa: "4 anos", professora: "Prof. Caio", criancas: 20, pilar: "colher" as Pilar, progresso: 55 },
  { nome: "Infantil 5 · Tarde", faixa: "5 anos", professora: "Prof.ª Lúcia", criancas: 22, pilar: "cozinhar" as Pilar, progresso: 70 },
  { nome: "Infantil 5 · Manhã", faixa: "5 anos", professora: "Prof.ª Bia", criancas: 21, pilar: "plantar" as Pilar, progresso: 25 },
];

export const EQUIPE = [
  { nome: "Lúcia Andrade", papel: "Professora", turmas: 2, situacao: "Ativa" },
  { nome: "Caio Moreira", papel: "Professor", turmas: 1, situacao: "Ativo" },
  { nome: "Bia Souza", papel: "Professora", turmas: 1, situacao: "Ativa" },
  { nome: "Rita Campos", papel: "Coordenação", turmas: 0, situacao: "Ativa" },
  { nome: "prof.novo@exemplo.com", papel: "Professor(a)", turmas: 0, situacao: "Convite enviado" },
];

export const PLANO_AULA = {
  titulo: "Do copinho ao canteiro: semeando rabanete",
  pilar: "plantar" as Pilar,
  faixa: "4 e 5 anos",
  duracao: "2 encontros de 40 min",
  bncc: [
    { codigo: "EI03ET03", texto: "Identificar e selecionar fontes de informações para responder a questões sobre a natureza." },
    { codigo: "EI03ET05", texto: "Classificar objetos e figuras de acordo com suas semelhanças e diferenças." },
    { codigo: "EI03EF01", texto: "Expressar ideias, desejos e sentimentos por meio da linguagem oral." },
  ],
  materiais: ["Copinhos reaproveitados", "Terra vegetal", "Sementes de rabanete", "Borrifador de água", "Etiquetas para os nomes dos copinhos"],
  passos: [
    { titulo: "Roda de conversa", tempo: "10 min", texto: "Mostre uma semente e um rabanete. Pergunte: o que acontece no meio do caminho?" },
    { titulo: "Mão na terra", tempo: "15 min", texto: "Cada criança enche o copinho, faz um buraquinho com o dedo e coloca 2 sementes." },
    { titulo: "Primeira rega", tempo: "5 min", texto: "Borrifar de leve. Combinar quem rega em cada dia da semana." },
    { titulo: "Registro", tempo: "10 min", texto: "Desenho do copinho no caderno da horta. A professora anota as falas da turma." },
  ],
};

/* ------------------------------- Backoffice ------------------------------- */
export type Situacao = "Rascunho" | "Em revisão" | "Agendado" | "Publicado";
export const CATALOGO: { id: string; titulo: string; tipo: string; pilar: Pilar; situacao: Situacao; quando: string }[] = [
  { id: "MAT-118", titulo: "Salada arco-íris sem fogo", tipo: "Receita", pilar: "cozinhar", situacao: "Publicado", quando: "publicado em 12/11" },
  { id: "LIV-024", titulo: "A sementinha curiosa (livro-jogo)", tipo: "Livro-jogo", pilar: "plantar", situacao: "Agendado", quando: "publica em 05/12 às 8h" },
  { id: "MAT-121", titulo: "Cores da feira", tipo: "Jogo", pilar: "colher", situacao: "Em revisão", quando: "enviado para revisão hoje" },
  { id: "RAD-007", titulo: "Canção do minhocário", tipo: "Rádio", pilar: "plantar", situacao: "Rascunho", quando: "editado há 2 h" },
  { id: "MAT-122", titulo: "Suco verde de couve e maçã", tipo: "Receita", pilar: "cozinhar", situacao: "Rascunho", quando: "editado ontem" },
  { id: "PLA-031", titulo: "Plano: semeando rabanete", tipo: "Plano de aula", pilar: "plantar", situacao: "Publicado", quando: "publicado em 03/11" },
];

export const REGISTRO = [
  { quando: "Hoje, 10:42", quem: "Vivi", acao: "Agendou publicação", item: "LIV-024" },
  { quando: "Hoje, 09:15", quem: "Ana (equipe)", acao: "Enviou para revisão", item: "MAT-121" },
  { quando: "Ontem, 17:03", quem: "Vivi", acao: "Publicou", item: "MAT-118" },
  { quando: "Ontem, 16:20", quem: "Ana (equipe)", acao: "Enviou convites da lista de acesso", item: "Lote 3" },
  { quando: "28/11, 11:08", quem: "Vivi", acao: "Zerou verificação em duas etapas", item: "Conta de Ana" },
];

/* ------------------------------- Loja ------------------------------- */
export const PRODUTOS = [
  { id: "kit-horta-janela", nome: "Kit Horta de Janela", tipo: "Kit físico", preco: 129.9, emoji: "🪴", pilar: "plantar" as Pilar, destaque: "Mais vendido" },
  { id: "caderno-receitas", nome: "Caderno de Receitas sem Fogo (PDF)", tipo: "Material digital", preco: 39.9, emoji: "📘", pilar: "cozinhar" as Pilar, destaque: "Para imprimir" },
  { id: "fichas-feira", nome: "Fichas da Feira: cores e formas (PDF)", tipo: "Material digital", preco: 24.9, emoji: "🧺", pilar: "colher" as Pilar, destaque: "" },
  { id: "livro-sementinha", nome: "A sementinha curiosa · livro impresso", tipo: "Livro físico", preco: 59.9, emoji: "📗", pilar: "plantar" as Pilar, destaque: "Lançamento" },
  { id: "kit-escola", nome: "Kit Escola: horta coletiva", tipo: "Kit físico", preco: 489.0, emoji: "🏫", pilar: "plantar" as Pilar, destaque: "Para escolas" },
  { id: "avental", nome: "Avental pequeno chef", tipo: "Produto físico", preco: 69.9, emoji: "👩‍🍳", pilar: "cozinhar" as Pilar, destaque: "" },
];
export const FRETE_EXEMPLO = 19.9;

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* ------------------------------- Rádio e biblioteca (espaço da criança) ------------------------------- */
export const PROGRAMAS = [
  { nome: "Canções da horta", emoji: "🎵", cor: "bg-broto/50" },
  { nome: "Histórias da Vivi", emoji: "📖", cor: "bg-milho/50" },
  { nome: "Sons da natureza", emoji: "🐦", cor: "bg-ceu" },
  { nome: "Hora de cozinhar", emoji: "🍲", cor: "bg-[#fbd3c4]" },
];

export const FAIXAS = [
  { titulo: "Canção da sementinha", programa: "Canções da horta", duracao: "2:10", emoji: "🌱" },
  { titulo: "Minhoca trabalhadeira", programa: "Canções da horta", duracao: "1:45", emoji: "🪱" },
  { titulo: "O tomate que queria ser vermelho", programa: "Histórias da Vivi", duracao: "4:30", emoji: "🍅" },
  { titulo: "Chuva no telhado", programa: "Sons da natureza", duracao: "3:00", emoji: "🌧️" },
];

export const LIVROS = [
  { id: "sementinha", titulo: "A sementinha curiosa", pilar: "plantar" as Pilar, capa: "bg-folha", emoji: "🌱", jogo: true, paginas: 12 },
  { id: "feira", titulo: "Um passeio na feira", pilar: "colher" as Pilar, capa: "bg-milho", emoji: "🧺", jogo: true, paginas: 10 },
  { id: "sopa", titulo: "A sopa de todas as cores", pilar: "cozinhar" as Pilar, capa: "bg-terra", emoji: "🍲", jogo: false, paginas: 14 },
  { id: "minhoca", titulo: "Dona Minhoca", pilar: "plantar" as Pilar, capa: "bg-[#7a5a3a]", emoji: "🪱", jogo: true, paginas: 8 },
  { id: "chuva", titulo: "Quando a chuva chega", pilar: "plantar" as Pilar, capa: "bg-[#3f7c9c]", emoji: "🌧️", jogo: false, paginas: 10 },
  { id: "pao", titulo: "O pão da vovó", pilar: "cozinhar" as Pilar, capa: "bg-[#c98a3a]", emoji: "🍞", jogo: true, paginas: 12 },
];
