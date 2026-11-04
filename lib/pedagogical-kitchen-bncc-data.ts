import {
  AccessType,
  BnccAgeStage,
  BnccEnvironmentalTheme,
  BnccFieldCode,
  BnccObjectiveDescriptor,
  PedagogicalPillar,
} from '@/types/vivilandia';

export interface FamilyCookingStep {
  stepNumber: number;
  title: string;
  durationMinutes: number;
  littleChefMission: {
    actionTitle: string;
    detailedInstruction: string;
    sensoryDiscovery: string;
    spokenNarrationForChild: string;
  };
  adultGuardianMission: {
    actionTitle: string;
    detailedInstruction: string;
    safetyAlert: string;
  };
  foodSelectivityTip: string;
}

export interface InteractiveFamilyRecipe {
  id: string;
  title: string;
  subtitle: string;
  featuredFoodName: string;
  pillar: PedagogicalPillar;
  accessType: AccessType; // 'FREE' | 'PAID'
  unlockedBySource: {
    sourceType: 'BOOK' | 'GAME';
    itemId: string;
    itemTitle: string;
  };
  prepTimeMinutes: number;
  servings: string;
  ageRecommendation: string;
  bnccCodes: string[];
  nutritionalScienceFact: string;
  selectivityVictoryBadge: string;
  ingredients: {
    name: string;
    amount: string;
    sensoryNote: string;
  }[];
  steps: FamilyCookingStep[];
  rewardGoldenSeeds: number;
}

