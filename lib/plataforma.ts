/**
 * O que a Vivilândia reúne e a situação real de cada parte.
 * A landing mostra o selo a partir DESTES dados (nunca escrito à mão na tela):
 *  - "experimente": funciona agora, na própria landing (link para a amostra);
 *  - "em-preparacao": está sendo construída; a landing diz isso com todas as letras.
 * Quando uma parte ficar pronta, basta mudar a situação aqui (e o selo muda sozinho).
 */

export type Situacao = "experimente" | "em-preparacao";
export type Publico = "familias" | "escolas" | "todos";

export type Funcionalidade = {
  id: string;
  titulo: string;
  texto: string;
  publico: Publico;
  situacao: Situacao;
  /** Âncora da amostra na landing, quando situacao = "experimente". */
  ancora?: string;
  /** Diferencial que pouca plataforma tem (mostrado com destaque). */
  exclusivo?: boolean;
};

export const SELO: Record<Situacao, string> = {
  experimente: "Experimente aqui",
  "em-preparacao": "Em preparação",
};

export const FUNCIONALIDADES: readonly Funcionalidade[] = [
  { id: "semente-prato", titulo: "Jogo da semente ao prato", publico: "todos", situacao: "experimente", ancora: "#jogo",
    texto: "As crianças ordenam o caminho do alimento: semear, cuidar, colher, lavar e preparar. Sem tempo, sem pontos e sem perder." },
  { id: "horta-virtual", titulo: "Horta virtual ligada à horta de verdade", publico: "familias", situacao: "experimente", ancora: "#horta", exclusivo: true,
    texto: "A planta da tela acompanha a planta do vaso. Na amostra, você planta uma semente e vê as etapas até a colheita." },
  { id: "receitas", titulo: "Receitas com papéis para a criança e o adulto", publico: "todos", situacao: "experimente", ancora: "#receita", exclusivo: true,
    texto: "Cada passo diz quem faz: a criança, o adulto ou todo mundo junto. Avisos de segurança em destaque e porções ajustáveis." },
  { id: "calendario", titulo: "Calendário de plantio por região", publico: "todos", situacao: "experimente", ancora: "#calendario",
    texto: "Escolha a região e o mês e veja o que plantar agora, com base no Catálogo Brasileiro de Hortaliças (Embrapa e Sebrae)." },
  { id: "quiz", titulo: "Que horta cabe na sua casa?", publico: "familias", situacao: "experimente", ancora: "#quiz",
    texto: "Três perguntas sobre espaço, sol e tempo, e uma sugestão de primeira horta, até para quem mora em apartamento." },
  { id: "livros", titulo: "Livros ilustrados narrados", publico: "todos", situacao: "em-preparacao",
    texto: "Histórias da Vivi sobre sementes, colheita e comida, para ouvir e virar a página com o dedo." },
  { id: "app-pais", titulo: "App dos pais", publico: "familias", situacao: "em-preparacao",
    texto: "Atividades da semana, receitas, calendário da sua região e as descobertas da criança, só para a família." },
  { id: "espaco-crianca", titulo: "Espaço da criança para pré-leitores", publico: "familias", situacao: "em-preparacao", exclusivo: true,
    texto: "Tudo com imagem e áudio, alvos grandes, sem anúncios, sem compras e sem mecânicas que prendem a criança na tela." },
  { id: "app-escola", titulo: "App da escola com planos de aula", publico: "escolas", situacao: "em-preparacao",
    texto: "Planos por pilar e faixa etária, turmas sem alunos identificados e professores convidados pela coordenação." },
  { id: "horta-coletiva", titulo: "Horta coletiva da turma", publico: "escolas", situacao: "em-preparacao", exclusivo: true,
    texto: "A turma acompanha junto o canteiro da escola, em modo projetor, sem dado individual de nenhuma criança." },
];

export const funcionalidadesPara = (p: Publico) => FUNCIONALIDADES.filter((f) => f.publico === p || f.publico === "todos");
