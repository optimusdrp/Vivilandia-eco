import {
  AdminUser,
  EducationalItem,
  FamilyAccount,
  LessonPlan,
  ParentUser,
  SchoolClassroom,
  SchoolTenant,
  SubscriptionPlan,
  UserSubscription,
  VirtualCrop,
  VivilandiaMusicTrack,
} from '@/types/vivilandia';

export const MOCK_ADMIN_USER: AdminUser = {
  id: 'admin-vivi-pretz',
  role: 'SUPER_ADMIN',
  name: 'Prof.ª Dra. Vivi Pretz',
  credentials:
    'Doutora em Agronomia (Ciência do Solo) e Professora de Educação Ambiental para a Educação Infantil',
  email: 'vivi.pretz@plantarcolherecozinhar.com.br',
  permissions: {
    canManageCatalog: true,
    canToggleAccessType: true,
    canManageSchools: true,
    canViewFinancials: true,
  },
};

export const INITIAL_LESSON_PLANS: LessonPlan[] = [
  {
    id: 'aula-01-minhocas-engenheiras',
    code: 'PL-BNCC-01',
    title: 'As Minhocas Engenheiras e o Solo que Respira',
    subtitle: 'Investigação sensorial com lupas sobre porosidade do solo e húmus',
    pillar: 'Plantar',
    ageGroup: 'Maternal (3 a 4 anos)',
    durationMinutes: 45,
    accessType: 'FREE',
    bnccCodes: ['EI02ET01', 'EI02ET03'],
    bnccField: 'Espaços, tempos, quantidades, relações e transformações',
    scientificFoundation:
      'Solo compactado impede a difusão de oxigênio para as raízes. As galerias escavadas por minhocas (Eisenia andrei) criam macroporos de drenagem e enriquecem a rizosfera com ácidos húmicos.',
    materialsNeeded: [
      '2 potes transparentes (um com terra compactada seca, outro com composto úmido e húmus)',
      'Lupas entomológicas infantis',
      'Borrifador com água filtrada',
      'Livro Interativo Vivilândia: O Segredo da Sementinha Dourada',
    ],
    steps: [
      {
        phaseTitle: '1. Roda de Descoberta e Hipóteses',
        duration: '10 min',
        description:
          'Apresentar os dois potes de solo e perguntar às crianças onde uma sementinha conseguiria esticar suas raízes com mais facilidade.',
      },
      {
        phaseTitle: '2. Investigação Científica no Canteiro',
        duration: '25 min',
        description:
          'Com as lupas de mão, observar a textura dos torrões de húmus, sentir o cheiro de terra molhada (geosmina) e identificar os pequenos túneis de ar.',
      },
      {
        phaseTitle: '3. Síntese na Lousa Vivilândia',
        duration: '10 min',
        description:
          'Projetar a página 1 do livro "O Segredo da Sementinha Dourada" e registrar o desenho coletivo das galerias subterrâneas.',
      },
    ],
    familyBridgeActivity:
      'Enviar convite para os pais lerem com a criança o capítulo 1 do livro interativo em casa.',
    relatedCatalogItemId: 'livro-sementinha-girassol',
  },
  {
    id: 'aula-02-semeadura-girassol-sol',
    code: 'PL-BNCC-02',
    title: 'Berçário de Sementes: Água, Luz e Fototropismo',
    subtitle: 'Experimento prático de germinação de girassol e acompanhamento da luz',
    pillar: 'Plantar',
    ageGroup: 'Pré-Escola (4 a 6 anos)',
    durationMinutes: 50,
    accessType: 'FREE',
    bnccCodes: ['EI03ET02', 'EI03ET03'],
    bnccField: 'Espaços, tempos, quantidades, relações e transformações',
    scientificFoundation:
      'A germinação inicia-se pela embebição hídrica através do tegumento. Após a emergência dos cotilédones, os hormônios vegetais (auxinas) direcionam o caule em direção à fonte luminosa.',
    materialsNeeded: [
      'Vasinhos biodegradáveis de fibra de coco',
      'Sementes orgânicas de girassol (Helianthus annuus)',
      'Substrato orgânico peneirado',
      'Palitos de madeira para identificação com nome da criança',
    ],
    steps: [
      {
        phaseTitle: '1. Observação Morfológica da Semente',
        duration: '10 min',
        description:
          'Cada criança examina a casca listrada da semente de girassol e mede a profundidade de plantio usando a ponta do próprio dedo indicador (1,5 cm).',
      },
      {
        phaseTitle: '2. Plantio e Primeira Rega Suave',
        duration: '25 min',
        description:
          'Preenchimento dos vasinhos, acomodação da semente, cobertura leve com terra e rega fina para não deslocar a semente.',
      },
      {
        phaseTitle: '3. Diário da Janela Ensolarada',
        duration: '15 min',
        description:
          'Posicionar a bandeja próxima à janela da sala e inaugurar o calendário de observação de 7 dias.',
      },
    ],
    familyBridgeActivity:
      'Liberar o jogo "Laboratório da Minhoca Feliz" no perfil das crianças da turma.',
    relatedCatalogItemId: 'jogo-compostagem-viva',
  },
  {
    id: 'aula-03-detetives-raizes-folhas-frutos',
    code: 'CL-BNCC-03',
    title: 'Detetives da Colheita: O que é Raiz, Folha ou Fruto?',
    subtitle: 'Classificação botânica lúdica de hortaliças colhidas na horta escolar',
    pillar: 'Colher',
    ageGroup: 'Pré-Escola (4 a 6 anos)',
    durationMinutes: 50,
    accessType: 'PAID',
    bnccCodes: ['EI03ET01', 'EI03ET03', 'EI03CG04'],
    bnccField: 'Corpo, gestos e movimentos · Espaços, tempos e transformações',
    scientificFoundation:
      'Muitas hortaliças chamadas popularmente de legumes são, na botânica, frutos verdadeiros (como o tomate e a abobrinha, que abrigam sementes oriundas do ovário da flor) ou raízes tuberosas (cenoura, beterraba).',
    materialsNeeded: [
      'Cesta com cenouras com rama, folhas de alface/manjericão e tomates-cereja',
      '3 cestos organizadores identificados (Debaixo da Terra / Folhas / Frutos com Sementes)',
      'Faca plástica sem ponta para o educador cortar 1 tomate ao meio',
    ],
    steps: [
      {
        phaseTitle: '1. Colheita Guiada no Canteiro',
        duration: '20 min',
        description:
          'Levar a turma ao canteiro escolar para colher uma raiz (puxando pela base da rama), folhas externas de alface e tomates maduros.',
      },
      {
        phaseTitle: '2. Investigação das Sementes Internas',
        duration: '15 min',
        description:
          'Abrir um tomate-cereja ao meio para revelar as sementes e comparar com a cenoura e a folha de manjericão.',
      },
      {
        phaseTitle: '3. Desafio Coletivo na Lousa',
        duration: '15 min',
        description:
          'Jogar em grupo o desafio "Chef da Colheita Colorida" da Vivilândia.',
      },
    ],
    familyBridgeActivity:
      'Sugerir que a criança ajude os pais a separar raízes e folhas na feira ou supermercado no fim de semana.',
    relatedCatalogItemId: 'jogo-chef-arco-iris',
  },
  {
    id: 'aula-04-oficina-molho-perfumado-sem-fogo',
    code: 'CZ-BNCC-04',
    title: 'Oficina Culinária: As Cores e Aromas da Horta no Prato',
    subtitle: 'Preparo seguro de pasta colorida de cenoura, ricota e manjericão fresco',
    pillar: 'Cozinhar',
    ageGroup: 'Berçário (2 a 3 anos)',
    durationMinutes: 40,
    accessType: 'PAID',
    bnccCodes: ['EI02CG04', 'EI02TS02', 'EI03CG04'],
    bnccField: 'O eu, o outro e o nós · Corpo, gestos e movimentos',
    scientificFoundation:
      'A exposição sensorial repetida e não coercitiva — tocar, cheirar e macerar folhas aromáticas — reduz a neofobia alimentar infantil e estimula a aceitação de fitoquímicos protetores.',
    materialsNeeded: [
      'Folhas frescas de manjericão e hortelã higienizadas',
      'Cenoura ralada fina e ricota amassada com azeite de oliva',
      'Tigelas individuais e colheres de bambu ou silicone',
      'Livro Interativo Vivilândia: A Panela Colorida da Horta',
    ],
    steps: [
      {
        phaseTitle: '1. Ritual de Higiene dos Pequenos Chefs',
        duration: '10 min',
        description:
          'Lavagem das mãos cantada e higienização das folhas de manjericão em bacia com água corrente.',
      },
      {
        phaseTitle: '2. Despertar dos Aromas (Óleos Essenciais)',
        duration: '15 min',
        description:
          'As crianças rasgam delicadamente as folhas de manjericão com os dedos para liberar o aroma natural e misturam à pastinha laranja de cenoura.',
      },
      {
        phaseTitle: '3. Degustação Afetiva em Roda',
        duration: '15 min',
        description:
          'Partilha com pãezinhos integrais e audição da história "A Panela Colorida da Horta".',
      },
    ],
    familyBridgeActivity:
      'Disponibilizar a ficha da receita no E-book Digital de 30 Receitas para os pais reproduzirem em casa.',
    relatedCatalogItemId: 'livro-festa-colheita-sopa',
  },
];