export const INTERACTIVE_FAMILY_RECIPES: InteractiveFamilyRecipe[] = [
  {
    id: 'receita-salada-arco-iris-girassol',
    title: 'Salada Arco-Íris Crocante com Sementinhas de Girassol',
    subtitle:
      'Uma aventura sensorial de cores, texturas crocantes e folhas rasgadas à mão pela criança',
    featuredFoodName: 'Alface, Cenoura, Tomatinho e Sementes de Girassol',
    pillar: 'Cozinhar',
    accessType: 'FREE',
    unlockedBySource: {
      sourceType: 'BOOK',
      itemId: 'livro-sementinha-girassol',
      itemTitle: 'O Mistério da Sementinha Dourada',
    },
    prepTimeMinutes: 15,
    servings: '3 a 4 porções em família',
    ageRecommendation: '2 a 8 anos',
    bnccCodes: ['EI02CG04', 'EI03CG04', 'EI03ET03'],
    nutritionalScienceFact:
      'As sementes de girassol tostadas são ricas em vitamina E e magnésio, e o colorido da cenoura com tomate oferece betacaroteno e licopeno protetores!',
    selectivityVictoryBadge: 'Explorador das Cores Crocantes',
    rewardGoldenSeeds: 25,
    ingredients: [
      {
        name: 'Folhas de alface baby ou crespa da horta',
        amount: '6 folhas frescas',
        sensoryNote: 'Textura macia que faz "crec" quando rasgada com as mãos',
      },
      {
        name: 'Cenoura média lavada',
        amount: '1 unidade',
        sensoryNote: 'Cor laranja vibrante e barulhinho crocante ao morder',
      },
      {
        name: 'Tomatinhos-cereja doces',
        amount: '8 unidades',
        sensoryNote: 'Bolinhas vermelhas brilhantes e suculentas',
      },
      {
        name: 'Sementes de girassol sem casca (ou gergelim)',
        amount: '2 colheres de sopa',
        sensoryNote: 'Parecem as sementinhas douradas do livro da Soli!',
      },
      {
        name: 'Azeite de oliva, limão suave e pitada de sal',
        amount: '2 colheres de sopa',
        sensoryNote: 'Perfume cítrico que desperta o apetite',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Banho Refrescante nas Folhas e Tomatinhos',
        durationMinutes: 4,
        littleChefMission: {
          actionTitle: 'Dar banho nas folhas na bacia com água fresca',
          detailedInstruction:
            'Coloque as folhas de alface e os tomatinhos dentro de uma bacia com água limpa. Mexa a água com as mãozinhas como se fosse uma chuvinha suave da horta!',
          sensoryDiscovery:
            'Sinta a temperatura fresquinha da água e veja as gotinhas brilhando na superfície da folha!',
          spokenNarrationForChild:
            'Passo número um, Pequeno Chef! Vamos dar um banho bem gostoso nas folhas de alface e nos tomatinhos dentro da bacia com água fresca! Sinta como a folha é macia!',
        },
        adultGuardianMission: {
          actionTitle: 'Higienizar os vegetais e preparar a bancada segura',
          detailedInstruction:
            'Supervisione a lavagem em água corrente após a solução higienizadora e posicione uma bacia plástica ou de inox em altura segura para a criança.',
          safetyAlert:
            'Evite recipientes de vidro pesado e mantenha o piso seco para não escorregar.',
        },
        foodSelectivityTip:
          'Brincar de lavar o alimento reduz a ansiedade tátil de crianças que recusam folhas verdes no prato.',
      },
      {
        stepNumber: 2,
        title: 'Rasgando as Folhas com as Mãozinhas e Fatiando Cores',
        durationMinutes: 5,
        littleChefMission: {
          actionTitle: 'Rasgar a alface com as mãos em pedacinhos divertidos',
          detailedInstruction:
            'Use as pontas dos dedos para rasgar cada folha de alface em pedaços do tamanho de uma nuvem! Escute o barulhinho "crec-crec" que a folha fresca faz!',
          sensoryDiscovery:
            'Coordenação motora fina (movimento de pinça) e percepção auditiva da crocância.',
          spokenNarrationForChild:
            'Passo número dois! Agora você vai usar suas mãozinhas fortes para rasgar as folhas de alface! Ouça o barulhinho crec-crec que a folha faz quando você rasga!',
        },
        adultGuardianMission: {
          actionTitle: 'Usar a faca e o ralador para a cenoura e os tomatinhos',
          detailedInstruction:
            'Enquanto a criança rasga as folhas, utilize a faca serrilhada na tábua para cortar os tomatinhos-cereja ao meio (sentido longitudinal) e rale a cenoura em fios finos.',
          safetyAlert:
            'Uso exclusivo de faca e ralador metálico pelo adulto. Tomatinhos inteiros podem oferecer risco de engasgo para crianças pequenas; sempre corte ao meio.',
        },
        foodSelectivityTip:
          'Quando a própria criança escolhe o tamanho do pedaço da folha que rasgou, ela sente controle e segurança para provar.',
      },
      {
        stepNumber: 3,
        title: 'Emulsão Mágica do Molho Dourado no Potinho',
        durationMinutes: 3,
        littleChefMission: {
          actionTitle: 'Chacoalhar o potinho fechado de molho como um chocalho',
          detailedInstruction:
            'Com o potinho bem fechado pelo adulto, sacuda para cima e para baixo dançando por 10 segundos até o azeite e o limão virarem um molhinho dourado!',
          sensoryDiscovery:
            'Transformação física dos líquidos (emulsão) e ritmo musical na cozinha.',
          spokenNarrationForChild:
            'Passo número três! Segure firme o potinho do molho e sacuda como se fosse um chocalho de música! Um, dois, três, chacoalha, chacoalha! Olha como o molho ficou dourado!',
        },
        adultGuardianMission: {
          actionTitle: 'Dosar o azeite, espremer o limão e vedar a tampa',
          detailedInstruction:
            'Coloque 2 colheres de azeite, gotinhas de limão e uma pitada mínima de sal em um pote plástico pequeno com tampa de rosca firme antes de entregar à criança.',
          safetyAlert:
            'Certifique-se de que a tampa está 100% vedada antes da brincadeira de chacoalhar.',
        },
        foodSelectivityTip:
          'Cheirar o aroma suave do limão com azeite ativa as enzimas digestivas e prepara o paladar.',
      },
      {
        stepNumber: 4,
        title: 'Montando o Sol da Vivilândia no Prato!',
        durationMinutes: 3,
        littleChefMission: {
          actionTitle: 'Espalhar a chuva de sementinhas douradas e experimentar!',
          detailedInstruction:
            'Faça uma caminha verde com a alface, um círculo laranja de cenoura no meio como o Sol, decore com os tomatinhos e jogue uma chuvinha de sementes de girassol por cima!',
          sensoryDiscovery:
            'Composição artística de cores e orgulho de apresentar o prato para a família.',
          spokenNarrationForChild:
            'Último passo, Pequeno Chef! Monte um Sol bem bonito no prato com a cenoura, os tomatinhos e jogue uma chuva de sementinhas douradas por cima! Agora dê uma mordidinha de coelhinho para sentir o croc!',
        },
        adultGuardianMission: {
          actionTitle: 'Servir à mesa em família e celebrar a conquista sem pressão',
          detailedInstruction:
            'Elogie o trabalho artístico da criança ("Olha a salada que o nosso Chef preparou para nós!") e dê o exemplo saboreando junto com entusiasmo genuíno.',
          safetyAlert:
            'Sirva em prato raso estável e acompanhe a refeição sentado à mesa.',
        },
        foodSelectivityTip:
          'Em vez de dizer "Coma tudo", pergunte com curiosidade: "Qual faz o barulho mais crocante na sua boca: a cenoura ou a sementinha?".',
      },
    ],
  },
  {
    id: 'receita-sopa-colorida-lili',
    title: 'Creme Dourado da Horta com Pintinhas Coloridas',
    subtitle:
      'A receita oficial do livro "A Panela Colorida da Horta" para aquecer o coração e descobrir nutrientes',
    featuredFoodName: 'Cenoura, Abóbora, Tomate e Ervas Frescas',
    pillar: 'Cozinhar',
    accessType: 'PAID',
    unlockedBySource: {
      sourceType: 'BOOK',
      itemId: 'livro-festa-colheita-sopa',
      itemTitle: 'A Panela Colorida da Horta',
    },
    prepTimeMinutes: 25,
    servings: '4 tigelinhas',
    ageRecommendation: '3 a 8 anos',
    bnccCodes: ['EI03CG04', 'EI03TS02', 'EI03ET02'],
    nutritionalScienceFact:
      'O cozimento suave da cenoura e do tomate com um fio de azeite libera antioxidantes naturais que fortalecem a imunidade e a visão das crianças!',
    selectivityVictoryBadge: 'Mestre Alquimista da Panela Colorida',
    rewardGoldenSeeds: 35,
    ingredients: [
      {
        name: 'Cenouras médias descascadas',
        amount: '2 unidades',
        sensoryNote: 'Ficam macias como massinha depois de cozidas!',
      },
      {
        name: 'Batata-doce ou abóbora cabotiá em cubos',
        amount: '1 xícara',
        sensoryNote: 'Sabor naturalmente docinho da terra',
      },
      {
        name: 'Tomate maduro sem sementes',
        amount: '1 unidade',
        sensoryNote: 'Dá um tom alaranjado brilhante ao creme',
      },
      {
        name: 'Folhinhas de manjericão ou salsinha fresca',
        amount: '1 punhado',
        sensoryNote: 'Folhinhas verdes perfumadas para finalizar',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Explorando os Ingredientes Crus na Bancada',
        durationMinutes: 5,
        littleChefMission: {
          actionTitle: 'Organizar os cubos coloridos por cor e cheirar as ervas',
          detailedInstruction:
            'Separe em tigelinhas os cubinhos laranjas (cenoura e abóbora), os vermelhos (tomate) e as folhinhas verdes. Cheire o manjericão e conte quantos cubinhos tem!',
          sensoryDiscovery:
            'Classificação matemática por cores e memória olfativa das ervas frescas.',
          spokenNarrationForChild:
            'Passo um! Vamos separar nossos ingredientes por cor igual no livro da Lili: laranja de um lado, vermelho do outro e o verdinho cheiroso por último!',
        },
        adultGuardianMission: {
          actionTitle: 'Descascar e picar os legumes em cubos pequenos na tábua',
          detailedInstruction:
            'Use descascador e faca de chef na bancada para cortar as cenouras, abóbora e tomate em cubos uniformes de 2 cm para cozimento rápido.',
          safetyAlert:
            'Mantenha facas e descascadores longe da borda da bancada.',
        },
        foodSelectivityTip:
          'Permitir que a criança toque no legume cru (frio e firme) e depois compare com ele cozido (morno e macio) ensina previsibilidade sensorial.',
      },
      {
        stepNumber: 2,
        title: 'O Vapor Mágico do Fogão e a Transformação Macia',
        durationMinutes: 12,
        littleChefMission: {
          actionTitle: 'Amasse um cubinho cozido morno com o garfo no pratinho',
          detailedInstruction:
            'Quando o adulto tirar um cubinho de cenoura já cozido e morninho, aperte com o garfo no seu pratinho! Veja como o que era duro ficou macio como purê!',
          sensoryDiscovery:
            'Transformação térmica dos alimentos (duro -> macio) observada na prática.',
          spokenNarrationForChild:
            'Passo dois! Enquanto o adulto cuida da panela no fogão, aperte com o seu garfinho esse pedacinho de cenoura morna! Viu só? Ela ficou macia como uma nuvem!',
        },
        adultGuardianMission: {
          actionTitle: 'Cozinhar os legumes no fogão e bater o creme',
          detailedInstruction:
            'Refogue os cubos com um fio de azeite no fogão, cubra com água quente até amaciar (cerca de 10 min) e bata no mixer ou liquidificador até obter um creme aveludado.',
          safetyAlert:
            'Cabo da panela sempre virado para dentro do fogão. Nunca bata líquidos ferventes em liquidificador fechado sem deixar saída para o vapor.',
        },
        foodSelectivityTip:
          'Texturas aveludadas e homogêneas com pequenos elementos crocantes separados ao lado ajudam crianças seletivas com sopas.',
      },
      {
        stepNumber: 3,
        title: 'Desenhando na Tigela como um Artista da Horta',
        durationMinutes: 5,
        littleChefMission: {
          actionTitle: 'Colocar folhinhas verdes e sementes formando uma carinha feliz',
          detailedInstruction:
            'No seu creme dourado já morninho, coloque duas folhinhas de manjericão como olhinhos e um fiozinho de azeite ou sementes como um sorriso!',
          sensoryDiscovery:
            'Expressão criativa e afeto positivo com o prato preparado.',
          spokenNarrationForChild:
            'Passo três! Agora você é o artista da cozinha! Use as folhinhas verdes para desenhar uma carinha bem feliz em cima do seu creme dourado!',
        },
        adultGuardianMission: {
          actionTitle: 'Testar a temperatura do creme antes de entregar à criança',
          detailedInstruction:
            'Sirva o creme na tigela da criança, verifique se está morno e seguro ao toque antes de chamar o Pequeno Chef para decorar.',
          safetyAlert:
            'Teste sempre a temperatura no centro da tigela antes da criança tocar ou provar.',
        },
        foodSelectivityTip:
          'Chamar a sopa de "Creme Dourado de Pintor" e usar colheres pequenas transforma a degustação em brincadeira lúdica.',
      },
    ],
  },
  {
    id: 'receita-barquinhos-alface-homus',
    title: 'Barquinhos Navegantes de Alface com Patê da Terra',
    subtitle:
      'Receita sem fogo perfeita para pequenos chefs montarem com autonomia e comerem com as mãos',
    featuredFoodName: 'Alface Crocante, Cenoura Ralada e Grão-de-Bico',
    pillar: 'Colher',
    accessType: 'FREE',
    unlockedBySource: {
      sourceType: 'GAME',
      itemId: 'game-plantar-colher-cozinhar',
      itemTitle: 'Mini-Jogo: Plantar, Colher e Cozinhar',
    },
    prepTimeMinutes: 12,
    servings: '6 barquinhos crocantes',
    ageRecommendation: '2 a 7 anos',
    bnccCodes: ['EI02CG04', 'EI03CG04', 'EI03EO03'],
    nutritionalScienceFact:
      'O grão-de-bico é uma semente leguminosa rica em proteínas vegetais e triptofano, nutriente que promove bem-estar e alegria!',
    selectivityVictoryBadge: 'Capitão dos Barquinhos Verdes',
    rewardGoldenSeeds: 20,
    ingredients: [
      {
        name: 'Folhas inteiras de alface americana ou romana',
        amount: '6 folhas em formato de concha',
        sensoryNote: 'Formato natural de canoa ou barquinho!',
      },
      {
        name: 'Grão-de-bico cozido (ou ricota cremosa)',
        amount: '1 xícara',
        sensoryNote: 'Vira uma pastinha macia para passar no barco',
      },
      {
        name: 'Cenoura ralada fininha e milho doce',
        amount: '1/2 xícara',
        sensoryNote: 'Os passageiros coloridos do nosso barquinho!',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Amassando o Patê Mágico de Sementes',
        durationMinutes: 5,
        littleChefMission: {
          actionTitle: 'Misturar a pastinha cremosa na tigela com colher de pau',
          detailedInstruction:
            'Com a colher de pau na mão, mexa em círculos o grão-de-bico amassadinho com azeite até ficar bem cremoso como uma nuvem!',
          sensoryDiscovery:
            'Força muscular nos braços e coordenação bimanual segurando a tigela.',
          spokenNarrationForChild:
            'Passo um, Capitão da Cozinha! Segure a tigela com uma mão e mexa o patê com a colher de pau fazendo rodas bem grandes!',
        },
        adultGuardianMission: {
          actionTitle: 'Processar ou amassar previamente o grão-de-bico cozido',
          detailedInstruction:
            'Passe o grão-de-bico cozido pelo processador com um fio de azeite e água filtrada (ou amasse bem com um amassador de batatas) e entregue para a criança finalizar a mistura.',
          safetyAlert:
            'Se usar processador elétrico, opere-o longe do alcance das mãos da criança.',
        },
        foodSelectivityTip:
          'Pastinhas cremosas servem como "cola divertida" para que vegetais crus não caiam e sejam aceitos mais facilmente.',
      },
      {
        stepNumber: 2,
        title: 'Embarcando os Passageiros Coloridos na Folha!',
        durationMinutes: 7,
        littleChefMission: {
          actionTitle: 'Espalhar o patê na folha de alface e colocar cenoura por cima',
          detailedInstruction:
            'Use uma colher pequena para colocar o patê dentro da folha de alface e depois convide os passageiros: tirinhas de cenoura e grãozinhos de milho!',
          sensoryDiscovery:
            'Comer com as próprias mãos (finger food saudável) estimula a autonomia infantil.',
          spokenNarrationForChild:
            'Passo dois! Coloque o patê dentro da folha de alface e chame os passageiros laranjas e amarelos para passear no barquinho! Agora é só navegar até a boquinha: nhac!',
        },
        adultGuardianMission: {
          actionTitle: 'Selecionar folhas firmes e enxutas em formato de barquinho',
          detailedInstruction:
            'Seque bem as folhas de alface lavadas com papel-toalha ou centrífuga de salada para que fiquem crocantes e firmes na mão da criança.',
          safetyAlert:
            'Verifique se os talos muito rígidos foram aparados para facilitar a mordida.',
        },
        foodSelectivityTip:
          'Comer com as mãos sem talheres reduz a formalidade da refeição e aumenta em até 2x a disposição da criança para experimentar folhas.',
      },
    ],
  },
  {
    id: 'receita-bolinho-casca-banana-abelhas',
    title: 'Muffin Dourado Zero Desperdício da Colmeia',
    subtitle:
      'Aprendendo sobre sustentabilidade e polinizadores aproveitando a banana inteira com aveia!',
    featuredFoodName: 'Banana Madura com Casca Higienizada, Aveia e Canela',
    pillar: 'Plantar',
    accessType: 'PAID',
    unlockedBySource: {
      sourceType: 'BOOK',
      itemId: 'item-3',
      itemTitle: 'O Hotel das Abelhas Sem Ferrão / Mestre da Composteira',
    },
    prepTimeMinutes: 30,
    servings: '8 mini-bolinhos',
    ageRecommendation: '3 a 8 anos',
    bnccCodes: ['EI03ET03', 'EI03CG04', 'EI03EO03'],
    nutritionalScienceFact:
      'A casca da banana madura higienizada possui o dobro de potássio e fibras solúveis da polpa, ensinando na prática a culinária sustentável sem desperdício!',
    selectivityVictoryBadge: 'Guardião Zero Desperdício',
    rewardGoldenSeeds: 35,
    ingredients: [
      {
        name: 'Bananas bem madurinhas (polpa + metade da casca bem lavada)',
        amount: '2 unidades',
        sensoryNote: 'Super docinhas e perfumadas naturalmente!',
      },
      {
        name: 'Aveia em flocos finos',
        amount: '1 e 1/2 xícara',
        sensoryNote: 'Grão nutritivo que dá energia para brincar',
      },
      {
        name: 'Ovos caipiras e 1 pitada de canela em pó',
        amount: '2 ovos',
        sensoryNote: 'Perfume quentinho de padaria em casa',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Amassando as Bananas e Sentindo o Perfume da Canela',
        durationMinutes: 6,
        littleChefMission: {
          actionTitle: 'Amassar as bananas com o garfo e polvilhar canela',
          detailedInstruction:
            'Em um prato fundo, aperte as rodelas de banana madura com o garfo até virar um mingauzinho cheiroso e jogue uma pitadinha de canela!',
          sensoryDiscovery:
            'Aroma adocicado da canela e coordenação com garfo.',
          spokenNarrationForChild:
            'Passo um! Amasse a banana bem madurinha com o seu garfo e sinta o cheirinho doce da canela que veio da árvore!',
        },
        adultGuardianMission: {
          actionTitle: 'Higienizar a casca e bater no liquidificador com os ovos',
          detailedInstruction:
            'Escove e higienize a casca da banana orgânica, bata meia casca picada com os ovos no liquidificador e junte ao purê amassado pela criança.',
          safetyAlert:
            'Quebre os ovos separadamente em uma tigela pequena antes de juntar à receita.',
        },
        foodSelectivityTip:
          'Explicar que estamos salvando a casca nutritiva conecta a criança ao cuidado com a Terra.',
      },
      {
        stepNumber: 2,
        title: 'Misturando a Aveia e Assando no Forno Quentinho',
        durationMinutes: 24,
        littleChefMission: {
          actionTitle: 'Colocar a aveia na tigela e organizar as forminhas de silicone',
          detailedInstruction:
            'Despeje a xícara de aveia na tigela, misture tudo com a colher e coloque as forminhas coloridas de silicone na assadeira fria!',
          sensoryDiscovery:
            'Noção de volume (xícara cheia/vazia) e paciência aguardando o tempo do forno.',
          spokenNarrationForChild:
            'Passo dois! Misture a aveia na tigela e arrume as forminhas coloridas! Agora o adulto vai colocar no forno e logo a cozinha inteira vai ficar perfumada!',
        },
        adultGuardianMission: {
          actionTitle: 'Levar ao forno pré-aquecido a 180°C por 18 minutos',
          detailedInstruction:
            'Distribua a massa nas forminhas e leve ao forno pré-aquecido usando luvas térmicas. Retire e deixe amornar sobre uma grade antes de servir.',
          safetyAlert:
            'Mantenha a criança afastada da porta do forno aquecido durante a colocação e retirada da assadeira.',
        },
        foodSelectivityTip:
          'O aroma do bolinho assando prepara o sistema sensorial da criança vários minutos antes da hora de provar.',
      },
    ],
  },
];

