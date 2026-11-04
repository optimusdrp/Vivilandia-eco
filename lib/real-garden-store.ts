'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ChildRealGarden,
  DailyCheckInLog,
  RealPlantSpecies,
  RealWeatherCondition,
} from '@/types/real-garden';

const REAL_GARDEN_STORAGE_KEY = 'vivilandia_real_gardens_v1';
const REAL_GARDEN_SYNC_EVENT = 'vivilandia-real-garden-sync';

/**
 * Catálogo Phygital de Plantas Reais para Cultivo Caseiro (Criança + Família)
 * Curadoria científica e pedagógica: Prof.ª Dra. Vivi Pretz
 */
export const REAL_PLANT_SPECIES_CATALOG: RealPlantSpecies[] = [
  {
    id: 'feijao-magico-algodao',
    name: 'Feijão Mágico no Algodão',
    scientificName: 'Phaseolus vulgaris',
    subtitle: 'Experimento clássico para ver a raiz despertar em poucos dias!',
    accessType: 'FREE',
    difficulty: 'Muito Fácil (Algodão ou Copinho)',
    estimatedDaysToHarvest: 12,
    colorPalette: 'emerald',
    materialsAtHome: [
      '1 potinho transparente de vidro ou copinho reutilizável',
      '1 chumaço de algodão umedecido com água filtrada',
      '2 ou 3 grãos de feijão cru da despensa de casa',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'SEED_SLEEPING',
        dayMilestoneLabel: 'Dia 1 · Semente Dormindo',
        title: 'O Feijãozinho Adormecido no Algodão Macio',
        childObservationPrompt:
          'Olhe bem de pertinho: a casquinha do feijão ficou enrugadinha depois de beber água?',
        scientificExplanation:
          'Quando o feijão absorve água pelo algodão úmido (embebição), ele incha e acorda o embriãozinho que dormia lá dentro!',
        requiredCheckIns: 1,
      },
      {
        stageNumber: 2,
        id: 'FIRST_SPROUT',
        dayMilestoneLabel: 'Dia 3 · Primeiro Brotinho',
        title: 'A Raiz Branca Apontou para Baixo!',
        childObservationPrompt:
          'Você consegue ver uma pontinha branca saindo do feijão e se agarrando no algodão?',
        scientificExplanation:
          'Essa primeira pontinha chama-se radícula! Ela sempre cresce para baixo em busca de água e apoio.',
        requiredCheckIns: 2,
      },
      {
        stageNumber: 3,
        id: 'SOLAR_LEAVES',
        dayMilestoneLabel: 'Dia 7 · Folhinhas Solares',
        title: 'O Caule Subiu e Abriu Duas Folhas Verdes!',
        childObservationPrompt:
          'O seu feijãozinho já esticou o pescoço verde procurando a luz da janela?',
        scientificExplanation:
          'As primeiras folhas verdes abrem-se como painéis solares para fazer fotossíntese com a luz da janela!',
        requiredCheckIns: 3,
      },
      {
        stageNumber: 4,
        id: 'READY_TO_HARVEST_COOK',
        dayMilestoneLabel: 'Dia 12+ · Hora de Passar para a Terra e Cozinhar!',
        title: 'Planta Forte e Missão Culinária em Família!',
        childObservationPrompt:
          'Seu pé de feijão cresceu! Agora podemos transplantar para um vaso com terra e preparar uma receita deliciosa!',
        scientificExplanation:
          'As leguminosas como o feijão enriquecem o solo com nitrogênio e são ricas em ferro e proteínas vegetais.',
        requiredCheckIns: 4,
      },
    ],
    postHarvestCookingMission: {
      recipeTitle: 'Saladinha Morna de Feijão Colorido com Cheiro-Verde',
      childTask:
        'Lavar as folhinhas de salsa em água corrente e misturar os grãos cozidos na tigela com uma colher de pau.',
      parentSafetyTip:
        'Os pais cozinham os grãos na panela de pressão; a criança participa na montagem fria ou morna na bancada.',
      nutritionalFact:
        'O feijão combinado com vitamina C (como gotinhas de limão ou tomate) ajuda o corpo da criança a absorver todo o ferro!',
    },
  },
  {
    id: 'tomatinho-cereja-real',
    name: 'Tomatinho-Cereja de Janela',
    scientificName: 'Solanum lycopersicum var. cerasiforme',
    subtitle: 'Da semente vermelhinha até cachos doces no parapeito ensolarado',
    accessType: 'PAID',
    difficulty: 'Fácil (Vasinho na Janela)',
    estimatedDaysToHarvest: 30,
    colorPalette: 'rose',
    materialsAtHome: [
      '1 vasinho com furinhos embaixo (mínimo 15 cm)',
      'Terra vegetal fofinha misturada com húmus de minhoca',
      'Sementes de um tomatinho-cereja maduro da geladeira',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'SEED_SLEEPING',
        dayMilestoneLabel: 'Dia 1 · Semente Dormindo',
        title: 'Sementinhas de Tomate no Berço de Terra',
        childObservationPrompt:
          'A terra do vasinho está escura e úmida como um bolo de chocolate fofinho?',
        scientificExplanation:
          'As sementes de tomate adoram calorzinho (entre 20°C e 28°C) e terra levemente úmida para germinar.',
        requiredCheckIns: 1,
      },
      {
        stageNumber: 2,
        id: 'FIRST_SPROUT',
        dayMilestoneLabel: 'Dia 5 · Primeiro Brotinho',
        title: 'Dois Bracinhos Verdes Saindo da Terra!',
        childObservationPrompt:
          'Toque bem de leve na folhinha: você sente um cheirinho gostoso de pé de tomate?',
        scientificExplanation:
          'O caule jovem do tomateiro possui pequenos pelinhos aromáticos chamados tricomas que protegem a planta.',
        requiredCheckIns: 2,
      },
      {
        stageNumber: 3,
        id: 'SOLAR_LEAVES',
        dayMilestoneLabel: 'Dia 14 · Folhinhas Solares e Flores Amarelas',
        title: 'Folhas Recortadas e Primeiras Florzinhas!',
        childObservationPrompt:
          'O seu tomateiro está tomando pelo menos 4 horas de sol direto na janela?',
        scientificExplanation:
          'Cada florzinha amarela do tomateiro, depois de polinizada pelo vento ou abelhas, transforma-se em um tomatinho!',
        requiredCheckIns: 3,
      },
      {
        stageNumber: 4,
        id: 'READY_TO_HARVEST_COOK',
        dayMilestoneLabel: 'Dia 30+ · Hora de Colher e Cozinhar!',
        title: 'Tomatinhos Vermelhos Prontos para a Cesta!',
        childObservationPrompt:
          'Os tomatinhos mudaram de verde para vermelho brilhante? Hora de colher girando com cuidado!',
        scientificExplanation:
          'A cor vermelha intensa vem do licopeno, um antioxidante poderoso que protege o nosso coração.',
        requiredCheckIns: 4,
      },
    ],
    postHarvestCookingMission: {
      recipeTitle: 'Bruschetta Arco-Íris da Horta da Dra. Vivi',
      childTask:
        'Lavar os tomatinhos colhidos, decorar os pãezinhos com folhas de manjericão e regar com um fio de azeite.',
      parentSafetyTip:
        'Um adulto corta os tomatinhos-cereja ao meio com faca serrilhada antes de entregar para a criança montar.',
      nutritionalFact:
        'O azeite de oliva ajuda o organismo a absorver até 3 vezes mais licopeno do tomate!',
    },
  },
  {
    id: 'manjericao-perfumado',
    name: 'Manjericão Perfumado da Cozinha',
    scientificName: 'Ocimum basilicum',
    subtitle: 'A erva aromática mais cheirosa para despertar o olfato infantil',
    accessType: 'PAID',
    difficulty: 'Muito Fácil (Algodão ou Copinho)',
    estimatedDaysToHarvest: 18,
    colorPalette: 'teal',
    materialsAtHome: [
      '1 vasinho pequeno ou xícara com drenagem',
      'Terra adubada com composto orgânico',
      'Sementes ou um raminho fresco de manjericão',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'SEED_SLEEPING',
        dayMilestoneLabel: 'Dia 1 · Semente Dormindo',
        title: 'Sementinhas Pretinhas no Topo da Terra',
        childObservationPrompt:
          'Você borrifou água bem fininha para não enterrar demais as sementes?',
        scientificExplanation:
          'Sementes de manjericão são fotoblásticas positivas: elas precisam sentir um pouquinho de claridade para germinar!',
        requiredCheckIns: 1,
      },
      {
        stageNumber: 2,
        id: 'FIRST_SPROUT',
        dayMilestoneLabel: 'Dia 4 · Primeiro Brotinho',
        title: 'Tapete de Folhinhas Arredondadas!',
        childObservationPrompt:
          'Quantos brotinhos verdes nasceram juntos no seu vasinho hoje?',
        scientificExplanation:
          'Os cotilédones do manjericão têm formato de guarda-chuvinha arredondado antes das folhas definitivas nascerem.',
        requiredCheckIns: 2,
      },
      {
        stageNumber: 3,
        id: 'SOLAR_LEAVES',
        dayMilestoneLabel: 'Dia 10 · Folhinhas Solares Perfumadas',
        title: 'O Perfume Mágico da Horta!',
        childObservationPrompt:
          'Passe o dedinho com carinho na folha e cheire a ponta do dedo: que perfume você sentiu?',
        scientificExplanation:
          'As folhas guardam óleos essenciais naturais (como o linalol) que perfumam o ambiente e afastam insetos.',
        requiredCheckIns: 3,
      },
      {
        stageNumber: 4,
        id: 'READY_TO_HARVEST_COOK',
        dayMilestoneLabel: 'Dia 18+ · Hora de Colher e Cozinhar!',
        title: 'Colheita de Folhas Frescas para o Molho!',
        childObservationPrompt:
          'Vamos colher as folhinhas do topo com a ponta dos dedos para a planta brotar em dobro!',
        scientificExplanation:
          'A poda apical (colher as pontinhas superiores) estimula os ramos laterais e deixa o manjericão cheio e frondoso.',
        requiredCheckIns: 4,
      },
    ],
    postHarvestCookingMission: {
      recipeTitle: 'Molho Pesto Infantil de Manjericão e Castanhas',
      childTask:
        'Destacar as folhas de manjericão lavadas e colocá-las no copo do liquidificador ou pilão com azeite.',
      parentSafetyTip:
        'O adulto opera o liquidificador/processador enquanto a criança observa a transformação da cor verde vibrante.',
      nutritionalFact:
        'Folhas verde-escuras frescas são ricas em vitamina K, magnésio e compostos calmantes naturais.',
    },
  },
  {
    id: 'alface-baby-real',
    name: 'Alface Baby Crocante em Vaso',
    scientificName: 'Lactuca sativa',
    subtitle: 'Folhas tenras e rápidas que você colhe folha por folha em casa',
    accessType: 'PAID',
    difficulty: 'Fácil (Vasinho na Janela)',
    estimatedDaysToHarvest: 21,
    colorPalette: 'emerald',
    materialsAtHome: [
      '1 jardineira rasa ou pote largo reciclado',
      'Substrato rico em húmus sempre fresquinho',
      'Sementes de alface baby ou a base (talo) de uma alface para rebrotar na água!',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'SEED_SLEEPING',
        dayMilestoneLabel: 'Dia 1 · Semente ou Talo Dormindo',
        title: 'Começando nossa Salada Viva na Janela',
        childObservationPrompt:
          'Você colocou o vasinho em um lugar iluminado e fresquinho da casa?',
        scientificExplanation:
          'A alface adora temperaturas amenas e umidade constante para produzir folhas macias e docinhas.',
        requiredCheckIns: 1,
      },
      {
        stageNumber: 2,
        id: 'FIRST_SPROUT',
        dayMilestoneLabel: 'Dia 3 · Primeiro Brotinho',
        title: 'Pontinhas Verde-Claras Despontando!',
        childObservationPrompt:
          'Olhe no centro do vasinho: já apareceram as primeiras orelhinhas verdes?',
        scientificExplanation:
          'A alface germina muito rápido quando recebe água limpa e luz suave da manhã.',
        requiredCheckIns: 2,
      },
      {
        stageNumber: 3,
        id: 'SOLAR_LEAVES',
        dayMilestoneLabel: 'Dia 10 · Roseta de Folhinhas Solares',
        title: 'Uma Flor de Folhas Crocantes!',
        childObservationPrompt:
          'As folhas estão crescendo em formato de roda (roseta) no seu vasinho?',
        scientificExplanation:
          'A disposição em roseta permite que todas as folhas recebam luz solar sem fazer sombra umas nas outras!',
        requiredCheckIns: 3,
      },
      {
        stageNumber: 4,
        id: 'READY_TO_HARVEST_COOK',
        dayMilestoneLabel: 'Dia 21+ · Hora de Colher e Cozinhar!',
        title: 'Colheita Sustentável Folha por Folha!',
        childObservationPrompt:
          'Colha apenas as folhas de fora e deixe o miolinho continuar crescendo no vaso!',
        scientificExplanation:
          'Ao preservar o meristema central (miolo da alface), a planta continua produzindo novas folhas por semanas.',
        requiredCheckIns: 4,
      },
    ],
    postHarvestCookingMission: {
      recipeTitle: 'Barquinhas Crocantes de Alface com Cenoura Ralada',
      childTask:
        'Usar cada folha de alface lavada como um barquinho e rechear com cenoura ralada e milho doce.',
      parentSafetyTip:
        'Lavar cada folha em água corrente e higienizar antes de montar os barquinhos com a criança.',
      nutritionalFact:
        'A alface fresca é composta por 95% de água pura estruturada e fibras que ajudam a digestão!',
    },
  },
  {
    id: 'cenourinha-vaso-real',
    name: 'Cenourinha Doce de Vaso Fundo',
    scientificName: 'Daucus carota subsp. sativus',
    subtitle: 'O mistério da raiz laranja que cresce escondida debaixo da terra',
    accessType: 'PAID',
    difficulty: 'Fácil (Vasinho na Janela)',
    estimatedDaysToHarvest: 35,
    colorPalette: 'orange',
    materialsAtHome: [
      '1 vaso fundo ou garrafa PET de 2 litros cortada ao alto',
      'Terra bem soltinha sem pedrinhas',
      'Sementes de cenoura mini (ou o topete da cenoura para ver brotar folhas verdes!)',
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'SEED_SLEEPING',
        dayMilestoneLabel: 'Dia 1 · Semente Dormindo',
        title: 'O Segredo Escondido na Terra Fofinha',
        childObservationPrompt:
          'A terra está bem soltinha para a cenoura conseguir descer sem tropeçar em pedrinhas?',
        scientificExplanation:
          'Como a parte que comemos da cenoura é a raiz tuberosa, ela precisa de solo macio e profundo para crescer reta.',
        requiredCheckIns: 1,
      },
      {
        stageNumber: 2,
        id: 'FIRST_SPROUT',
        dayMilestoneLabel: 'Dia 6 · Primeiro Brotinho',
        title: 'Cabelinhos Verdes Fininhos na Superfície!',
        childObservationPrompt:
          'Você viu que as primeiras folhinhas da cenoura parecem pluminhas verdes?',
        scientificExplanation:
          'As folhas plumosas da cenoura captam a luz do Sol e enviam açúcares naturais lá para baixo, engordando a raiz!',
        requiredCheckIns: 2,
      },
      {
        stageNumber: 3,
        id: 'SOLAR_LEAVES',
        dayMilestoneLabel: 'Dia 18 · Topete Solar Frondoso',
        title: 'Topete Alto em Cima, Tesouro Laranja em Baixo!',
        childObservationPrompt:
          'Olhe pertinho da terra: já dá para ver um ombrinho cor de laranja apontando?',
        scientificExplanation:
          'Enquanto o topete verde faz fotossíntese, a raiz acumula betacaroteno, o pigmento laranja da vitamina A.',
        requiredCheckIns: 3,
      },
      {
        stageNumber: 4,
        id: 'READY_TO_HARVEST_COOK',
        dayMilestoneLabel: 'Dia 35+ · Hora de Colher e Cozinhar!',
        title: 'A Grande Surpresa: Puxando a Cenoura da Terra!',
        childObservationPrompt:
          'Segure na base do topete verde depois de molhar a terra e puxe devagarinho: surpresa!',
        scientificExplanation:
          'Tanto a raiz laranja quanto as folhas verdes da cenoura são comestíveis e riquíssimas em nutrientes!',
        requiredCheckIns: 4,
      },
    ],
    postHarvestCookingMission: {
      recipeTitle: 'Medalhões Crocantes de Cenoura com Bolinho de Rama Verde',
      childTask:
        'Escovar a cenourinha debaixo da torneira para tirar a terra e organizar as rodelas formando um Sol no prato.',
      parentSafetyTip:
        'O adulto fatiará a cenoura em rodelas fininhas; a criança monta a figura solar no prato.',
      nutritionalFact:
        'A cenoura é campeã em betacaroteno, que protege a visão e deixa a pele saudável!',
    },
  },
];