export const INITIAL_EDUCATIONAL_ITEMS: EducationalItem[] = [
  {
    id: 'livro-sementinha-girassol',
    slug: 'o-segredo-da-sementinha-dourada',
    title: 'O Segredo da Sementinha Dourada',
    subtitle: 'Livro interativo narrado sobre dormência, água e fototropismo',
    description:
      'Acompanhe a jornada de Soli, uma semente de girassol que descobre como a água acorda suas raízes e como a luz do sol guia seu crescimento no canteiro.',
    accessType: 'FREE',
    accessTier: 'gratuito',
    format: 'INTERACTIVE_BOOK',
    category: 'livro_interativo',
    targetAudience: 'CHILD',
    price: 0,
    priceBRL: 0,
    ageRange: '3 a 6 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Plantar',
    scientificTopic: 'Germinação, Embebição e Fototropismo',
    author: 'Prof.ª Dra. Vivi Pretz',
    publishedAt: 'Março 2026',
    durationOrSpecs: '4 páginas interativas · Narração em voz inclusa',
    durationOrPages: '4 páginas interativas · Áudio incluso',
    bnccCodes: ['EI02ET03', 'EI03ET03'],
    learningObjectives: [
      'Compreender o papel das minhocas na aeração do solo',
      'Identificar a água e a luz solar como fatores essenciais da germinação',
      'Reconhecer as abelhas como agentes polinizadores amigos da horta',
    ],
    visualPalette: 'amber',
    featured: true,
    bookPages: [
      {
        pageNumber: 1,
        title: 'O Berço de Terra Quentinha',
        storyText:
          'Lá no fundo do canteiro, Soli dormia enroladinha dentro de sua casca protetora. Ao redor dela, as minhocas cavavam túneis macios que deixavam a terra respirar.',
        scientificFact:
          'As galerias das minhocas aumentam a aeração do solo em até 40%, facilitando a penetração das primeiras raízes.',
        interactionQuestion:
          'Quem ajuda a deixar a terra fofinha e cheia de ar para a semente?',
        interactionOptions: [
          'As minhocas trabalhadoras',
          'Pedras pesadas de plástico',
          'O vento gelado',
        ],
        correctOptionIndex: 0,
        visualTheme: 'soil',
      },
      {
        pageNumber: 2,
        title: 'O Despertar pela Chuva',
        storyText:
          'Plim, plim! Gotinhas frescas de água desceram pela terra e abraçaram Soli. Sua casquinha ficou macia e uma pontinha branca chamada radícula começou a descer.',
        scientificFact:
          'A embebição (absorção de água) ativa enzimas naturais que transformam reservas nutritivas em energia para o broto.',
        interactionQuestion: 'O que fez a sementinha Soli acordar do seu sono?',
        interactionOptions: [
          'A água fresca da chuva',
          'O escuro da noite',
          'O barulho do trator',
        ],
        correctOptionIndex: 0,
        visualTheme: 'sprout',
      },
      {
        pageNumber: 3,
        title: 'A Dança com o Sol',
        storyText:
          'Com duas folhinhas verdes abertas para o céu, Soli sentiu o calor dourado do Sol. Durante o dia, ela girava devagarinho acompanhando a luz para preparar seu próprio alimento.',
        scientificFact:
          'Girassóis jovens realizam heliotropismo, acompanhando o movimento solar de leste a oeste para otimizar a fotossíntese.',
        interactionQuestion: 'Para onde as folhas verdes de Soli adoram olhar?',
        interactionOptions: [
          'Para a luz do Sol',
          'Para debaixo do tapete',
          'Para dentro da gaveta',
        ],
        correctOptionIndex: 0,
        visualTheme: 'sun',
      },
      {
        pageNumber: 4,
        title: 'Muitas Sementes para Partilhar',
        storyText:
          'Soli cresceu forte, abriu uma coroa amarela radiante e alimentou as abelhas do jardim. No centro da flor, dezenas de novas sementes ficaram prontas para a colheita!',
        scientificFact:
          'Cada capítulo de girassol reúne centenas de diminutas flores tubulares que, após polinizadas, formam novas sementes nutritivas.',
        interactionQuestion:
          'Quem visita a flor amarela e ajuda a formar novas sementes?',
        interactionOptions: [
          'As abelhas polinizadoras',
          'Os peixes do rio',
          'As nuvens de chuva',
        ],
        correctOptionIndex: 0,
        visualTheme: 'harvest',
      },
    ],
  },
  {
    id: 'jogo-compostagem-viva',
    slug: 'laboratorio-da-minhoca-feliz',
    title: 'Laboratório da Minhoca Feliz',
    subtitle: 'Jogo educativo de separação orgânica e ciclo de nutrientes no solo',
    description:
      'Ajude a Dra. Vivi a alimentar a composteira pedagógica! Separe cascas de frutas, folhas secas e resíduos para produzir adubo rico em húmus na Vivilândia.',
    accessType: 'FREE',
    accessTier: 'gratuito',
    format: 'INTERACTIVE_GAME',
    category: 'jogo_educativo',
    targetAudience: 'CHILD',
    price: 0,
    priceBRL: 0,
    ageRange: '3 a 7 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Plantar',
    scientificTopic: 'Ciclagem de Nutrientes e Vermicompostagem',
    author: 'Equipe Vivilândia & Dra. Vivi Pretz',
    publishedAt: 'Março 2026',
    durationOrSpecs: '2 missões interativas · Feedback sonoro e visual',
    durationOrPages: '2 missões práticas',
    bnccCodes: ['EI03ET03', 'EI03CG04'],
    learningObjectives: [
      'Diferenciar resíduos orgânicos compostáveis de rejeitos plásticos',
      'Reconhecer raízes tuberosas que se desenvolvem abaixo do solo',
    ],
    visualPalette: 'emerald',
    featured: true,
    gameChallenges: [
      {
        id: 'missao-composteira-1',
        prompt:
          'Selecione apenas os alimentos que as minhocas transformam em adubo (húmus) na composteira!',
        hint: 'Cascas de frutas e folhas secas vêm da natureza e viram terra fértil.',
        targetCategory: 'compostavel',
        items: [
          {
            id: 'casca-banana',
            label: 'Casca de Banana',
            category: 'compostavel',
            explanation:
              'Rica em potássio! Decompõe rápido e nutre as flores da horta.',
          },
          {
            id: 'folhas-secas',
            label: 'Folhas Secas de Outono',
            category: 'compostavel',
            explanation:
              'Equilibram a umidade da composteira com carbono natural.',
          },
          {
            id: 'garrafa-plastica',
            label: 'Garrafinha Plástica',
            category: 'nao_compostavel',
            explanation:
              'Plástico não vira adubo! Ele deve ir para a reciclagem seca.',
          },
          {
            id: 'borra-cafe',
            label: 'Borra de Café e Casca de Maçã',
            category: 'compostavel',
            explanation:
              'Excelente fonte de nitrogênio para os microrganismos do solo!',
          },
        ],
      },
      {
        id: 'missao-partes-planta-2',
        prompt:
          'Colheita Científica: Escolha os vegetais que crescem DEBAIXO da terra (Raízes)!',
        hint: 'Eles ficam escondidos no solo até o dia de puxar pelo cabinho verde.',
        targetCategory: 'raiz',
        items: [
          {
            id: 'cenoura-organica',
            label: 'Cenoura Crocante',
            category: 'raiz',
            explanation:
              'Isso mesmo! A cenoura é uma raiz tuberosa cheia de betacaroteno.',
          },
          {
            id: 'beterraba-doce',
            label: 'Beterraba Roxa',
            category: 'raiz',
            explanation:
              'Perfeito! A beterraba cresce debaixo do solo e deixa a salada colorida.',
          },
          {
            id: 'alface-crespa',
            label: 'Alface Crespa',
            category: 'folha',
            explanation:
              'A alface cresce acima da terra! Nós comemos suas folhas verdes.',
          },
          {
            id: 'rabanete-vermelho',
            label: 'Rabanete Vermelho',
            category: 'raiz',
            explanation:
              'Muito bem! O rabanete é uma raiz rápida que colhemos em 30 dias.',
          },
        ],
      },
    ],
  },
  {
    id: 'livro-festa-colheita-sopa',
    slug: 'a-panela-colorida-da-horta',
    title: 'A Panela Colorida da Horta',
    subtitle: 'Livro interativo sobre raízes, folhas e transformação culinária',
    description:
      'Da terra direto para a bancada da cozinha! As crianças descobrem de qual parte da planta vêm a cenoura, o espinafre e o tomate-cereja e como preparar receitas em família.',
    accessType: 'PAID',
    accessTier: 'premium',
    format: 'INTERACTIVE_BOOK',
    category: 'livro_interativo',
    targetAudience: 'CHILD',
    price: 29.9,
    priceBRL: 29.9,
    ageRange: '4 a 7 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Cozinhar',
    scientificTopic: 'Morfologia Vegetal e Biodisponibilidade Nutricional',
    author: 'Prof.ª Dra. Vivi Pretz',
    publishedAt: 'Fevereiro 2026',
    durationOrSpecs: '3 páginas interativas · Áudio e Receita inclusos',
    durationOrPages: '3 páginas interativas · Áudio incluso',
    bnccCodes: ['EI03CG04', 'EI03ET03'],
    learningObjectives: [
      'Identificar raízes, folhas e frutos nas refeições cotidianas',
      'Compreender a importância da higienização dos vegetais frescos',
    ],
    visualPalette: 'terracotta',
    featured: true,
    bookPages: [
      {
        pageNumber: 1,
        title: 'O Tesouro Escondido Debaixo da Terra',
        storyText:
          'Quando puxamos o topete verde com cuidado, surpresa! Uma cenoura laranja e crocante sai da terra. Ela é uma raiz que guarda energia e vitaminas.',
        scientificFact:
          'Raízes tuberosas como a cenoura acumulam betacaroteno, precursor essencial da Vitamina A.',
        interactionQuestion: 'Qual parte da planta é a cenoura que colhemos?',
        interactionOptions: [
          'Uma raiz nutritiva',
          'Uma flor alta',
          'Uma folha voadora',
        ],
        correctOptionIndex: 0,
        visualTheme: 'harvest',
      },
      {
        pageNumber: 2,
        title: 'Lavando com Água Corrente',
        storyText:
          'Antes de cozinhar, levamos os tomates-cereja, as folhas de manjericão e a cenoura para o banho! A escovinha tira cada grãozinho de terra.',
        scientificFact:
          'A higienização mecânica em água potável remove partículas minerais do solo preservando os compostos aromáticos da casca.',
        interactionQuestion:
          'O que fazemos com os vegetais logo depois de colher na horta?',
        interactionOptions: [
          'Lavamos bem com água limpa',
          'Guardamos sujos de barro no bolso',
          'Pintamos com tinta guache',
        ],
        correctOptionIndex: 0,
        visualTheme: 'kitchen',
      },
      {
        pageNumber: 3,
        title: 'O Perfume do Molho Caseiro',
        storyText:
          'Com o calor suave da panela e uma pitada de azeite, o tomate libera seu licopeno vermelho e o manjericão perfuma toda a casa. Hora de provar em família!',
        scientificFact:
          'O aquecimento brando do tomate em meio lipídico (azeite) triplica a biodisponibilidade do antioxidante licopeno.',
        interactionQuestion:
          'Qual erva verdinha deixa o molho de tomate super cheiroso?',
        interactionOptions: [
          'O manjericão fresco',
          'A casca de árvore seca',
          'O capim do campo',
        ],
        correctOptionIndex: 0,
        visualTheme: 'kitchen',
      },
    ],
  },
  {
    id: 'jogo-chef-arco-iris',
    slug: 'chef-da-colheita-colorida',
    title: 'Chef da Colheita Colorida',
    subtitle: 'Desafio culinário sobre sazonalidade e pratos biodiversos',
    description:
      'Colha os ingredientes frescos da estação e monte receitas equilibradas na cozinha experimental da Vivilândia, aprendendo o papel de cada cor na saúde.',
    accessType: 'PAID',
    accessTier: 'premium',
    format: 'INTERACTIVE_GAME',
    category: 'jogo_educativo',
    targetAudience: 'CHILD',
    price: 29.9,
    priceBRL: 29.9,
    ageRange: '4 a 8 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Cozinhar',
    scientificTopic: 'Fitoquímicos Naturais e Cores dos Alimentos',
    author: 'Equipe Vivilândia & Dra. Vivi Pretz',
    publishedAt: 'Janeiro 2026',
    durationOrSpecs: 'Desafio interativo em 2 etapas · Gamificado',
    durationOrPages: 'Desafio interativo em 2 etapas',
    bnccCodes: ['EI03CG04'],
    learningObjectives: [
      'Associar cores dos vegetais aos seus benefícios para o corpo',
      'Distinguir frutos botânicos de folhas comestíveis',
    ],
    visualPalette: 'sky',
    featured: false,
    gameChallenges: [
      {
        id: 'missao-frutos-horta',
        prompt:
          'Para nossa Salada de Verão, escolha os alimentos que são FRUTOS da horta (guardam sementinhas dentro)!',
        hint: 'Eles nascem depois que a florzinha é visitada pelas abelhas.',
        targetCategory: 'fruto',
        items: [
          {
            id: 'tomate-cereja',
            label: 'Tomate-Cereja Doce',
            category: 'fruto',
            explanation:
              'Sim! Botanicamente o tomate é um fruto cheio de pequenas sementes.',
          },
          {
            id: 'abobrinha-verde',
            label: 'Abobrinha Menina',
            category: 'fruto',
            explanation:
              'Correto! A abobrinha nasce da flor amarela e guarda sementes no miolo.',
          },
          {
            id: 'espinafre-folha',
            label: 'Folhas de Espinafre',
            category: 'folha',
            explanation:
              'O espinafre é uma folha! Não tem sementes dentro dele.',
          },
        ],
      },
    ],
  },
  {
    id: 'kit-fisico-primeira-horta',
    slug: 'kit-minha-primeira-horta-cientifica',
    title: 'Kit Físico: Minha Primeira Horta Científica',
    subtitle:
      'Caixa pedagógica com vasos biodegradáveis, sementes orgânicas, pá e lupa',
    description:
      'Receba em casa ou na escola 4 vasos de fibra de coco, pacotes de sementes orgânicas (girassol, tomate-cereja e manjericão), pá infantil em madeira reflorestada, lupa entomológica e diário de campo impermeável.',
    accessType: 'PAID',
    accessTier: 'premium',
    format: 'PHYSICAL',
    category: 'material_fisico',
    targetAudience: 'PARENTS',
    price: 149.9,
    priceBRL: 149.9,
    ageRange: '3 a 8 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Plantar',
    scientificTopic: 'Pedologia Prática e Cultivo Doméstico',
    author: 'Plantar, Colher e Cozinhar',
    publishedAt: 'Edição 2026',
    durationOrSpecs: 'Caixa Física · 12 itens + Guia Impresso (Frete Brasil)',
    durationOrPages: 'Kit físico · 12 itens + Guia Impresso',
    stockQuantity: 48,
    learningObjectives: [
      'Montar uma camada de drenagem e substrato fértil em família',
      'Acompanhar e registrar o diário de germinação real durante 30 dias',
    ],
    visualPalette: 'soil',
    featured: true,
  },
  {
    id: 'tabuleiro-fisico-guardioes-horta',
    slug: 'jogo-de-tabuleiro-guardioes-da-horta',
    title: 'Jogo de Tabuleiro Físico: Guardiões da Colheita',
    subtitle:
      'Tabuleiro cooperativo em madeira e papel semente sobre estações do ano',
    description:
      'Jogo de mesa cooperativo onde pais, crianças ou turmas escolares trabalham juntos para plantar, regar e colher todas as hortaliças antes da chegada da geada de inverno.',
    accessType: 'PAID',
    accessTier: 'premium',
    format: 'PHYSICAL',
    category: 'material_fisico',
    targetAudience: 'PARENTS',
    price: 119.0,
    priceBRL: 119.0,
    ageRange: '4 a 10 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Colher',
    scientificTopic: 'Sazonalidade Agrícola e Cooperação Ecológica',
    author: 'Prof.ª Dra. Vivi Pretz',
    publishedAt: 'Março 2026',
    durationOrSpecs: 'Tabuleiro Físico · 42 cartas ilustradas + Peças de madeira',
    durationOrPages: 'Tabuleiro Físico · 2 a 6 jogadores',
    stockQuantity: 35,
    learningObjectives: [
      'Compreender a época certa de plantio de cada cultura agrícola',
      'Praticar tomada de decisão cooperativa sem competição excludente',
    ],
    visualPalette: 'amber',
    featured: false,
  },
  {
    id: 'material-digital-receitas-estacao',
    slug: 'caderno-digital-30-receitas-da-horta',
    title: 'E-book Digital: 30 Receitas da Horta para Pequenos Chefs',
    subtitle:
      'Caderno ilustrado com preparos seguros sem fogo e fichas para imprimir',
    description:
      'Guia digital gratuito para famílias e educadores com receitas sazonais elaboradas pela Dra. Vivi Pretz para envolver crianças no preparo de pastas coloridas, saladas lúdicas e pães de ervas.',
    accessType: 'FREE',
    accessTier: 'gratuito',
    format: 'DIGITAL',
    category: 'material_digital',
    targetAudience: 'PARENTS',
    price: 0,
    priceBRL: 0,
    ageRange: '2 a 8 anos',
    publicationStatus: 'PUBLISHED',
    pillar: 'Cozinhar',
    scientificTopic: 'Educação Alimentar Sensorial e Autonomia Infantil',
    author: 'Prof.ª Dra. Vivi Pretz',
    publishedAt: 'Fevereiro 2026',
    durationOrSpecs: 'PDF Interativo para Download e Impressão · 64 páginas',
    durationOrPages: 'PDF Interativo · 64 páginas',
    learningObjectives: [
      'Reduzir a seletividade alimentar por meio do preparo compartilhado',
      'Explorar aromas de ervas frescas (manjericão, alecrim, hortelã)',
    ],
    visualPalette: 'terracotta',
    featured: true,
  },
  {
    id: 'trilha-escola-solo-vivo-bncc',
    slug: 'trilha-anual-do-bercario-a-horta-escolar-bncc',
    title: 'Trilha Escolar Digital: Do Berçário à Horta (Currículo BNCC)',
    subtitle:
      'Sequência didática completa para escolas com planos de aula e rubricas',
    description:
      'Programa pedagógico anual para instituições de Educação Infantil. Inclui 48 planos de aula passo a passo da Dra. Vivi Pretz, fichas de observação científica para imprimir e protocolo de horta escolar.',
    accessType: 'PAID',
    accessTier: 'premium',
    format: 'DIGITAL',
    category: 'trilha_escola',
    targetAudience: 'SCHOOL',
    price: 490.0,
    priceBRL: 490.0,
    ageRange: 'Educação Infantil (2 a 6 anos)',
    publicationStatus: 'PUBLISHED',
    pillar: 'Colher',
    scientificTopic: 'Agroecologia Escolar e Campos de Experiência BNCC',
    author: 'Prof.ª Dra. Vivi Pretz',
    publishedAt: 'Ano Letivo 2026',
    durationOrSpecs: 'Licença Escolar Digital · 16 Módulos + 48 Aulas Práticas',
    durationOrPages: '16 Módulos · 48 Aulas Práticas',
    bnccCodes: ['EI02ET03', 'EI03ET03', 'EI03CG04', 'EI03TS02'],
    learningObjectives: [
      'Integrar a horta pedagógica ao Projeto Político-Pedagógico da escola',
      'Avaliar o desenvolvimento infantil com rubricas alinhadas à BNCC',
    ],
    visualPalette: 'emerald',
    featured: true,
  },
];