/**
 * Mapeamento Oficial dos 5 Campos de Experiência da BNCC (Educação Infantil)
 */
export const BNCC_EXPERIENCE_FIELDS: {
  code: BnccFieldCode;
  title: string;
  shortName: string;
  pedagogicalFocus: string;
}[] = [
  {
    code: 'ET',
    title: 'Espaços, tempos, quantidades, relações e transformações',
    shortName: 'ET · Natureza e Transformações',
    pedagogicalFocus:
      'Observação de fenômenos naturais (germinação, chuva, solo, compostagem), medidas e investigação científica infantil.',
  },
  {
    code: 'CG',
    title: 'Corpo, gestos e movimentos',
    shortName: 'CG · Corpo, Cuidado e Alimentação',
    pedagogicalFocus:
      'Práticas de autocuidado, higiene alimentar, manipulação sensorial de sementes, folhas e utensílios seguros.',
  },
  {
    code: 'EO',
    title: 'O eu, o outro e o nós',
    shortName: 'EO · Convivência e Empatia Ecológica',
    pedagogicalFocus:
      'Cooperação no canteiro coletivo, partilha da colheita e respeito aos seres vivos e colegas.',
  },
  {
    code: 'TS',
    title: 'Traços, sons, cores e formas',
    shortName: 'TS · Cores da Natureza e Sons',
    pedagogicalFocus:
      'Pigmentos naturais de frutos e raízes, sons da chuva e dos polinizadores, expressão plástica com elementos naturais.',
  },
  {
    code: 'EF',
    title: 'Escuta, fala, pensamento e imaginação',
    shortName: 'EF · Narrativas e Oralidade',
    pedagogicalFocus:
      'Escuta de histórias interativas, formulação de hipóteses sobre o crescimento das plantas e relatos do diário.',
  },
];