export function createInitialRealGardens(childId: string): ChildRealGarden[] {
  return [
    {
      potId: `pot-feijao-${childId}`,
      childId,
      speciesId: 'feijao-magico-algodao',
      customPotNickname: 'Feijãozinho Mágico da Janela',
      startedAt: '01/11/2026',
      currentStageNumber: 2,
      cookingMissionCompleted: false,
      certificateIssued: false,
      checkInLogs: [
        {
          id: 'log-init-1',
          dateISO: '01/11/2026',
          dayLabel: 'Dia 1 do Plantio',
          weatherOnWindow: 'SUNNY',
          wateredRealPot: true,
          tookSunlight: true,
          observedStageNumber: 1,
          childDiscoveryText:
            'Coloquei 3 grãos de feijão no algodão molhadinho perto da janela!',
          parentObservationNote:
            'Sofia ficou encantada ao sentir a textura do algodão úmido e escolheu o cantinho mais iluminado da cozinha.',
        },
        {
          id: 'log-init-2',
          dateISO: '03/11/2026',
          dayLabel: 'Dia 3 do Plantio',
          weatherOnWindow: 'SUNNY',
          wateredRealPot: true,
          tookSunlight: true,
          observedStageNumber: 2,
          childDiscoveryText:
            'A casquinha abriu e saiu uma pontinha branca de raiz!',
          parentObservationNote:
            'Ela correu para nos chamar de manhã cedo quando viu a radícula branca apontando no potinho de vidro!',
        },
      ],
    },
  ];
}