export const MOCK_PARENT_USER: ParentUser = {
  id: 'parent-mariana-01',
  role: 'PARENT',
  name: 'Mariana & Lucas Oliveira',
  email: 'mariana.oliveira@familia.com.br',
  phone: '(51) 99812-4400',
  subscriptionStatus: 'FREE_TIER',
  subscriptionPlanName: 'Plano Explorador (Gratuito)',
  purchasedItemIds: ['material-digital-receitas-estacao'],
  activeChildId: 'child-1',
  createdAt: '2026-01-15',
  children: [
    {
      id: 'child-1',
      parentId: 'parent-mariana-01',
      name: 'Clara',
      age: 5,
      avatarTheme: 'girassol',
      goldenSeeds: 140,
      completedItemIds: ['livro-sementinha-girassol'],
      unlockedItemIds: [
        'livro-sementinha-girassol',
        'jogo-compostagem-viva',
        'material-digital-receitas-estacao',
      ],
      dailyLimitMinutes: 45,
      minutesUsedToday: 20,
      audioNarrationEnabled: true,
      badges: ['Guardiã das Minhocas', 'Primeira Semente Dourada'],
      pillarsProgress: {
        Plantar: 78,
        Colher: 62,
        Cozinhar: 45,
      },
    },
    {
      id: 'child-2',
      parentId: 'parent-mariana-01',
      name: 'Theo',
      age: 3,
      avatarTheme: 'abelhinha',
      goldenSeeds: 85,
      completedItemIds: [],
      unlockedItemIds: ['livro-sementinha-girassol', 'jogo-compostagem-viva'],
      dailyLimitMinutes: 30,
      minutesUsedToday: 12,
      audioNarrationEnabled: true,
      badges: ['Amigo das Abelhas'],
      pillarsProgress: {
        Plantar: 50,
        Colher: 40,
        Cozinhar: 30,
      },
    },
  ],
};