export const BNCC_ENVIRONMENTAL_THEMES: {
  id: BnccEnvironmentalTheme;
  label: string;
  pillar: PedagogicalPillar;
  description: string;
}[] = [
  {
    id: 'AGUA',
    label: 'Água & Ciclo da Chuva',
    pillar: 'Plantar',
    description: 'Hidratação das sementes (embebição), uso consciente da água e rega do canteiro.',
  },
  {
    id: 'SOLO',
    label: 'Solo Vivo & Germinação',
    pillar: 'Plantar',
    description: 'Aeração da terra pelas minhocas, raízes subterrâneas e berço de sementes.',
  },
  {
    id: 'POLINIZADORES',
    label: 'Polinizadores & Biodiversidade',
    pillar: 'Colher',
    description: 'Abelhas nativas sem ferrão, flores do pomar e formação dos frutos.',
  },
  {
    id: 'ALIMENTACAO',
    label: 'Alimentação Saudável & Cores no Prato',
    pillar: 'Cozinhar',
    description: 'Higiene alimentar, vitaminas das cores naturais e superação da seletividade.',
  },
  {
    id: 'COMPOSTAGEM',
    label: 'Compostagem & Ciclo Orgânico',
    pillar: 'Plantar',
    description: 'Separação de resíduos orgânicos, transformação em húmus e zero desperdício.',
  },
];

