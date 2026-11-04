import { InteractiveBook } from '@/types/interactive-engine';

const INTERACTIVE_BOOKS_STORAGE_KEY = 'vivilandia_interactive_books_v1';

/**
 * Acervo Inicial de Livros Interativos com Nós Ramificados, Hotspots e Mini-Jogos
 * Editável dinamicamente pela gestora no Editor Visual do Backoffice.
 */
export const INITIAL_INTERACTIVE_BOOKS: InteractiveBook[] = [
  {
    id: 'livro-sementinha-girassol',
    title: 'O Mistério da Sementinha Dourada',
    subtitle:
      'Uma aventura interativa sobre solo vivo, água fresca e colheita feliz',
    ageRange: '3 a 6 anos',
    environmentalTheme: 'Germinação, Solo Vivo e Cuidado com a Água',
    environmentalThemeKey: 'AGUA',
    bnccCodes: ['EI02ET03', 'EI03ET03', 'EI03EO03'],
    bnccFields: ['ET', 'EO'],
    unlockedFamilyRecipeId: 'receita-salada-arco-iris-girassol',
    pillar: 'Plantar',
    accessType: 'FREE',
    coverPalette: 'amber',
    author: 'Prof.ª Dra. Vivi Pretz',
    initialNodeId: 'node-1-despertar',
    nodes: [
      {
        id: 'node-1-despertar',
        pageNumber: 1,
        title: 'A Sementinha Adormecida no Jardim',
        illustrationTheme: 'garden_morning',
        narrationText:
          'Era uma vez, no jardim ensolarado da Vivilândia, uma sementinha dourada chamada Soli. Ela dormia quentinha embaixo da terra macia, esperando o momento certo para despertar e conhecer o mundo!',
        scientificCuriosity:
          'As sementes guardam dentro delas um embriãozinho de planta e uma reserva de energia esperando água e calor para germinar.',
        hotspots: [
          {
            id: 'hs-1-semente',
            label: 'Sementinha Soli',
            iconName: 'seed',
            position: { x: 25, y: 65 },
            spokenFact:
              'Oi! Eu sou a Soli! Estou bem quietinha aqui na terra esperando água fresquinha!',
            soundEffect: 'magic',
            rewardSeeds: 5,
            unlockStickerId: 'sticker-semente-soli',
          },
          {
            id: 'hs-1-sol',
            label: 'Sol da Manhã',
            iconName: 'sun',
            position: { x: 76, y: 26 },
            spokenFact:
              'O Sol aquece o solo com carinho e avisa que a primavera chegou na Vivilândia!',
            soundEffect: 'success',
            rewardSeeds: 5,
          },
        ],
        nextPageId: 'node-2-escolha-agua',
      },
      {
        id: 'node-2-escolha-agua',
        pageNumber: 2,
        title: 'O Desafio da Terra Seca',
        illustrationTheme: 'dry_patch',
        narrationText:
          'De repente, o dia ficou muito quente e a terra do canteiro começou a secar! A Soli sentiu muita sede. O que devemos dar para a sementinha beber e despertar com saúde?',
        scientificCuriosity:
          'A entrada de água na semente chama-se embebição: ela hidrata a casquinha e ativa a vida lá dentro!',
        hotspots: [
          {
            id: 'hs-2-regador',
            label: 'Nuvem Amiga',
            iconName: 'cloud_rain',
            position: { x: 22, y: 30 },
            spokenFact:
              'As plantas bebem água limpa pela raiz! Doces e refrigerantes não fazem bem para a horta.',
            soundEffect: 'water',
            rewardSeeds: 5,
          },
        ],
        choices: [
          {
            id: 'choice-agua-fresca',
            label: 'Regador com Água Fresca',
            subtitle: 'Hidratar a terra com gotinhas limpas da chuva',
            iconName: 'watering_can',
            spokenPrompt:
              'Usar o regador com água fresca para molhar a terra!',
            targetPageId: 'node-3-minhoca-amiga',
            isCorrectEcologicalChoice: true,
            feedbackMessage:
              'Parabéns! A água fresca penetrou na terra e acordou a Sementinha Soli com muita saúde!',
            rewardSeeds: 15,
            unlockStickerId: 'sticker-gota-cristalina',
          },
          {
            id: 'choice-doces-coloridos',
            label: 'Calda de Doces e Balas',
            subtitle: 'Jogar açúcar colorido em cima do canteiro',
            iconName: 'chef_hat',
            spokenPrompt: 'Jogar calda de doces e balas na terra?',
            targetPageId: 'node-2-escolha-agua',
            isCorrectEcologicalChoice: false,
            feedbackMessage:
              'Ops! Sementes não bebem calda doce! Elas precisam de água pura e limpinha da natureza. Vamos tentar a outra opção!',
            rewardSeeds: 0,
          },
        ],
      },
      {
        id: 'node-3-minhoca-amiga',
        pageNumber: 3,
        title: 'O Segredo Subterrâneo da Minhoca Nina',
        illustrationTheme: 'underground_soil',
        narrationText:
          'Com a água fresquinha, a casquinha da Soli se abriu e nasceu uma raiz pequenina! Lá embaixo da terra, ela encontrou a Minhoca Nina, que cavava túneis fofinhos para o ar e a água passarem.',
        scientificCuriosity:
          'As minhocas são as engenheiras da terra: seus túneis deixam o solo aerado e produzem húmus cheio de nutrientes!',
        hotspots: [
          {
            id: 'hs-3-minhoca',
            label: 'Minhoca Nina',
            iconName: 'worm',
            position: { x: 32, y: 60 },
            spokenFact:
              'Eu sou a Minhoca Nina! Meus túneis deixam a terra fofinha como um travesseiro para as raízes crescerem!',
            soundEffect: 'sprout',
            rewardSeeds: 10,
            unlockStickerId: 'sticker-minhoca-nina',
          },
          {
            id: 'hs-3-brotinho',
            label: 'Primeira Raiz',
            iconName: 'seed',
            position: { x: 68, y: 55 },
            spokenFact:
              'A raiz funciona como um canudinho natural que suga água e minerais do solo vivo!',
            soundEffect: 'magic',
            rewardSeeds: 10,
          },
        ],
        nextPageId: 'node-4-escolha-adubo',
      },
      {
        id: 'node-4-escolha-adubo',
        pageNumber: 4,
        title: 'Nutrindo o Canteiro para Crescer Forte',
        illustrationTheme: 'rain_sprout',
        narrationText:
          'O brotinho da Soli subiu até a superfície e abriu duas folhinhas verdes! Agora ela precisa de vitaminas naturais na terra para dar frutos. Como vamos cuidar das folhas secas e cascas de frutas que sobraram?',
        scientificCuriosity:
          'Na compostagem, restos de frutas e folhas secas viram adubo orgânico rico em vida para nutrir novas plantas.',
        hotspots: [
          {
            id: 'hs-4-composteira',
            label: 'Composteira Viva',
            iconName: 'compost',
            position: { x: 75, y: 62 },
            spokenFact:
              'Na composteira, cascas de banana e folhas secas se transformam em vitaminas deliciosas para a horta!',
            soundEffect: 'sprout',
            rewardSeeds: 5,
          },
        ],
        choices: [
          {
            id: 'choice-compostagem',
            label: 'Transformar em Adubo na Composteira',
            subtitle: 'Devolver nutrientes naturais para o solo vivo',
            iconName: 'compost',
            spokenPrompt:
              'Colocar folhas secas e cascas na composteira para fazer adubo natural!',
            targetPageId: 'node-5-hora-do-jogo',
            isCorrectEcologicalChoice: true,
            feedbackMessage:
              'Escolha brilhante! O adubo orgânico deixou o canteiro super nutritivo e a plantinha cresceu forte!',
            rewardSeeds: 15,
            unlockStickerId: 'sticker-mestre-composteira',
          },
          {
            id: 'choice-plastico-solo',
            label: 'Misturar Plástico na Terra',
            subtitle: 'Deixar embalagens no meio do canteiro',
            iconName: 'tomato',
            spokenPrompt: 'Misturar embalagens de plástico na terra da horta?',
            targetPageId: 'node-4-escolha-adubo',
            isCorrectEcologicalChoice: false,
            feedbackMessage:
              'Cuidado! Plástico não vira adubo e atrapalha as raízes e minhocas. Plástico vai para a reciclagem! Escolha a composteira!',
            rewardSeeds: 0,
          },
        ],
      },
      {
        id: 'node-5-hora-do-jogo',
        pageNumber: 5,
        title: 'Mãos na Terra: Hora de Plantar, Colher e Cozinhar!',
        illustrationTheme: 'sunny_harvest',
        narrationText:
          'Olha que maravilha! Graças ao seu cuidado, toda a horta da Vivilândia floresceu! Agora a Prof.ª Dra. Vivi Pretz convida você para colocar a mão na massa no nosso desafio especial antes do grande banquete!',
        scientificCuriosity:
          'Quando participamos do plantio e da colheita, nosso cérebro cria afeto pelos alimentos saudáveis e coloridos!',
        embeddedMiniGameId: 'game-plantar-colher-cozinhar',
        hotspots: [
          {
            id: 'hs-5-abelha',
            label: 'Abelha Polinizadora',
            iconName: 'bee',
            position: { x: 28, y: 34 },
            spokenFact:
              'Zzzzz! Eu sou a abelhinha polinizadora! Levo o pólen de flor em flor para nascerem tomates e morangos!',
            soundEffect: 'magic',
            rewardSeeds: 10,
            unlockStickerId: 'sticker-abelha-polinizadora',
          },
          {
            id: 'hs-5-cenoura',
            label: 'Cenoura Crocante',
            iconName: 'carrot',
            position: { x: 70, y: 66 },
            spokenFact:
              'As cenouras crescem escondidinhas debaixo da terra e são ricas em vitamina A para os nossos olhos!',
            soundEffect: 'sprout',
            rewardSeeds: 10,
          },
        ],
        nextPageId: 'node-6-final-cozinha',
      },
      {
        id: 'node-6-final-cozinha',
        pageNumber: 6,
        title: 'A Festa Colorida na Cozinha da Vivilândia',
        illustrationTheme: 'vivi_kitchen',
        narrationText:
          'Que orgulho! A Sementinha Soli virou um lindo pé de alimento saudável, você cuidou das minhocas, fez compostagem e preparou um prato cheio de cores da natureza. Você é um verdadeiro Guardião da Vivilândia!',
        scientificCuriosity:
          'Cada cor no nosso prato representa nutrientes diferentes: verde protege, laranja ajuda a visão e vermelho fortalece o coração!',
        isEndingNode: true,
        unlockStickerId: 'sticker-chef-arco-iris',
        hotspots: [
          {
            id: 'hs-6-chef',
            label: 'Chapéu de Mini-Chef',
            iconName: 'chef_hat',
            position: { x: 50, y: 48 },
            spokenFact:
              'Parabéns, Mini-Chef! Quem planta com amor e colhe com respeito descobre o sabor mágico da natureza!',
            soundEffect: 'fanfare',
            rewardSeeds: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'livro-festa-colheita-sopa',
    title: 'A Panela Colorida da Horta',
    subtitle:
      'Descobrindo de onde vêm as cores dos alimentos na cozinha experimental',
    ageRange: '4 a 8 anos',
    environmentalTheme:
      'Educação Alimentar, Cores Naturais e Zero Desperdício',
    environmentalThemeKey: 'ALIMENTACAO',
    bnccCodes: ['EI03CG04', 'EI03TS02', 'EI03ET03'],
    bnccFields: ['CG', 'TS', 'ET'],
    unlockedFamilyRecipeId: 'receita-sopa-colorida-lili',
    pillar: 'Cozinhar',
    accessType: 'PAID',
    coverPalette: 'terracotta',
    author: 'Prof.ª Dra. Vivi Pretz',
    initialNodeId: 'lili-1',
    nodes: [
      {
        id: 'lili-1',
        pageNumber: 1,
        title: 'A Cozinha Perfumada da Dra. Vivi',
        illustrationTheme: 'vivi_kitchen',
        narrationText:
          'Hoje é dia de festa na cozinha da Vivilândia! Lili trouxe sua cesta cheia de hortaliças fresquinhas e quer montar um prato tão colorido quanto o arco-íris depois da chuva!',
        scientificCuriosity:
          'Os pigmentos naturais das plantas, como o licopeno do tomate e o betacaroteno da cenoura, protegem a nossa saúde!',
        hotspots: [
          {
            id: 'lili-hs-1',
            label: 'Tomate Vermelho',
            iconName: 'tomato',
            position: { x: 35, y: 55 },
            spokenFact:
              'Alimentos vermelhos como o tomate deixam o nosso coração forte e feliz!',
            soundEffect: 'magic',
            rewardSeeds: 10,
          },
          {
            id: 'lili-hs-2',
            label: 'Cenoura Dourada',
            iconName: 'carrot',
            position: { x: 68, y: 60 },
            spokenFact:
              'A cenoura crocante vem lá debaixo da terra e faz super bem para os olhos!',
            soundEffect: 'sprout',
            rewardSeeds: 10,
          },
        ],
        choices: [
          {
            id: 'lili-choice-lavar',
            label: 'Lavar os Vegetais na Água Limpa',
            subtitle: 'Tirar a terrinha das folhas e frutos antes de cortar',
            iconName: 'watering_can',
            spokenPrompt: 'Lavar os vegetais na água corrente!',
            targetPageId: 'lili-2',
            isCorrectEcologicalChoice: true,
            feedbackMessage:
              'Muito bem! Higienizar os alimentos deixa nossa salada segura e crocante!',
            rewardSeeds: 15,
          },
          {
            id: 'lili-choice-sem-lavar',
            label: 'Colocar com Terra na Panela',
            subtitle: 'Pular a etapa de higiene alimentar',
            iconName: 'carrot',
            spokenPrompt: 'Colocar os vegetais sem lavar na panela?',
            targetPageId: 'lili-1',
            isCorrectEcologicalChoice: false,
            feedbackMessage:
              'Ops! Antes de cozinhar ou comer cru, sempre lavamos tudo com água limpa! Tente novamente.',
            rewardSeeds: 0,
          },
        ],
      },
      {
        id: 'lili-2',
        pageNumber: 2,
        title: 'Desafio Prático do Mini-Chef',
        illustrationTheme: 'sunny_harvest',
        narrationText:
          'Agora que os legumes estão limpinhos e brilhantes, vamos colher mais temperos frescos na horta, alimentar a composteira e preparar o banquete!',
        scientificCuriosity:
          'Ervas frescas como manjericão e salsinha realçam o sabor natural dos vegetais sem precisar de excesso de sal.',
        embeddedMiniGameId: 'game-plantar-colher-cozinhar',
        isEndingNode: true,
        hotspots: [
          {
            id: 'lili-hs-3',
            label: 'Chapéu da Chef Lili',
            iconName: 'chef_hat',
            position: { x: 52, y: 45 },
            spokenFact:
              'Você concluiu o livro da Panela Colorida! Que cheirinho delicioso na cozinha!',
            soundEffect: 'fanfare',
            rewardSeeds: 15,
          },
        ],
      },
    ],
  },
];

export function loadInteractiveBooksFromStorage(): InteractiveBook[] {
  if (typeof window === 'undefined') {
    return INITIAL_INTERACTIVE_BOOKS;
  }
  try {
    const raw = window.localStorage.getItem(INTERACTIVE_BOOKS_STORAGE_KEY);
    if (!raw) return INITIAL_INTERACTIVE_BOOKS;
    const parsed = JSON.parse(raw) as InteractiveBook[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_INTERACTIVE_BOOKS;
  } catch {
    return INITIAL_INTERACTIVE_BOOKS;
  }
}

export function saveInteractiveBooksToStorage(books: InteractiveBook[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      INTERACTIVE_BOOKS_STORAGE_KEY,
      JSON.stringify(books)
    );
  } catch {
    // Fallback silencioso
  }
}