export const INITIAL_FAMILY_SUBSCRIPTION: UserSubscription = {
  planId: 'plan-family-free',
  billingCycle: 'FREE',
  status: 'ACTIVE',
  renewsAt: 'Acesso Gratuito Vitalício',
};

export const INITIAL_SCHOOL_SUBSCRIPTION: UserSubscription = {
  planId: 'plan-school-complete',
  billingCycle: 'ANNUAL',
  status: 'ACTIVE',
  renewsAt: '15/02/2027',
};

export const INITIAL_FAMILY_ACCOUNT: FamilyAccount = {
  parentName: MOCK_PARENT_USER.name,
  email: MOCK_PARENT_USER.email,
  subscriptionTier: 'gratuito',
  subscription: INITIAL_FAMILY_SUBSCRIPTION,
  purchasedItemIds: MOCK_PARENT_USER.purchasedItemIds,
  activeChildId: MOCK_PARENT_USER.activeChildId,
  children: MOCK_PARENT_USER.children,
};

export const INITIAL_CLASSROOMS: SchoolClassroom[] = [
  {
    id: 'turma-jardim-1',
    name: 'Pré-Escola I — Guardiões da Terra',
    ageGroup: 'Pré-Escola (4 a 6 anos)',
    teacherName: 'Prof.ª Camila Mendes',
    studentsCount: 18,
    activeTrailId: 'trilha-escola-solo-vivo-bncc',
    completedActivities: 11,
    totalActivities: 16,
    gardenStatus:
      'Canteiro de Outono em Colheita (Alface, Cenoura e Calêndula)',
    appliedLessonPlanIds: [
      'aula-01-minhocas-engenheiras',
      'aula-02-semeadura-girassol-sol',
    ],
    rubrics: [
      {
        id: 'rub-1',
        competency:
          'Compartilha cuidados com plantas e reconhece necessidades hídricas do solo',
        bnccCode: 'EI02ET03',
        level: 4,
        notes:
          'A turma realiza a medição diária de umidade com o dedo antes da rega coletiva.',
      },
      {
        id: 'rub-2',
        competency:
          'Identifica transformações dos alimentos crus e cozidos na culinária pedagógica',
        bnccCode: 'EI03ET03',
        level: 3,
        notes:
          'Excelente engajamento na oficina de molho de tomate-cereja e ervas aromáticas.',
      },
      {
        id: 'rub-3',
        competency:
          'Adota hábitos de autocuidado e higiene alimentar ao manipular colheitas',
        bnccCode: 'EI03CG04',
        level: 4,
        notes:
          'Protocolo de lavagem de mãos e higienização de folhas consolidado.',
      },
    ],
  },
  {
    id: 'turma-maternal-2',
    name: 'Maternal II — Sementinhas do Sol',
    ageGroup: 'Maternal (3 a 4 anos)',
    teacherName: 'Prof. Rafael Costa',
    studentsCount: 14,
    activeTrailId: 'trilha-escola-solo-vivo-bncc',
    completedActivities: 7,
    totalActivities: 16,
    gardenStatus: 'Berçário de Mudas e Composteira Sensorial Ativa',
    appliedLessonPlanIds: ['aula-01-minhocas-engenheiras'],
    rubrics: [
      {
        id: 'rub-4',
        competency:
          'Explora texturas de solo, argila, folhas e sementes com curiosidade científica',
        bnccCode: 'EI02ET01',
        level: 3,
        notes:
          'Crianças superaram receio inicial de tocar no composto orgânico úmido.',
      },
      {
        id: 'rub-5',
        competency:
          'Experimenta novos vegetais colhidos pela própria turma na roda alimentar',
        bnccCode: 'EI03CG04',
        level: 3,
        notes: 'Aceitação de 92% na degustação de cenoura baby e tomatinhos.',
      },
    ],
  },
];