/**
 * Descritores Oficiais da BNCC da Educação Infantil utilizados na Vivilândia
 */
export const BNCC_OFFICIAL_DESCRIPTORS: BnccObjectiveDescriptor[] = [
  {
    code: 'EI03ET03',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Identificar e selecionar fontes de informações, para responder a questões sobre a natureza, seus fenômenos, sua conservação.',
  },
  {
    code: 'EI02ET03',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    ageStage: 'CRECHE',
    ageGroupLabel: 'Creche · Crianças Bem Pequenas (1 ano e 7 meses a 3 anos e 11 meses)',
    description:
      'Compartilhar, com outras crianças, situações de cuidado de plantas e animais nos espaços da instituição e fora dela.',
  },
  {
    code: 'EI03ET02',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Observar e descrever mudanças em diferentes materiais, resultantes de ações sobre eles, em experimentos envolvendo fenômenos naturais e artificiais.',
  },
  {
    code: 'EI02ET02',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    ageStage: 'CRECHE',
    ageGroupLabel: 'Creche · Crianças Bem Pequenas (1 ano e 7 meses a 3 anos e 11 meses)',
    description:
      'Observar, relatar e descrever incidentes do cotidiano e fenômenos naturais (luz solar, vento, chuva etc.).',
  },
  {
    code: 'EI03CG04',
    fieldCode: 'CG',
    fieldLabel: 'Corpo, gestos e movimentos',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Adotar hábitos de autocuidado relacionados a higiene, alimentação, conforto e aparência.',
  },
  {
    code: 'EI02CG04',
    fieldCode: 'CG',
    fieldLabel: 'Corpo, gestos e movimentos',
    ageStage: 'CRECHE',
    ageGroupLabel: 'Creche · Crianças Bem Pequenas (1 ano e 7 meses a 3 anos e 11 meses)',
    description:
      'Demonstrar progressiva independência no cuidado do seu corpo e na experimentação de alimentos saudáveis.',
  },
  {
    code: 'EI03EO03',
    fieldCode: 'EO',
    fieldLabel: 'O eu, o outro e o nós',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Ampliar as relações interpessoais, desenvolvendo atitudes de participação e cooperação no cuidado coletivo da horta.',
  },
  {
    code: 'EI03TS02',
    fieldCode: 'TS',
    fieldLabel: 'Traços, sons, cores e formas',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Expressar-se livremente por meio de desenho, pintura, colagem, dobradura e escultura, utilizando pigmentos e elementos naturais.',
  },
  {
    code: 'EI03EF01',
    fieldCode: 'EF',
    fieldLabel: 'Escuta, fala, pensamento e imaginação',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    description:
      'Expressar ideias, desejos e sentimentos sobre suas vivências, por meio da linguagem oral e de registros do diário de plantio.',
  },
];