function loadAllRealGardensFromStorage(): Record<string, ChildRealGarden[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(REAL_GARDEN_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ChildRealGarden[]>;
  } catch {
    return {};
  }
}

function saveAllRealGardensToStorage(
  all: Record<string, ChildRealGarden[]>
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REAL_GARDEN_STORAGE_KEY, JSON.stringify(all));
    window.dispatchEvent(
      new CustomEvent(REAL_GARDEN_SYNC_EVENT, { detail: all })
    );
  } catch {
    // Fallback silencioso
  }
}

export function useRealGardenStore(childId: string) {
  const [gardens, setGardens] = useState<ChildRealGarden[]>(() =>
    createInitialRealGardens(childId)
  );

  useEffect(() => {
    const all = loadAllRealGardensFromStorage();
    if (all[childId] && all[childId].length > 0) {
      setGardens(all[childId]);
    } else {
      const initial = createInitialRealGardens(childId);
      all[childId] = initial;
      saveAllRealGardensToStorage(all);
      setGardens(initial);
    }

    const handleSync = () => {
      const latest = loadAllRealGardensFromStorage();
      if (latest[childId]) {
        setGardens(latest[childId]);
      }
    };

    window.addEventListener(REAL_GARDEN_SYNC_EVENT, handleSync);
    return () => {
      window.removeEventListener(REAL_GARDEN_SYNC_EVENT, handleSync);
    };
  }, [childId]);

  const updateChildGardens = useCallback(
    (updater: (prev: ChildRealGarden[]) => ChildRealGarden[]) => {
      const all = loadAllRealGardensFromStorage();
      const currentList =
        all[childId] && all[childId].length > 0
          ? all[childId]
          : createInitialRealGardens(childId);
      const nextList = updater(currentList);
      all[childId] = nextList;
      saveAllRealGardensToStorage(all);
      setGardens(nextList);
    },
    [childId]
  );

  const createNewRealPot = useCallback(
    (speciesId: string, customPotNickname: string): ChildRealGarden => {
      const today = new Date().toLocaleDateString('pt-BR');
      const newPot: ChildRealGarden = {
        potId: `pot-${speciesId}-${Date.now()}`,
        childId,
        speciesId,
        customPotNickname: customPotNickname.trim() || 'Meu Vasinho Vivo',
        startedAt: today,
        currentStageNumber: 1,
        cookingMissionCompleted: false,
        certificateIssued: false,
        checkInLogs: [
          {
            id: `log-${Date.now()}`,
            dateISO: today,
            dayLabel: 'Dia 1 · Início do Plantio',
            weatherOnWindow: 'SUNNY',
            wateredRealPot: true,
            tookSunlight: true,
            observedStageNumber: 1,
            childDiscoveryText:
              'Plantei minha semente de verdade em casa com carinho!',
          },
        ],
      };

      updateChildGardens((prev) => [newPot, ...prev]);
      return newPot;
    },
    [childId, updateChildGardens]
  );

  const addDailyCheckIn = useCallback(
    (
      potId: string,
      input: {
        weatherOnWindow: RealWeatherCondition;
        wateredRealPot: boolean;
        tookSunlight: boolean;
        observedStageNumber: 1 | 2 | 3 | 4;
        childDiscoveryText: string;
        parentObservationNote?: string;
      }
    ) => {
      const today = new Date().toLocaleDateString('pt-BR');
      updateChildGardens((prev) =>
        prev.map((pot) => {
          if (pot.potId !== potId) return pot;
          const nextDayCount = pot.checkInLogs.length + 1;
          const newLog: DailyCheckInLog = {
            id: `log-${Date.now()}`,
            dateISO: today,
            dayLabel: `Registro #${nextDayCount} (${today})`,
            weatherOnWindow: input.weatherOnWindow,
            wateredRealPot: input.wateredRealPot,
            tookSunlight: input.tookSunlight,
            observedStageNumber: input.observedStageNumber,
            childDiscoveryText: input.childDiscoveryText,
            parentObservationNote: input.parentObservationNote?.trim() || undefined,
          };

          const nextStage = Math.max(
            pot.currentStageNumber,
            input.observedStageNumber
          ) as 1 | 2 | 3 | 4;

          return {
            ...pot,
            currentStageNumber: nextStage,
            checkInLogs: [newLog, ...pot.checkInLogs],
          };
        })
      );
    },
    [updateChildGardens]
  );

  const addParentNoteToLog = useCallback(
    (potId: string, logId: string, parentNote: string) => {
      updateChildGardens((prev) =>
        prev.map((pot) => {
          if (pot.potId !== potId) return pot;
          return {
            ...pot,
            checkInLogs: pot.checkInLogs.map((log) =>
              log.id === logId
                ? { ...log, parentObservationNote: parentNote.trim() }
                : log
            ),
          };
        })
      );
    },
    [updateChildGardens]
  );

  const completeCookingMissionAndCertificate = useCallback(
    (potId: string) => {
      updateChildGardens((prev) =>
        prev.map((pot) =>
          pot.potId === potId
            ? {
                ...pot,
                currentStageNumber: 4,
                cookingMissionCompleted: true,
                certificateIssued: true,
              }
            : pot
        )
      );
    },
    [updateChildGardens]
  );

  return {
    speciesCatalog: REAL_PLANT_SPECIES_CATALOG,
    gardens,
    createNewRealPot,
    addDailyCheckIn,
    addParentNoteToLog,
    completeCookingMissionAndCertificate,
  };
}