export const MOCK_SCHOOL_TENANT: SchoolTenant = {
  id: 'school-jardim-figueiras',
  role: 'SCHOOL_ADMIN',
  institutionName: 'Escola de Educação Infantil Jardim das Figueiras',
  cnpj: '14.892.301/0001-45',
  cityState: 'Porto Alegre, RS',
  coordinatorName: 'Helena Vasconcelos',
  coordinatorEmail: 'coord.helena@jardimdasfigueiras.edu.br',
  licensePlan: 'PARTNER_FULL_ECOSYSTEM',
  licensedStudentQuota: 120,
  activeStudentsCount: 32,
  licensedItemIds: [
    'trilha-escola-solo-vivo-bncc',
    'livro-sementinha-girassol',
    'livro-festa-colheita-sopa',
    'jogo-compostagem-viva',
    'jogo-chef-arco-iris',
    'material-digital-receitas-estacao',
  ],
  classrooms: INITIAL_CLASSROOMS,
  joinedAt: '2026-02-01',
};

export const INITIAL_CROPS: VirtualCrop[] = [
  {
    id: 'crop-tomate',
    name: 'Tomate-Cereja Sol',
    scientificName: 'Solanum lycopersicum var. cerasiforme',
    stage: 1,
    moisture: 65,
    sunlightHours: 7,
    compostGrams: 50,
    optimalMoisture: [55, 80],
    optimalSunlight: [6, 9],
    nutritionHighlight: 'Rico em Licopeno e Vitamina C para imunidade.',
    recipeName: 'Bruschetta Colorida da Horta',
    harvestedCount: 2,
  },
  {
    id: 'crop-girassol',
    name: 'Girassol Gigante',
    scientificName: 'Helianthus annuus',
    stage: 2,
    moisture: 60,
    sunlightHours: 8,
    compostGrams: 60,
    optimalMoisture: [50, 75],
    optimalSunlight: [7, 10],
    nutritionHighlight: 'Sementes ricas em Vitamina E e gorduras boas.',
    recipeName: 'Granola Crocante de Sementes Douradas',
    harvestedCount: 1,
  },
  {
    id: 'crop-cenoura',
    name: 'Cenoura Nantes Doce',
    scientificName: 'Daucus carota subsp. sativus',
    stage: 0,
    moisture: 40,
    sunlightHours: 5,
    compostGrams: 30,
    optimalMoisture: [55, 75],
    optimalSunlight: [6, 8],
    nutritionHighlight: 'Fonte de Betacaroteno para olhos saudáveis.',
    recipeName: 'Palitinhos Crocantes com Pasta de Grão-de-Bico',
    harvestedCount: 0,
  },
];