export interface BnccPedagogicalTrail {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  ageStage: BnccAgeStage; // 'CRECHE' | 'PRE_ESCOLA'
  ageGroupLabel: string;
  fieldCode: BnccFieldCode;
  fieldLabel: string;
  environmentalTheme: BnccEnvironmentalTheme;
  environmentalThemeLabel: string;
  pillar: PedagogicalPillar;
  accessType: AccessType; // 'FREE' | 'PAID'
  bnccObjectives: BnccObjectiveDescriptor[];
  interactiveBookComponent: {
    bookId: string;
    title: string;
    narrationFocus: string;
    durationMinutes: number;
  };
  miniGameComponent: {
    gameId: string;
    title: string;
    pedagogicalMechanic: string;
    durationMinutes: number;
  };
  classroomPracticalActivity: {
    title: string;
    durationMinutes: number;
    materials: string[];
    steps: string[];
    draViviScientificNote: string;
    observableEvidenceForReport: string;
  };
  familyRecipeBridgeId: string;
}

export const BNCC_PEDAGOGICAL_TRAILS: BnccPedagogicalTrail[] = [
  {
    id: 'trilha-bncc-solo-agua-creche',
    code: 'TRILHA-VIV-01',
    title: 'Despertar da Semente: Água Fresca e Terra Viva na Creche',
    subtitle:
      'Investigação sensorial do solo úmido, chuva e germinação do feijão no algodão para crianças bem pequenas',
    ageStage: 'CRECHE',
    ageGroupLabel: 'Creche · Crianças Bem Pequenas (2 a 3 anos e 11 meses)',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    environmentalTheme: 'AGUA',
    environmentalThemeLabel: 'Água & Germinação no Solo',
    pillar: 'Plantar',
    accessType: 'FREE',
    bnccObjectives: [
      BNCC_OFFICIAL_DESCRIPTORS[1], // EI02ET03
      BNCC_OFFICIAL_DESCRIPTORS[3], // EI02ET02
    ],
    interactiveBookComponent: {
      bookId: 'livro-sementinha-girassol',
      title: 'O Mistério da Sementinha Dourada (Páginas 1 a 3)',
      narrationFocus:
        'Projeção na roda de conversa com escuta ativa dos sons da chuva e escolha coletiva do regador com água limpa.',
      durationMinutes: 15,
    },
    miniGameComponent: {
      gameId: 'game-plantar-colher-cozinhar',
      title: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 1 · Rega e Sol)',
      pedagogicalMechanic:
        'As crianças tocam no regador na lousa digital para hidratar o canteiro e observar o brotinho surgir.',
      durationMinutes: 10,
    },
    classroomPracticalActivity: {
      title: 'Berçário Transparente de Feijões na Janela da Sala',
      durationMinutes: 25,
      materials: [
        'Copinhos transparentes reutilizáveis identificados com a foto de cada criança',
        'Algodão hidrófilo e borrifador com água filtrada',
        'Sementes de feijão carioca e girassol',
      ],
      steps: [
        '1. Em roda, deixe as crianças sentirem a diferença entre o algodão seco e o algodão molhado com o borrifador.',
        '2. Cada criança acomoda 2 grãos de feijão no seu potinho e borrifa 3 jatos de água.',
        '3. Posicione os potinhos na bandeja iluminada da janela e nomeie o Guardião do Regador do dia.',
      ],
      draViviScientificNote:
        'A visualização através do copo transparente permite que crianças de 2 a 3 anos compreendam que a raiz nasce antes das folhas (geotropismo positivo).',
      observableEvidenceForReport:
        'A criança demonstra cuidado ao borrifar água sem encharcar e verbaliza a mudança do grão inchado após 48 horas (EI02ET03).',
    },
    familyRecipeBridgeId: 'receita-salada-arco-iris-girassol',
  },
  {
    id: 'trilha-bncc-solo-compostagem-pre',
    code: 'TRILHA-VIV-02',
    title: 'Engenheiras da Terra: Minhocas, Húmus e Compostagem Escolar',
    subtitle:
      'Trilha investigativa sobre decomposição orgânica, reciclagem de nutrientes e conservação da natureza',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    environmentalTheme: 'COMPOSTAGEM',
    environmentalThemeLabel: 'Compostagem & Ciclo Orgânico',
    pillar: 'Plantar',
    accessType: 'FREE',
    bnccObjectives: [
      BNCC_OFFICIAL_DESCRIPTORS[0], // EI03ET03
      BNCC_OFFICIAL_DESCRIPTORS[2], // EI03ET02
      BNCC_OFFICIAL_DESCRIPTORS[6], // EI03EO03
    ],
    interactiveBookComponent: {
      bookId: 'livro-sementinha-girassol',
      title: 'O Mistério da Sementinha Dourada (Nó da Minhoca Nina e Composteira)',
      narrationFocus:
        'Debate sobre a decisão ecológica da Página 4: por que cascas viram adubo e plásticos não pertencem ao solo.',
      durationMinutes: 15,
    },
    miniGameComponent: {
      gameId: 'item-2',
      title: 'Jogo Interativo: Mestre da Composteira',
      pedagogicalMechanic:
        'Classificação interativa entre resíduos orgânicos compostáveis (cascas de banana, folhas secas) e rejeitos recicláveis.',
      durationMinutes: 15,
    },
    classroomPracticalActivity: {
      title: 'Terrário de Camadas e Observação de Minhocas Californianas com Lupa',
      durationMinutes: 35,
      materials: [
        '1 pote grande de vidro transparente com tampa furada',
        'Camadas alternadas de terra vegetal, areia lavada e folhas secas trituradas',
        'Cascas de frutas do lanche da turma e lupas de mão infantis',
      ],
      steps: [
        '1. Monte com a turma um "sanduíche de solo" alternando terra escura e areia clara para visualizar os túneis.',
        '2. Deposite cascas picadas de banana e maçã no topo e cubra com folhas secas.',
        '3. Ao longo de 2 semanas, registre em desenho coletivo como as camadas se misturam e se transformam em húmus escuro.',
      ],
      draViviScientificNote:
        'O cheiro de "terra de floresta após a chuva" (geosmina) comprova para as crianças que a composteira aeróbica é limpa, cheirosa e cheia de vida.',
      observableEvidenceForReport:
        'A criança seleciona fontes visuais com a lupa, formula hipóteses sobre a transformação das cascas em terra preta e separa o lixo orgânico no refeitório (EI03ET03 / EI03ET02).',
    },
    familyRecipeBridgeId: 'receita-bolinho-casca-banana-abelhas',
  },
  {
    id: 'trilha-bncc-alimentacao-cores-pre',
    code: 'TRILHA-VIV-03',
    title: 'Alquimia das Cores no Prato: Da Colheita à Cozinha Experimental',
    subtitle:
      'Superando a seletividade alimentar através da investigação de raízes, folhas, frutos e preparo coletivo',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    fieldCode: 'CG',
    fieldLabel: 'Corpo, gestos e movimentos',
    environmentalTheme: 'ALIMENTACAO',
    environmentalThemeLabel: 'Alimentação Saudável & Cores no Prato',
    pillar: 'Cozinhar',
    accessType: 'PAID',
    bnccObjectives: [
      BNCC_OFFICIAL_DESCRIPTORS[4], // EI03CG04
      BNCC_OFFICIAL_DESCRIPTORS[7], // EI03TS02
      BNCC_OFFICIAL_DESCRIPTORS[0], // EI03ET03
    ],
    interactiveBookComponent: {
      bookId: 'livro-festa-colheita-sopa',
      title: 'A Panela Colorida da Horta (História Completa)',
      narrationFocus:
        'Identificação dos pigmentos protetores (licopeno vermelho do tomate, betacaroteno laranja da cenoura e clorofila verde).',
      durationMinutes: 15,
    },
    miniGameComponent: {
      gameId: 'game-plantar-colher-cozinhar',
      title: 'Mini-Jogo: Plantar, Colher e Cozinhar (Fase 3 · Lavar na Torneira e Montar o Prato)',
      pedagogicalMechanic:
        'Higienização das hortaliças na torneira virtual e montagem equilibrada do prato arco-íris.',
      durationMinutes: 15,
    },
    classroomPracticalActivity: {
      title: 'Oficina de Tintas Naturais Comestíveis e Barquinhos Crocantes',
      durationMinutes: 40,
      materials: [
        'Beterraba cozida, cenoura ralada, folhas de espinafre/alface e açafrão',
        'Papel canson grosso para pintura com pigmentos vegetais',
        'Folhas de alface higienizadas e patê de grão-de-bico para degustação',
      ],
      steps: [
        '1. Extraia com as crianças o caldo colorido da beterraba (roxo), cenoura (laranja) e couve/espinafre (verde).',
        '2. As crianças pintam sua "Horta dos Sonhos" usando as tintas naturais extraídas dos vegetais.',
        '3. Na sequência, cada pequeno chef lava as mãos e monta seu próprio Barquinho de Alface para degustação coletiva.',
      ],
      draViviScientificNote:
        'A familiarização artística e multissensorial com o vegetal fora do momento da refeição desbloqueia a curiosidade gustativa na Educação Infantil.',
      observableEvidenceForReport:
        'A criança higieniza as mãos e as folhas com autonomia, nomeia a origem vegetal dos alimentos e experimenta novos vegetais preparados pelo grupo (EI03CG04 / EI03TS02).',
    },
    familyRecipeBridgeId: 'receita-sopa-colorida-lili',
  },
  {
    id: 'trilha-bncc-polinizadores-pre',
    code: 'TRILHA-VIV-04',
    title: 'Guardiões das Flores: Abelhas Sem Ferrão e Biodiversidade do Pomar',
    subtitle:
      'Investigação sobre polinização, respeito aos insetos benéficos e formação de frutos e sementes',
    ageStage: 'PRE_ESCOLA',
    ageGroupLabel: 'Pré-Escola · Crianças Pequenas (4 a 5 anos e 11 meses)',
    fieldCode: 'ET',
    fieldLabel: 'Espaços, tempos, quantidades, relações e transformações',
    environmentalTheme: 'POLINIZADORES',
    environmentalThemeLabel: 'Polinizadores & Biodiversidade',
    pillar: 'Colher',
    accessType: 'PAID',
    bnccObjectives: [
      BNCC_OFFICIAL_DESCRIPTORS[0], // EI03ET03
      BNCC_OFFICIAL_DESCRIPTORS[6], // EI03EO03
      BNCC_OFFICIAL_DESCRIPTORS[8], // EI03EF01
    ],
    interactiveBookComponent: {
      bookId: 'item-3',
      title: 'O Hotel das Abelhas Sem Ferrão (Jataí e Mandaçaia)',
      narrationFocus:
        'Desmistificação do medo de abelhas através do conhecimento das espécies nativas brasileiras sem ferrão.',
      durationMinutes: 15,
    },
    miniGameComponent: {
      gameId: 'item-4',
      title: 'Jogo Educativo: Detetives das Raízes, Flores e Frutos',
      pedagogicalMechanic:
        'Associação entre a flor polinizada pela abelha e o fruto que nasce depois (tomate, morango, maracujá).',
      durationMinutes: 15,
    },
    classroomPracticalActivity: {
      title: 'Expedição Fotográfica de Flores e Bebedouro de Pedrinhas para Abelhas',
      durationMinutes: 35,
      materials: [
        'Pratinho raso de barro, bolinhas de gude ou seixos de rio limpos e água fresca',
        'Flores de cosmos, manjericão florido ou girassol no jardim da escola',
        'Prancheta de observação para desenho de campo',
      ],
      steps: [
        '1. Monte com a turma um "Oásis para Polinizadores": coloque pedrinhas no prato raso com água para que as abelhas pousem sem se afogar.',
        '2. Observe a uma distância respeitosa quais flores recebem mais visitas ao sol da manhã.',
        '3. Registre no Diário da Turma quantas pétalas e cores cada flor possui.',
      ],
      draViviScientificNote:
        'Mais de 75% dos cultivos alimentares dependem de polinizadores. Ensinar a criança a observar sem espantar forma cidadãos regenerativos.',
      observableEvidenceForReport:
        'A criança identifica a função ecológica das abelhas na produção de frutos, respeita os pequenos animais do jardim e relata suas observações oralmente (EI03ET03 / EI03EF01).',
    },
    familyRecipeBridgeId: 'receita-bolinho-casca-banana-abelhas',
  },
  {
    id: 'trilha-bncc-solo-raizes-creche',
    code: 'TRILHA-VIV-05',
    title: 'Tesouros Escondidos na Terra: Raízes, Folhas e Cheiros da Horta',
    subtitle:
      'Exploração tátil e olfativa de ervas aromáticas e raízes para crianças bem pequenas na Creche',
    ageStage: 'CRECHE',
    ageGroupLabel: 'Creche · Crianças Bem Pequenas (1 ano e 7 meses a 3 anos e 11 meses)',
    fieldCode: 'CG',
    fieldLabel: 'Corpo, gestos e movimentos',
    environmentalTheme: 'SOLO',
    environmentalThemeLabel: 'Solo Vivo & Plantio Sensorial',
    pillar: 'Colher',
    accessType: 'PAID',
    bnccObjectives: [
      BNCC_OFFICIAL_DESCRIPTORS[5], // EI02CG04
      BNCC_OFFICIAL_DESCRIPTORS[1], // EI02ET03
    ],
    interactiveBookComponent: {
      bookId: 'livro-sementinha-girassol',
      title: 'O Mistério da Sementinha Dourada (Exploração Sonora de Hotspots)',
      narrationFocus:
        'Toque nos elementos sonoros da tela (Minhoca Nina, Cenoura Crocante e Abelha) com repetição de vocabulário.',
      durationMinutes: 12,
    },
    miniGameComponent: {
      gameId: 'item-4',
      title: 'Jogo: Detetives das Raízes e Folhas (Modo Creche)',
      pedagogicalMechanic:
        'Descoberta visual do que cresce embaixo da terra (cenoura, beterraba) e em cima da terra (alface, tomate).',
      durationMinutes: 10,
    },
    classroomPracticalActivity: {
      title: 'Caixa Surpresa de Terra Fofinha e Colheita de Cenouras',
      durationMinutes: 25,
      materials: [
        'Bacia larga com substrato vegetal limpo e úmido',
        'Cenouras e beterrabas reais com rama verde enterradas parcialmente',
        'Raminhos de hortelã e manjericão para exploração olfativa',
      ],
      steps: [
        '1. Esconda cenouras reais com o topete verde aparecendo na bacia de substrato limpo.',
        '2. Convide cada criança a puxar pelo topete verde e descobrir a raiz laranja escondida!',
        '3. Lave as cenouras na bacia de água com escovinhas macias.',
      ],
      draViviScientificNote:
        'O contato com o substrato natural estimula a microbiota saudável e o desenvolvimento sensório-motor na primeira infância.',
      observableEvidenceForReport:
        'A criança explora texturas naturais com segurança, participa da lavagem das raízes e compartilha utensílios com os colegas (EI02CG04 / EI02ET03).',
    },
    familyRecipeBridgeId: 'receita-barquinhos-alface-homus',
  },
];