export const INITIAL_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-family-free',
    name: 'Acesso Gratuito (Explorador)',
    description:
      'Para os pais e crianças conhecerem o universo lúdico da Vivilândia sem compromisso.',
    targetModule: 'FAMILY',
    monthlyPrice: 0,
    annualPrice: 0,
    annualMonthlyEquivalent: 0,
    discountLabel: '100% Gratuito',
    features: [
      'Acesso a todos os livros interativos e jogos marcados como GRATUITOS pela gestora',
      '1 perfil infantil no ambiente seguro da Vivilândia',
      'Narração em voz amigável (pt-BR) e escolhas ramificadas nos livros gratuitos',
      'Álbum inicial de figurinhas e Sementinhas Douradas salvo no dispositivo',
    ],
    maxProfilesOrStudents: 1,
    highlighted: false,
    isActive: true,
  },
  {
    id: 'plan-family-complete',
    name: 'Vivilândia Completo (Família Semeadora)',
    description:
      'Acesso ilimitado a 100% dos livros interativos, mini-jogos educativos, materiais digitais e receitas da Prof.ª Dra. Vivi Pretz.',
    targetModule: 'FAMILY',
    monthlyPrice: 34.9,
    annualPrice: 334.8,
    annualMonthlyEquivalent: 27.9,
    discountLabel: 'Economize 20% • 2 meses grátis no Anual',
    features: [
      'Desbloqueio imediato de 100% dos livros interativos, jogos e materiais digitais (PAID)',
      'Até 4 perfis infantis independentes com progresso e álbum de figurinhas próprios',
      'Dashboard dos Pais com relatório pedagógico nos 3 pilares: Plantar, Colher e Cozinhar',
      '15% de desconto exclusivo na compra de Kits Físicos de Plantio e livros impressos',
      'Bônus Anual: E-book exclusivo de Receitas Sazonais em Família da Dra. Vivi Pretz',
    ],
    maxProfilesOrStudents: 4,
    highlighted: true,
    isActive: true,
  },
  {
    id: 'plan-school-starter',
    name: 'Escola Parceira Inicial (Degustação)',
    description:
      'Para coordenadores e educadores experimentarem os planos de aula BNCC gratuitos em uma turma piloto.',
    targetModule: 'SCHOOL',
    monthlyPrice: 0,
    annualPrice: 0,
    annualMonthlyEquivalent: 0,
    discountLabel: 'Acesso Institucional Piloto',
    features: [
      'Acesso aos Planos de Aula BNCC classificados como GRATUITOS pela gestora',
      'Cadastro de 1 turma piloto (até 25 alunos) para avaliação diagnóstica',
      'Acesso aos livros e jogos gratuitos na lousa interativa da sala de aula',
      'Rubricas básicas de acompanhamento nos Campos de Experiência da BNCC',
    ],
    maxProfilesOrStudents: 25,
    highlighted: false,
    isActive: true,
  },
  {
    id: 'plan-school-complete',
    name: 'Ecossistema Escolar Vivilândia (B2B Completo)',
    description:
      'Licenciamento institucional completo com trilhas pedagógicas BNCC, biblioteca da Dra. Vivi Pretz e múltiplas turmas.',
    targetModule: 'SCHOOL',
    monthlyPrice: 290.0,
    annualPrice: 2784.0,
    annualMonthlyEquivalent: 232.0,
    discountLabel: 'Economize 20% • 2 meses grátis no Licenciamento Anual',
    features: [
      'Desbloqueio de 100% da Biblioteca de Planos de Aula BNCC e Trilhas Anuais (PAID)',
      'Licenciamento para até 150 alunos e turmas ilimitadas (Berçário, Maternal e Pré-Escola)',
      'Acesso completo aos livros interativos e mini-jogos para projeção em sala e envio às famílias',
      'Painel de Rubricas Pedagógicas BNCC exportável para coordenação e reuniões de pais',
      'Bônus Anual: Mentoria pedagógica semestral online com a Prof.ª Dra. Vivi Pretz',
    ],
    maxProfilesOrStudents: 150,
    highlighted: true,
    isActive: true,
  },
];

export const INITIAL_MUSIC_TRACKS: VivilandiaMusicTrack[] = [
  {
    id: 'track-hora-de-plantar',
    title: 'Ciranda da Sementinha Dourada',
    subtitle: 'Canção de roda para preparar o berço da terra e regar a semente',
    artist: 'Prof.ª Dra. Vivi Pretz & Turma da Horta',
    category: 'CANCAO_EDUCATIVA',
    pillar: 'Plantar',
    durationLabel: '02:15',
    bpm: 108,
    accessTier: 'FREE',
    melodyNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63],
    educationalObjective:
      'Estimular o vínculo afetivo com o solo vivo e ensinar as etapas da germinação através da musicalização infantil.',
    bnccCode: 'EI02TS01',
    lyrics: [
      {
        id: 'lyr-1',
        icon: 'seed',
        text: 'Abre um buraquinho na terra fofinha, lá vem morar a nossa sementinha!',
        actionHint: 'Faça conchinha com as mãos como se guardasse uma semente',
      },
      {
        id: 'lyr-2',
        icon: 'water',
        text: 'Cai, chuvinha boa, molha devagar, que a raiz pequenina já quer despertar!',
        actionHint: 'Mexa os dedinhos imitando gotinhas de chuva caindo',
      },
      {
        id: 'lyr-3',
        icon: 'sun',
        text: 'Brilha, Sol dourado, aquece o jardim, duas folhinhas verdes dão tchau para mim!',
        actionHint: 'Estique os braços para o alto como um brotinho crescendo',
      },
      {
        id: 'lyr-4',
        icon: 'heart',
        text: 'Quem planta com amor e cuida do chão, colhe alegria dentro do coração!',
        actionHint: 'Abrace o próprio corpo com um sorriso bem grande',
      },
    ],
  },
  {
    id: 'track-chuva-na-horta-soundscape',
    title: 'Chuva Mansa na Horta Viva (Paisagem Sonora)',
    subtitle: 'Som relaxante de gotinhas nas folhas e terra molhada para foco e calma',
    artist: 'Sons da Natureza Vivilândia',
    category: 'PAISAGEM_SONORA',
    pillar: 'Plantar',
    durationLabel: '03:30',
    bpm: 72,
    accessTier: 'FREE',
    melodyNotes: [329.63, 392.0, 493.88, 392.0],
    soundscapePreset: 'rain_garden',
    educationalObjective:
      'Promover autorregulação sensorial, escuta atenta dos fenômenos naturais e transição calma em sala de aula ou em casa.',
    bnccCode: 'EI03ET03',
    lyrics: [
      {
        id: 'rain-1',
        icon: 'rain',
        text: 'Escute o plic-ploc suave das gotinhas de chuva conversando com as folhas...',
        actionHint: 'Feche os olhos por alguns segundos e respire fundo pelo nariz',
      },
      {
        id: 'rain-2',
        icon: 'water',
        text: 'Sinta o cheirinho imaginário de terra molhada agradecendo pela água fresca...',
        actionHint: 'Inspire devagar sentindo a calma do jardim',
      },
      {
        id: 'rain-3',
        icon: 'sprout',
        text: 'Embaixo da terra, todas as sementinhas bebem água e descansam em paz.',
        actionHint: 'Solte os ombros e relaxe as mãozinhas',
      },
    ],
  },
  {
    id: 'track-lavar-as-maos-cozinhar',
    title: 'Espuminha Cheirosa: Hora de Lavar as Mãos!',
    subtitle: 'Ritmo divertido de higiene antes de preparar receitas na cozinha',
    artist: 'Prof.ª Dra. Vivi Pretz',
    category: 'CANCAO_EDUCATIVA',
    pillar: 'Cozinhar',
    durationLabel: '01:50',
    bpm: 116,
    accessTier: 'MONTHLY',
    melodyNotes: [349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23, 293.66],
    educationalObjective:
      'Consolidar o hábito de lavar as mãos e higienizar hortaliças antes das oficinas culinárias.',
    bnccCode: 'EI03CG04',
    lyrics: [
      {
        id: 'hands-1',
        icon: 'hands',
        text: 'Água na torneira, sabão na mãozinha, esfrega a palma toda fazendo espuminha!',
        actionHint: 'Esfregue uma palma da mão na outra em círculos',
      },
      {
        id: 'hands-2',
        icon: 'water',
        text: 'Lava entre os dedinhos, lava o polegar, que o Pequeno Chef já vai cozinhar!',
        actionHint: 'Entrelace os dedos limpando cada cantinho',
      },
      {
        id: 'hands-3',
        icon: 'chef',
        text: 'Mãozinhas bem limpas, verdura lavada, lá vem a receita mais vitaminada!',
        actionHint: 'Mostre as duas mãos limpinhas para a frente!',
      },
    ],
  },
  {
    id: 'track-danca-minhocas-abelhas',
    title: 'O Baile da Minhoca Nina e da Abelha Zizi',
    subtitle: 'Canção sobre os insetos amigos que cuidam da terra e das flores',
    artist: 'Banda Ecológica Vivilândia',
    category: 'CANCAO_EDUCATIVA',
    pillar: 'Colher',
    durationLabel: '02:30',
    bpm: 120,
    accessTier: 'MONTHLY',
    melodyNotes: [293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 293.66, 329.63],
    educationalObjective:
      'Despertar empatia pelos invertebrados polinizadores e decompositores essenciais para a horta.',
    bnccCode: 'EI03ET03',
    lyrics: [
      {
        id: 'bug-1',
        icon: 'worm',
        text: 'Lá embaixo da terra a Minhoca Nina cava um túnel fofo que nunca termina!',
        actionHint: 'Faça um movimento ondulado com o braço como uma minhoquinha',
      },
      {
        id: 'bug-2',
        icon: 'bee',
        text: 'Lá em cima na flor a Abelha Zizi faz zzzzz levando o pólen daqui para ali!',
        actionHint: 'Bata as mãozinhas rapidinho imitando as asinhas da abelha',
      },
      {
        id: 'bug-3',
        icon: 'sprout',
        text: 'Minhoca no solo e abelha no ar, ajudam os frutos doces a brotar!',
        actionHint: 'Dê um pulinho alegre celebrando a colheita!',
      },
    ],
  },
  {
    id: 'track-passarinhos-vento-pomar',
    title: 'Passarinhos da Manhã & Vento nas Folhas',
    subtitle: 'Paisagem sonora do pomar ao amanhecer para leitura e pintura',
    artist: 'Sons da Natureza Vivilândia',
    category: 'PAISAGEM_SONORA',
    pillar: 'Colher',
    durationLabel: '04:00',
    bpm: 80,
    accessTier: 'MONTHLY',
    melodyNotes: [523.25, 659.25, 587.33, 783.99],
    soundscapePreset: 'morning_birds',
    educationalObjective:
      'Ampliar a percepção auditiva dos sons da biodiversidade brasileira e criar ambiente acolhedor em sala.',
    bnccCode: 'EI02TS03',
    lyrics: [
      {
        id: 'bird-1',
        icon: 'bird',
        text: 'Ouça o bem-te-vi e o sabiá cantando bom dia nos galhos da jabuticabeira...',
        actionHint: 'Olhe para os lados como se procurasse um passarinho na árvore',
      },
      {
        id: 'bird-2',
        icon: 'wind',
        text: 'O vento fresquinho balança as folhas verdes: xiiiiii... xiiiiii...',
        actionHint: 'Balance os braços suavemente de um lado para o outro como galhos ao vento',
      },
    ],
  },
  {
    id: 'track-banquete-arco-iris-anual',
    title: 'Festa do Prato Arco-Íris da Dra. Vivi',
    subtitle: 'Canção especial para experimentar alimentos de todas as cores da horta',
    artist: 'Prof.ª Dra. Vivi Pretz (Exclusivo Plano Anual)',
    category: 'CANCAO_EDUCATIVA',
    pillar: 'Cozinhar',
    durationLabel: '02:45',
    bpm: 124,
    accessTier: 'ANNUAL',
    melodyNotes: [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 261.63],
    educationalObjective:
      'Vencer a seletividade alimentar associando cada cor natural dos vegetais a um superpoder saudável.',
    bnccCode: 'EI03CG04',
    lyrics: [
      {
        id: 'rainbow-1',
        icon: 'sprout',
        text: 'Verde da alface e do manjericão, deixa o meu corpo forte feito um campeão!',
        actionHint: 'Faça pose de super-herói da natureza!',
      },
      {
        id: 'rainbow-2',
        icon: 'sun',
        text: 'Laranja da cenoura crocante de roer, deixa os meus olhinhos prontos pra tudo ver!',
        actionHint: 'Faça binóculos com as mãos nos olhos',
      },
      {
        id: 'rainbow-3',
        icon: 'heart',
        text: 'Vermelho do tomate docinho no pomar, faz o meu coração bater feliz sem parar!',
        actionHint: 'Coloque as duas mãos no coração sentindo o tum-tum',
      },
      {
        id: 'rainbow-4',
        icon: 'chef',
        text: 'Fui eu que plantei, colhi e cozinhei! Vou experimentar tudo o que eu preparei!',
        actionHint: 'Mande um beijo de chef dizendo: Hummm, que delícia!',
      },
    ],
  },
];


