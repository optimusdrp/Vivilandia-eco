'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  BookOpen,
  Gamepad2,
  Sun,
  Moon,
  Sunset,
  CloudRain,
  Award,
  Sparkles,
  Volume2,
  VolumeX,
  Lock,
  ShieldAlert,
  CheckCircle2,
  Flower2,
  Heart,
  X,
  SlidersHorizontal,
  Play,
  BookmarkCheck,
  Clock,
  Music,
  TreePine,
  Droplets,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { useChildWellbeing } from '@/context/ChildWellbeingContext';
import { useGamification } from '@/context/GamificationContext';
import { canAccessContent } from '@/types/vivilandia';
import { InteractiveBook } from '@/types/interactive-engine';
import { InteractiveBookReader } from '@/components/crianca/InteractiveBookReader';
import { PlantHarvestCookGame } from '@/components/crianca/games/PlantHarvestCookGame';
import { StickerSeedAlbum } from '@/components/crianca/StickerSeedAlbum';
import { InteractiveHerbarium } from '@/components/crianca/InteractiveHerbarium';
import { VivilandiaMusicPlayer } from '@/components/crianca/VivilandiaMusicPlayer';
import { RealGardenTracker } from '@/components/crianca/RealGardenTracker';
import { InteractiveFamilyRecipe } from '@/components/familia/InteractiveFamilyRecipe';
import { ChildGameArena } from '@/components/familia/child-game-arena';
import { GamificationHub } from '@/components/crianca/GamificationHub';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { useChildPersistence } from '@/hooks/useChildPersistence';

const NIGHT_SLEEP_VIVI_MESSAGE =
  'As plantinhas da Vivilândia já foram dormir para crescerem fortes amanhã! Que tal agora você ir beber água e brincar lá fora?';

type ChildSection =
  | 'estante-livros'
  | 'mini-jogos'
  | 'album-figurinhas'
  | 'minha-horta'
  | 'radio-musicas'
  | 'arvore-vida';

/**
 * Livro Interativo Completo: "O Mistério da Sementinha Dourada"
 * Possui 6 nós de página, escolhas ecológicas ramificadas, hotspots sonoros
 * e chamada embutida para o Mini-Jogo "Plantar, Colher e Cozinhar".
 */
const GOLDEN_SEED_INTERACTIVE_BOOK: InteractiveBook = {
  id: 'livro-sementinha-girassol',
  title: 'O Mistério da Sementinha Dourada',
  subtitle: 'Uma aventura interativa sobre solo vivo, água fresca e colheita feliz',
  ageRange: '3 a 6 anos',
  environmentalTheme: 'Germinação, Solo Vivo e Cuidado com a Água',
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
          spokenPrompt: 'Usar o regador com água fresca para molhar a terra!',
          targetPageId: 'node-3-minhoca-amiga',
          isCorrectEcologicalChoice: true,
          feedbackMessage:
            'Parabéns! A água fresca penetrou na terra e acordou a Sementinha Soli com muita saúde!',
          rewardSeeds: 15,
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
};

/**
 * Segundo Livro Interativo (Configurado inicialmente como PAID no catálogo para testar a trava Parental Gate)
 */
const RAINBOW_PAN_INTERACTIVE_BOOK: InteractiveBook = {
  id: 'livro-festa-colheita-sopa',
  title: 'A Panela Colorida da Horta',
  subtitle: 'Descobrindo de onde vêm as cores dos alimentos na cozinha experimental',
  ageRange: '4 a 8 anos',
  environmentalTheme: 'Educação Alimentar, Cores Naturais e Zero Desperdício',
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
          spokenFact: 'Alimentos vermelhos como o tomate deixam o nosso coração forte e feliz!',
          soundEffect: 'magic',
          rewardSeeds: 10,
        },
        {
          id: 'lili-hs-2',
          label: 'Cenoura Dourada',
          iconName: 'carrot',
          position: { x: 68, y: 60 },
          spokenFact: 'A cenoura crocante vem lá debaixo da terra e faz super bem para os olhos!',
          soundEffect: 'sprout',
          rewardSeeds: 10,
        },
      ],
      nextPageId: 'lili-2',
    },
    {
      id: 'lili-2',
      pageNumber: 2,
      title: 'Desafio Prático do Mini-Chef',
      illustrationTheme: 'sunny_harvest',
      narrationText:
        'Antes de servir a mesa, vamos colher os ingredientes frescos na horta, separar as folhinhas secas para a composteira e lavar tudo na torneira!',
      scientificCuriosity:
        'Lavar frutas e verduras em água corrente remove resíduos de terra e deixa tudo seguro para comer.',
      embeddedMiniGameId: 'game-plantar-colher-cozinhar',
      isEndingNode: true,
    },
  ],
};

interface VirtualPlot {
  id: number;
  cropName: string;
  color: string;
  stage: 0 | 1 | 2 | 3; // 0: terra, 1: semente, 2: broto, 3: colheita
  watered: boolean;
  sunlit: boolean;
}

const INITIAL_PLOTS: VirtualPlot[] = [
  { id: 1, cropName: 'Tomatinho Cereja', color: 'bg-rose-500', stage: 2, watered: true, sunlit: true },
  { id: 2, cropName: 'Girassol Dourado', color: 'bg-amber-400', stage: 3, watered: true, sunlit: true },
  { id: 3, cropName: 'Cenoura Crocante', color: 'bg-orange-500', stage: 1, watered: false, sunlit: true },
  { id: 4, cropName: 'Morangos Doces', color: 'bg-red-500', stage: 0, watered: false, sunlit: false },
];

export default function CriancaVivilandiaPage() {
  const router = useRouter();
  const {
    family,
    familySubscription,
    activeChild,
    selectActiveChild,
    catalog,
    interactiveBooks,
    toggleItemAccessTier,
    rewardGoldenSeeds,
    setSubscriptionTier,
    updateFamilySubscription,
  } = useVivilandia();
  const { speak, stop, playSound, isSpeaking, isMuted, toggleMute } =
    useVivilandiaAudio();
  const {
    earnedStickersCount,
    totalStickersCount,
    getBookProgress,
  } = useChildPersistence(activeChild.id);
  const {
    dailyLimitMinutes,
    daylightPhase,
    formattedRemainingTime,
    calmMode,
    toggleCalmMode,
    triggerSunsetPreviewNow,
    triggerNightSleepNow,
    unlockNightModeWithParentalGate,
  } = useChildWellbeing();
  const { goldenSeeds: gamifiedSeeds, waterDrops, currentLevel } =
    useGamification();

  const [activeSection, setActiveSection] = useState<ChildSection>('estante-livros');
  const [selectedBookId, setSelectedBookId] = useState<string>(
    GOLDEN_SEED_INTERACTIVE_BOOK.id
  );
  const [selectedMiniGameTab, setSelectedMiniGameTab] = useState<
    'plantar-colher-cozinhar' | 'arena-ecologica'
  >('plantar-colher-cozinhar');

  // Estado da Horta Virtual Rápida
  const [plots, setPlots] = useState<VirtualPlot[]>(INITIAL_PLOTS);
  const [gardenFeedback, setGardenFeedback] = useState<string>(
    'Toque em um canteiro da sua horta para plantar, regar ou colher!'
  );

  // Estado do Parental Gate (Trava para os Pais: 7 x 3 = 21)
  const [parentalGateModal, setParentalGateModal] = useState<{
    open: boolean;
    reason: 'exit-to-parents' | 'locked-content' | 'unlock-night-sleep';
    lockedItemTitle?: string;
    lockedItemId?: string;
  }>({ open: false, reason: 'exit-to-parents' });
  const [gateAnswer, setGateAnswer] = useState('');
  const [gateError, setGateError] = useState(false);

  // Dispara automaticamente o áudio acolhedor da Prof.ª Vivi quando entra no estado "Noite na Horta"
  useEffect(() => {
    if (daylightPhase === 'NIGHT_SLEEP') {
      speak(NIGHT_SLEEP_VIVI_MESSAGE);
    } else if (daylightPhase === 'SUNSET') {
      speak(
        'O Sol da Vivilândia já está começando a se pôr! Daqui a dois minutinhos as plantinhas vão descansar.'
      );
    }
  }, [daylightPhase, speak]);

  // Sincroniza os livros interativos editados no Editor Visual do Backoffice e seu accessType
  const baseBooks =
    interactiveBooks && interactiveBooks.length > 0
      ? interactiveBooks
      : [GOLDEN_SEED_INTERACTIVE_BOOK, RAINBOW_PAN_INTERACTIVE_BOOK];

  const booksWithDynamicAccess: InteractiveBook[] = baseBooks.map((book) => {
    const catalogMatch = catalog.find((item) => item.id === book.id);
    return {
      ...book,
      accessType: catalogMatch ? catalogMatch.accessType : book.accessType,
    };
  });

  const isContentUnlockedForChild = (
    accessType: 'FREE' | 'PAID',
    itemId: string
  ) =>
    canAccessContent(
      familySubscription,
      accessType,
      family.purchasedItemIds,
      itemId
    );

  const activeBook =
    booksWithDynamicAccess.find((b) => b.id === selectedBookId) ||
    booksWithDynamicAccess[0];

  const handleSelectBook = (book: InteractiveBook) => {
    const unlocked = isContentUnlockedForChild(book.accessType, book.id);
    if (!unlocked) {
      playSound('error');
      speak(
        `O livro ${book.title} é exclusivo para assinantes Vivilândia. Peça ajuda a um adulto para liberar!`
      );
      setGateAnswer('');
      setGateError(false);
      setParentalGateModal({
        open: true,
        reason: 'locked-content',
        lockedItemTitle: book.title,
        lockedItemId: book.id,
      });
      return;
    }

    playSound('magic');
    setSelectedBookId(book.id);
    setActiveSection('estante-livros');
  };

  const handleOpenExitParentalGate = () => {
    stop();
    setGateAnswer('');
    setGateError(false);
    setParentalGateModal({
      open: true,
      reason: 'exit-to-parents',
    });
  };

  const handleVerifyParentalGate = (
    e: React.FormEvent,
    actionAfterVerify:
      | 'go-to-parents'
      | 'unlock-annual'
      | 'unlock-monthly'
      | 'unlock-night-time'
  ) => {
    e.preventDefault();
    if (gateAnswer.trim() === '21') {
      playSound('success');
      if (actionAfterVerify === 'unlock-night-time') {
        unlockNightModeWithParentalGate(15);
        setParentalGateModal({ open: false, reason: 'exit-to-parents' });
      } else if (actionAfterVerify === 'unlock-annual') {
        updateFamilySubscription('ANNUAL', 'ACTIVE');
        if (parentalGateModal.lockedItemId) {
          setSelectedBookId(parentalGateModal.lockedItemId);
        }
        setParentalGateModal({ open: false, reason: 'exit-to-parents' });
      } else if (actionAfterVerify === 'unlock-monthly') {
        updateFamilySubscription('MONTHLY', 'ACTIVE');
        if (parentalGateModal.lockedItemId) {
          setSelectedBookId(parentalGateModal.lockedItemId);
        }
        setParentalGateModal({ open: false, reason: 'exit-to-parents' });
      } else {
        setParentalGateModal({ open: false, reason: 'exit-to-parents' });
        router.push('/pais');
      }
    } else {
      playSound('error');
      setGateError(true);
    }
  };

  const handleInteractPlot = (plotId: number) => {
    setPlots((prev) =>
      prev.map((plot) => {
        if (plot.id !== plotId) return plot;

        if (plot.stage === 0) {
          playSound('sprout');
          rewardGoldenSeeds(5);
          const msg = `Você plantou sementes de ${plot.cropName}! +5 Sementinhas Douradas!`;
          setGardenFeedback(msg);
          speak(msg);
          return { ...plot, stage: 1, watered: false, sunlit: false };
        }
        if (plot.stage === 1) {
          playSound('water');
          rewardGoldenSeeds(5);
          const msg = `Você regou ${plot.cropName} com água fresca! Olha o brotinho verde nascendo! +5 Sementinhas!`;
          setGardenFeedback(msg);
          speak(msg);
          return { ...plot, stage: 2, watered: true, sunlit: true };
        }
        if (plot.stage === 2) {
          playSound('magic');
          rewardGoldenSeeds(10);
          const msg = `O Sol brilhou forte e ${plot.cropName} ficou pronto para colher! +10 Sementinhas!`;
          setGardenFeedback(msg);
          speak(msg);
          return { ...plot, stage: 3, watered: true, sunlit: true };
        }
        playSound('fanfare');
        rewardGoldenSeeds(15);
        const msg = `Colheita deliciosa de ${plot.cropName}! Vamos plantar uma nova semente! +15 Sementinhas!`;
        setGardenFeedback(msg);
        speak(msg);
        return { ...plot, stage: 0, watered: false, sunlit: false };
      })
    );
  };

  // Define o tema visual dinâmico conforme Fase Solar (Dia, Pôr do Sol 2 min, Noite na Horta) e Modo Sensorial Calmo
  const containerThemeClass =
    daylightPhase === 'NIGHT_SLEEP'
      ? 'bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#172554] text-stone-100'
      : daylightPhase === 'SUNSET'
      ? calmMode
        ? 'bg-gradient-to-b from-[#F5E1CE] via-[#EFE2EE] to-[#E6E0F0]'
        : 'bg-gradient-to-b from-[#FED7AA] via-[#FBCFE8] to-[#DDD6FE]'
      : calmMode
      ? 'bg-gradient-to-b from-[#E6EFE9] via-[#F1F5EE] to-[#F7F4EB]'
      : 'bg-gradient-to-b from-[#E0F2FE] via-[#F0FDF4] to-[#FEF9C3]';

  return (
    <div
      className={`min-h-[calc(100vh-4rem)] pb-16 transition-colors duration-1000 ${containerThemeClass}`}
    >
      {/* Top Bar Lúdica da Criança */}
      <div
        className={`backdrop-blur-md border-b-4 shadow-sm transition-colors duration-700 ${
          daylightPhase === 'SUNSET'
            ? 'bg-amber-50/95 border-orange-300'
            : calmMode
            ? 'bg-[#F7F9F6]/95 border-[#B8CEB8]'
            : 'bg-white/90 border-amber-300'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Esquerda: Perfil Ativo da Criança e Troca Rápida */}
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md border-2 border-white ${
                daylightPhase === 'SUNSET'
                  ? 'bg-gradient-to-br from-orange-400 to-purple-500'
                  : calmMode
                  ? 'bg-[#5B8266]'
                  : 'bg-gradient-to-br from-amber-400 to-orange-500'
              }`}
            >
              {daylightPhase === 'SUNSET' ? (
                <Sunset className="w-7 h-7" />
              ) : (
                <Sprout className="w-7 h-7" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  Mundo Vivilândia de
                </span>
                <div className="flex items-center gap-1">
                  {family.children.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => selectActiveChild(child.id)}
                      className={`px-2.5 py-0.5 rounded-full text-xs font-black transition-all whitespace-nowrap shrink-0 ${
                        activeChild.id === child.id
                          ? calmMode
                            ? 'bg-[#4A6F54] text-white'
                            : 'bg-emerald-700 text-white shadow-sm'
                          : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                      }`}
                    >
                      {child.name} ({child.age}a)
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs font-bold text-stone-700">
                Guardião:{' '}
                <span className="text-emerald-800 font-black">
                  {activeChild.badges[0] || 'Explorador da Horta'}
                </span>
              </p>
            </div>
          </div>

          {/* Centro: Sementinhas, Modo Sensorial Calmo (TEA), Som e Sol da Vivilândia */}
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.div
              key={gamifiedSeeds}
              initial={calmMode ? false : { scale: 0.9 }}
              animate={{ scale: 1 }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl font-black shadow-sm border-2 ${
                calmMode
                  ? 'bg-[#EFE9D6] text-stone-800 border-[#D5CBB0]'
                  : 'bg-amber-400 text-stone-950 border-amber-500'
              }`}
            >
              <Award className="w-5 h-5" />
              <span className="text-base">{gamifiedSeeds}</span>
              <span className="text-xs uppercase tracking-wider">Sementes</span>
            </motion.div>

            {/* Gotinhas de Água */}
            <div
              className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl font-black shadow-sm border-2 ${
                calmMode
                  ? 'bg-[#E5ECE9] text-stone-800 border-[#B8C9C1]'
                  : 'bg-sky-100 text-sky-950 border-sky-300'
              }`}
            >
              <Droplets className="w-4 h-4 text-sky-600 fill-sky-600" />
              <span className="text-base">{waterDrops}</span>
              <span className="text-xs uppercase tracking-wider">Gotas</span>
            </div>

            {/* Switch Global: Modo Sensorial Calmo (Acessibilidade / TEA) */}
            <button
              type="button"
              role="switch"
              aria-checked={calmMode}
              onClick={() => {
                const next = !calmMode;
                toggleCalmMode();
                speak(
                  next
                    ? 'Modo Sensorial Calmo ativado. Cores suaves e sem barulhos agudos.'
                    : 'Modo colorido padrão ativado.'
                );
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 border-2 transition-all whitespace-nowrap shrink-0 ${
                calmMode
                  ? 'bg-[#4A6F54] text-white border-[#385740] shadow-xs'
                  : 'bg-[#EBF2EC] text-emerald-950 border-emerald-300 hover:bg-emerald-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {calmMode ? 'Modo Calmo: Ativo' : 'Modo Calmo (TEA)'}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className={`px-3.5 py-2 rounded-2xl text-xs font-black flex items-center gap-1.5 border-2 transition-all whitespace-nowrap shrink-0 ${
                isMuted
                  ? 'bg-rose-100 text-rose-900 border-rose-300'
                  : calmMode
                  ? 'bg-[#E5ECE9] text-stone-800 border-[#B8C9C1]'
                  : 'bg-sky-100 text-sky-900 border-sky-300 hover:bg-sky-200'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  Mudo
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  {calmMode ? 'Voz Calma' : 'Narração Ativa'}
                </>
              )}
            </button>

            {/* Relógio do Sol Gentil + Botão Rápido de Teste do Anoitecer */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs font-black ${
                daylightPhase === 'SUNSET'
                  ? 'bg-gradient-to-r from-orange-200 to-purple-200 text-purple-950 border-orange-300'
                  : calmMode
                  ? 'bg-[#F0EFEA] text-stone-800 border-stone-300'
                  : 'bg-amber-50 text-amber-950 border-amber-200'
              }`}
            >
              {daylightPhase === 'SUNSET' ? (
                <Sunset className="w-4 h-4 text-orange-700" />
              ) : (
                <Sun className="w-4 h-4 text-amber-600" />
              )}
              <span className="font-mono tabular-nums">
                {dailyLimitMinutes === 0 && daylightPhase === 'DAYLIGHT'
                  ? 'Sol Livre'
                  : formattedRemainingTime}
              </span>
              <button
                type="button"
                onClick={triggerSunsetPreviewNow}
                title="Simular aviso de 2 minutos (Pôr do Sol)"
                className="ml-1 px-2 py-0.5 rounded-lg bg-orange-200/80 hover:bg-orange-300 text-orange-950 text-[10px] font-black transition-colors"
              >
                Pôr do Sol
              </button>
              <button
                type="button"
                onClick={triggerNightSleepNow}
                title="Testar Modo Anoitecer Agora (Noite na Horta)"
                className="px-2 py-0.5 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-amber-200 text-[10px] font-black flex items-center gap-1 transition-colors"
              >
                <Moon className="w-3 h-3" />
                Anoitecer
              </button>
            </div>
          </div>

          {/* Direita: Saída Protegida por Parental Gate */}
          <button
            type="button"
            onClick={handleOpenExitParentalGate}
            className="px-4 py-2.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center gap-2 border border-stone-300 transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="w-4 h-4 text-amber-700" />
            Área dos Pais (Trava Adulto)
          </button>
        </div>
      </div>

      {/* Banner de Transição Suave quando faltam <= 2 minutos (Pôr do Sol na Vivilândia) */}
      {daylightPhase === 'SUNSET' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div className="rounded-3xl bg-gradient-to-r from-orange-200/90 via-rose-200/90 to-purple-200/90 border-2 border-orange-300 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Sunset className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-purple-900 block">
                  O Sol da Vivilândia está indo dormir ({formattedRemainingTime} restantes)
                </span>
                <p className="font-serif text-base sm:text-lg font-black text-stone-900">
                  O céu ficou laranja e lilás! Vamos terminar a brincadeira com calma antes das plantinhas dormirem?
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  speak(
                    'O Sol da Vivilândia já está se pondo! Daqui a pouquinho as plantinhas vão dormir para crescerem fortes amanhã.'
                  )
                }
                className="px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white text-purple-950 text-xs font-black flex items-center gap-1.5 border border-purple-300"
              >
                <Volume2 className="w-4 h-4" />
                Ouvir Aviso
              </button>
              <button
                type="button"
                onClick={triggerNightSleepNow}
                className="px-3.5 py-2 rounded-2xl bg-indigo-950 hover:bg-indigo-900 text-amber-200 text-xs font-black flex items-center gap-1.5"
              >
                <Moon className="w-4 h-4" />
                Ir para Noite Agora
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 ${
          calmMode ? 'space-y-9' : 'space-y-6'
        }`}
      >
        {/* Navegação Infantil com Botões Gigantes (Espaçamento ampliado e tons pastéis no Modo Calmo) */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 ${
            calmMode ? 'gap-6' : 'gap-4'
          }`}
        >
          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('estante-livros')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'estante-livros'
                ? calmMode
                  ? 'bg-[#E6DFC8] border-white text-stone-900'
                  : 'bg-amber-400 border-white text-stone-950 shadow-amber-300/50'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#D8D2C0] text-stone-800 hover:border-[#B8B09A]'
                : 'bg-white/95 border-amber-200 text-stone-900 hover:border-amber-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#8C7A5B]' : 'bg-amber-600'
              }`}
            >
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-80 block">
                Histórias Faladas
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Livros Interativos
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('mini-jogos')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'mini-jogos'
                ? calmMode
                  ? 'bg-[#CFE0D3] border-white text-stone-900'
                  : 'bg-emerald-600 border-white text-white shadow-emerald-500/30'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#C5D6C9] text-stone-800 hover:border-[#9AB5A0]'
                : 'bg-white/95 border-emerald-200 text-stone-900 hover:border-emerald-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#52755C]' : 'bg-emerald-800'
              }`}
            >
              <Gamepad2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-85 block">
                Plantar, Colher e Cozinhar
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Mini-Jogos
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('album-figurinhas')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'album-figurinhas'
                ? calmMode
                  ? 'bg-[#E8D8C8] border-white text-stone-900'
                  : 'bg-orange-500 border-white text-white shadow-orange-400/40'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#DECBC0] text-stone-800 hover:border-[#C4AB9B]'
                : 'bg-white/95 border-orange-200 text-stone-900 hover:border-orange-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#8F6B54]' : 'bg-orange-700'
              }`}
            >
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-85 block">
                {earnedStickersCount}/{totalStickersCount} Figurinhas
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Herbário Mágico
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('minha-horta')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'minha-horta'
                ? calmMode
                  ? 'bg-[#D2DFE6] border-white text-stone-900'
                  : 'bg-sky-500 border-white text-white shadow-sky-400/40'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#C5D5DE] text-stone-800 hover:border-[#9EB5C4]'
                : 'bg-white/95 border-sky-200 text-stone-900 hover:border-sky-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#567485]' : 'bg-sky-700'
              }`}
            >
              <Flower2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-85 block">
                Plantio Real em Casa
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Meu Vasinho Vivo
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('radio-musicas')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'radio-musicas'
                ? calmMode
                  ? 'bg-[#DDD5E6] border-white text-stone-900'
                  : 'bg-purple-600 border-white text-white shadow-purple-400/40'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#D4CBE0] text-stone-800 hover:border-[#B5A6C7]'
                : 'bg-white/95 border-purple-200 text-stone-900 hover:border-purple-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#6F5E82]' : 'bg-purple-800'
              }`}
            >
              <Music className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-85 block">
                Cantar Junto
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Rádio Vivilândia
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={calmMode ? undefined : { y: -3 }}
            whileTap={calmMode ? undefined : { scale: 0.98 }}
            type="button"
            onClick={() => setActiveSection('arvore-vida')}
            className={`p-5 rounded-3xl border-4 text-left transition-all flex items-center gap-4 shadow-md ${
              activeSection === 'arvore-vida'
                ? calmMode
                  ? 'bg-[#D2E0D4] border-white text-stone-900'
                  : 'bg-emerald-600 border-white text-white shadow-emerald-400/40'
                : calmMode
                ? 'bg-[#F9F8F3] border-[#CCD8CD] text-stone-800 hover:border-[#ADC4AF]'
                : 'bg-white/95 border-emerald-200 text-stone-900 hover:border-emerald-400'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-inner ${
                calmMode ? 'bg-[#436A49]' : 'bg-emerald-800'
              }`}
            >
              <TreePine className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-85 block">
                Nível & Medalhas
              </span>
              <span className="font-serif text-xl font-black block leading-tight">
                Árvore da Vida
              </span>
            </div>
          </motion.button>
        </div>

        {/* SEÇÃO 1: MOTOR DE LIVROS INTERATIVOS + ESTANTE */}
        {activeSection === 'estante-livros' && (
          <div className="space-y-6">
            {/* Estante Seletora de Livros + Simulador Rápido da Regra FREE vs. PAID */}
            <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-4 border-amber-300 shadow-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-800 block">
                    Escolha uma História Interativa para Ouvir e Brincar
                  </span>
                  <h2 className="font-serif text-2xl font-black text-stone-900">
                    Biblioteca Encantada da Dra. Vivi Pretz
                  </h2>
                </div>

                {/* Barra de Simulação Rápida para Testar o Bloqueio FREE vs. PAID e Parental Gate */}
                <div className="flex flex-wrap items-center gap-2 bg-stone-100 px-3.5 py-2 rounded-2xl border border-stone-200">
                  <SlidersHorizontal className="w-4 h-4 text-stone-600 shrink-0" />
                  <span className="text-xs font-bold text-stone-700">
                    Teste de Acesso:
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSubscriptionTier(
                        family.subscriptionTier === 'gratuito'
                          ? 'premium'
                          : 'gratuito'
                      )
                    }
                    className={`px-2.5 py-1 rounded-xl text-xs font-black transition-colors whitespace-nowrap shrink-0 ${
                      family.subscriptionTier === 'gratuito'
                        ? 'bg-amber-200 text-amber-950'
                        : 'bg-emerald-700 text-white'
                    }`}
                  >
                    Plano Família:{' '}
                    {family.subscriptionTier === 'gratuito'
                      ? 'Gratuito (Testar Trava)'
                      : 'Premium Liberado'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const secondBookInCatalog =
                        catalog.find(
                          (c) => c.id === RAINBOW_PAN_INTERACTIVE_BOOK.id
                        ) || catalog[1];
                      if (secondBookInCatalog) {
                        toggleItemAccessTier(secondBookInCatalog.id);
                      }
                    }}
                    className="px-2.5 py-1 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0"
                  >
                    Alternar Livro 2 (
                    {booksWithDynamicAccess[1].accessType === 'FREE'
                      ? 'GRATUITO'
                      : 'PAGO'}
                    )
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {booksWithDynamicAccess.map((book) => {
                  const unlocked = isContentUnlockedForChild(
                    book.accessType,
                    book.id
                  );
                  const isSelected = activeBook.id === book.id;
                  const savedProgress = getBookProgress(
                    book.id,
                    book.initialNodeId
                  );
                  const savedNode =
                    book.nodes.find(
                      (n) => n.id === savedProgress.currentNodeId
                    ) || book.nodes[0];

                  return (
                    <motion.div
                      key={book.id}
                      whileHover={{ y: -2 }}
                      onClick={() => handleSelectBook(book)}
                      className={`cursor-pointer rounded-3xl p-5 border-4 transition-all flex flex-col justify-between gap-4 ${
                        isSelected
                          ? 'bg-amber-50/90 border-emerald-600 shadow-md'
                          : unlocked
                          ? 'bg-white border-amber-200 hover:border-amber-400'
                          : 'bg-stone-100/90 border-stone-300 opacity-95'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md ${
                              unlocked
                                ? 'bg-gradient-to-br from-emerald-600 to-teal-700'
                                : 'bg-stone-600'
                            }`}
                          >
                            {unlocked ? (
                              <BookOpen className="w-7 h-7" />
                            ) : (
                              <Lock className="w-7 h-7" />
                            )}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className={`px-2.5 py-0.5 rounded-md text-xs font-black uppercase ${
                                  book.accessType === 'FREE'
                                    ? 'bg-emerald-100 text-emerald-900'
                                    : 'bg-amber-200 text-amber-950'
                                }`}
                              >
                                {book.accessType === 'FREE'
                                  ? 'LIVRO GRATUITO'
                                  : 'PREMIUM / PAGO'}
                              </span>
                              <span className="text-xs font-bold text-stone-600">
                                {book.ageRange} • {book.nodes.length} páginas
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 text-[11px] font-black flex items-center gap-1">
                                <BookmarkCheck className="w-3.5 h-3.5" />
                                Parou na Pág. {savedNode.pageNumber}
                              </span>
                            </div>
                            <h3 className="font-serif text-xl font-black text-stone-900 leading-snug">
                              {book.title}
                            </h3>
                            <p className="text-xs text-stone-600 mt-0.5">
                              {book.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-stone-200/80">
                        <span className="text-xs font-bold text-emerald-800">
                          Escolhas salvas: {savedProgress.discoveredChoiceIds.length} • Finais:{' '}
                          {savedProgress.discoveredEndingIds.length}
                        </span>
                        <span
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                            unlocked
                              ? isSelected
                                ? 'bg-emerald-700 text-white'
                                : 'bg-amber-400 text-stone-950'
                              : 'bg-stone-800 text-white'
                          }`}
                        >
                          {unlocked ? (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              {isSelected
                                ? `Lendo Pág. ${savedNode.pageNumber}`
                                : `Continuar Pág. ${savedNode.pageNumber}`}
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              Pedir para um Adulto
                            </>
                          )}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Motor Principal do Livro Interativo */}
            <InteractiveBookReader
              book={activeBook}
              onFinishBook={() => setActiveSection('album-figurinhas')}
              onOpenStickerAlbum={() => setActiveSection('album-figurinhas')}
            />

            {/* Cozinha Pedagógica Interativa ("Cozinhando em Família") conectada ao Livro */}
            <InteractiveFamilyRecipe
              initialRecipeId={activeBook.unlockedFamilyRecipeId}
              isChildView
              onRequestParentalUpgrade={(lockedTitle) => {
                setGateAnswer('');
                setGateError(false);
                setParentalGateModal({
                  open: true,
                  reason: 'locked-content',
                  lockedItemTitle: lockedTitle,
                });
              }}
            />
          </div>
        )}

        {/* SEÇÃO 2.5: MEU HERBÁRIO MÁGICO (ÁLBUM DE FIGURINHAS SONORAS DA NATUREZA) + SEMENTES */}
        {activeSection === 'album-figurinhas' && (
          <div className="space-y-8">
            <InteractiveHerbarium
              books={booksWithDynamicAccess}
              onNavigateToBook={(bookId) => {
                if (bookId) setSelectedBookId(bookId);
                setActiveSection('estante-livros');
              }}
              onNavigateToGame={() => {
                setSelectedMiniGameTab('plantar-colher-cozinhar');
                setActiveSection('mini-jogos');
              }}
              onRequestParentalUpgrade={(lockedTitle) => {
                setGateAnswer('');
                setGateError(false);
                setParentalGateModal({
                  open: true,
                  reason: 'locked-content',
                  lockedItemTitle: lockedTitle,
                });
              }}
            />

            <StickerSeedAlbum
              books={booksWithDynamicAccess}
              onResumeBookAtSavedPage={(book) => handleSelectBook(book)}
              onGoToMiniGame={() => {
                setSelectedMiniGameTab('plantar-colher-cozinhar');
                setActiveSection('mini-jogos');
              }}
            />
          </div>
        )}

        {/* SEÇÃO 4: RÁDIO & MÚSICAS DA VIVILÂNDIA (KARAOKÊ VISUAL & PAISAGENS SONORAS) */}
        {activeSection === 'radio-musicas' && (
          <VivilandiaMusicPlayer
            mode="CHILD"
            onRequestParentalUpgrade={(lockedTrackTitle) => {
              setGateAnswer('');
              setGateError(false);
              setParentalGateModal({
                open: true,
                reason: 'locked-content',
                lockedItemTitle: `Música: ${lockedTrackTitle}`,
              });
            }}
          />
        )}

        {/* SEÇÃO 2: MINI-JOGOS EDUCATIVOS ("PLANTAR, COLHER E COZINHAR" + ARENA) */}
        {activeSection === 'mini-jogos' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white/95 p-4 rounded-3xl border-4 border-emerald-300 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-black text-stone-900">
                    Parquinho de Jogos Ecológicos da Vivilândia
                  </h2>
                  <p className="text-xs text-stone-600 font-medium">
                    Aprenda plantando sementes, colhendo com cuidado e preparando pratos coloridos!
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMiniGameTab('plantar-colher-cozinhar')}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap shrink-0 ${
                    selectedMiniGameTab === 'plantar-colher-cozinhar'
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  Jogo Principal: Plantar, Colher e Cozinhar (3 Fases)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMiniGameTab('arena-ecologica')}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap shrink-0 ${
                    selectedMiniGameTab === 'arena-ecologica'
                      ? 'bg-amber-400 text-stone-950 shadow-sm'
                      : 'bg-amber-50 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  Mais Jogos da Horta
                </button>
              </div>
            </div>

            {selectedMiniGameTab === 'plantar-colher-cozinhar' ? (
              <PlantHarvestCookGame />
            ) : (
              <ChildGameArena
                onRequestParentUnlock={() => {
                  playSound('error');
                  speak(
                    'Este jogo é exclusivo para assinantes Vivilândia. Peça ajuda a um adulto para liberar!'
                  );
                  setGateAnswer('');
                  setGateError(false);
                  setParentalGateModal({
                    open: true,
                    reason: 'locked-content',
                    lockedItemTitle: 'Jogo Educativo Premium da Horta',
                  });
                }}
              />
            )}
          </div>
        )}

        {/* SEÇÃO 3: MEU VASINHO VIVO (DIÁRIO PHYGITAL DE PLANTIO REAL) + CANTEIRO VIRTUAL */}
        {activeSection === 'minha-horta' && (
          <div className="space-y-8">
            <RealGardenTracker
              onRequestParentalUpgrade={(lockedFeatureTitle) => {
                setGateAnswer('');
                setGateError(false);
                setParentalGateModal({
                  open: true,
                  reason: 'locked-content',
                  lockedItemTitle: lockedFeatureTitle,
                });
              }}
            />

            <div className="bg-white/95 rounded-[2rem] border-4 border-sky-300 shadow-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-sky-800 block">
                    Brincadeira Rápida · Canteiro Sensorial Digital de {activeChild.name}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900">
                    Canteiro Digital da Vivilândia
                  </h2>
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-950 text-xs font-bold">
                  <CloudRain className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{gardenFeedback}</span>
                </div>
              </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {plots.map((plot) => {
                const stageLabels = [
                  'Terra Fofinha (Toque para Plantar)',
                  'Sementinha na Terra (Toque para Regar)',
                  'Brotinho Verde (Toque para dar Sol)',
                  'Pronto para Colher! (Toque para Colher)',
                ];

                return (
                  <motion.button
                    key={plot.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleInteractPlot(plot.id)}
                    className="rounded-3xl p-5 bg-gradient-to-b from-sky-100 via-emerald-50 to-[#5C3A21] border-4 border-amber-300 shadow-md text-left flex flex-col justify-between min-h-[250px] relative overflow-hidden group"
                  >
                    <div className="flex items-center justify-between w-full z-10">
                      <span className="px-3 py-1 rounded-full bg-white/90 text-stone-900 text-xs font-black shadow-sm">
                        Canteiro #{plot.id}
                      </span>
                      <div className="flex items-center gap-1">
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            plot.watered
                              ? 'bg-sky-500 text-white'
                              : 'bg-white/60 text-stone-400'
                          }`}
                        >
                          <CloudRain className="w-4 h-4" />
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            plot.sunlit
                              ? 'bg-amber-400 text-stone-950'
                              : 'bg-white/60 text-stone-400'
                          }`}
                        >
                          <Sun className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <div className="my-6 flex flex-col items-center justify-center z-10">
                      <motion.div
                        key={plot.stage}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg border-4 border-white ${
                          plot.stage === 0
                            ? 'bg-stone-700 text-amber-200'
                            : plot.stage === 1
                            ? 'bg-amber-500 text-white'
                            : plot.stage === 2
                            ? 'bg-emerald-600 text-white'
                            : `${plot.color} text-white`
                        }`}
                      >
                        {plot.stage === 0 && <Sparkles className="w-9 h-9" />}
                        {plot.stage === 1 && <Sprout className="w-9 h-9" />}
                        {plot.stage === 2 && <Flower2 className="w-10 h-10" />}
                        {plot.stage === 3 && <Award className="w-11 h-11" />}
                      </motion.div>
                    </div>

                    <div className="bg-white/95 rounded-2xl p-3.5 w-full z-10 shadow-sm">
                      <p className="font-serif text-base font-black text-stone-900">
                        {plot.cropName}
                      </p>
                      <p className="text-xs font-bold text-emerald-800 mt-0.5">
                        {stageLabels[plot.stage]}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            </div>
          </div>
        )}

        {/* SEÇÃO 6: ECOSSISTEMA DE GAMIFICAÇÃO & ÁRVORE DA VIDA */}
        {activeSection === 'arvore-vida' && (
          <GamificationHub
            mode="CHILD"
            childName={activeChild?.name || 'Ana Curiosa'}
            onOpenParentGate={handleOpenExitParentalGate}
          />
        )}
      </div>

      {/* OVERLAY ACOLHEDOR "NOITE NA HORTA" (QUANDO O TEMPO DIÁRIO TERMINA) */}
      <AnimatePresence>
        {daylightPhase === 'NIGHT_SLEEP' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-40 bg-gradient-to-b from-[#0B1120] via-[#1E1B4B] to-[#0F172A] text-white flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <div className="max-w-2xl w-full rounded-[2.5rem] bg-[#161F38]/95 border-4 border-indigo-400/40 p-6 sm:p-10 shadow-2xl text-center space-y-7 relative">
              {/* Céu Estrelado e Lua Calma */}
              <div className="flex flex-col items-center space-y-3">
                <div className="w-20 h-20 rounded-full bg-amber-200/20 border-2 border-amber-200/60 flex items-center justify-center text-amber-200 shadow-lg">
                  <Moon className="w-11 h-11" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-indigo-900/90 border border-indigo-400/40 text-amber-200 text-xs font-black uppercase tracking-wider">
                  Noite na Horta · O Sol da Vivilândia Foi Dormir
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-black text-amber-100 leading-tight">
                  Até amanhã, {activeChild.name}!
                </h2>
              </div>

              {/* Plantinhas e Mascotes Dormindo com Animação Calma */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    name: 'Sementinha Soli',
                    status: 'Dormindo quentinha na terra... Zzz',
                    icon: Sprout,
                    badge: 'Zzz...',
                  },
                  {
                    name: 'Girassol Dourado',
                    status: 'Fechou as pétalas para descansar... Zzz',
                    icon: Flower2,
                    badge: 'Boa noite',
                  },
                  {
                    name: 'Canteiro da Horta',
                    status: 'Sonhando com o sol de amanhã... Zzz',
                    icon: Heart,
                    badge: 'Até amanhã',
                  },
                ].map((mascot) => {
                  const IconComp = mascot.icon;
                  return (
                    <motion.div
                      key={mascot.name}
                      animate={
                        calmMode
                          ? undefined
                          : { y: [0, -4, 0], opacity: [0.92, 1, 0.92] }
                      }
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="p-4 rounded-3xl bg-indigo-950/80 border-2 border-indigo-400/30 flex flex-col items-center space-y-2"
                    >
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-800 text-amber-200 text-[11px] font-black">
                        {mascot.badge}
                      </span>
                      <div className="w-14 h-14 rounded-2xl bg-indigo-900/90 text-amber-200 flex items-center justify-center border border-indigo-400/30">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <p className="font-serif text-base font-black text-white">
                        {mascot.name}
                      </p>
                      <p className="text-xs text-indigo-200 leading-snug">
                        {mascot.status}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mensagem Acolhedora Falada da Prof.ª Dra. Vivi Pretz */}
              <div className="p-5 sm:p-6 rounded-3xl bg-indigo-900/60 border-2 border-amber-200/40 space-y-4">
                <p className="text-xs font-black uppercase tracking-wider text-amber-200">
                  Recado Carinhoso da Prof.ª Dra. Vivi Pretz:
                </p>
                <p className="font-serif text-lg sm:text-xl font-bold text-white leading-relaxed">
                  &ldquo;{NIGHT_SLEEP_VIVI_MESSAGE}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => speak(NIGHT_SLEEP_VIVI_MESSAGE)}
                  className="px-5 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 text-stone-950 text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-md transition-colors"
                >
                  <Volume2 className="w-5 h-5" />
                  {isSpeaking
                    ? 'Ouvindo a Prof.ª Vivi...'
                    : 'Ouvir Mensagem da Prof.ª Vivi Novamente'}
                </button>
              </div>

              {/* Ações para os Pais (Exige Parental Gate para destravar antes do dia seguinte) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setGateAnswer('');
                    setGateError(false);
                    setParentalGateModal({
                      open: true,
                      reason: 'unlock-night-sleep',
                    });
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-indigo-800 hover:bg-indigo-700 text-indigo-100 text-xs font-bold flex items-center justify-center gap-2 border border-indigo-400/40 transition-colors"
                >
                  <ShieldAlert className="w-4 h-4 text-amber-300" />
                  Destravar Antes de Amanhã (Peça a um Adulto)
                </button>
                <button
                  type="button"
                  onClick={handleOpenExitParentalGate}
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold flex items-center justify-center gap-2 border border-stone-600 transition-colors"
                >
                  Ir para Área dos Pais (Parental Gate)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL PARENTAL GATE (TRAVA PARA OS PAIS: "Quanto é 7 x 3?") */}
      <AnimatePresence>
        {parentalGateModal.open && (
          <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] max-w-md w-full p-6 sm:p-8 border-4 border-amber-400 shadow-2xl space-y-5 relative text-stone-900"
            >
              <button
                type="button"
                onClick={() =>
                  setParentalGateModal({ open: false, reason: 'exit-to-parents' })
                }
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-800 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-800 block">
                    Trava de Segurança Infantil (Parental Gate)
                  </span>
                  <h3 className="font-serif text-2xl font-black text-stone-900">
                    Peça Ajuda a um Adulto
                  </h3>
                </div>
              </div>

              {parentalGateModal.reason === 'locked-content' ? (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-stone-800 space-y-1">
                  <p className="font-black text-amber-950">
                    Conteúdo Exclusivo Premium: &ldquo;{parentalGateModal.lockedItemTitle}&rdquo;
                  </p>
                  <p>
                    Este livro interativo está classificado como <strong>PAGO (PAID)</strong> no
                    Backoffice. Resolva o desafio adulto abaixo para liberar o acesso ou ir ao
                    Painel dos Pais.
                  </p>
                </div>
              ) : parentalGateModal.reason === 'unlock-night-sleep' ? (
                <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-950 space-y-1">
                  <p className="font-black">
                    Noite na Horta Ativa (Tempo de Tela Concluído)
                  </p>
                  <p>
                    Para liberar +15 minutos extras de tempo de tela hoje ou ir ao Painel dos Pais, resolva o desafio adulto abaixo:
                  </p>
                </div>
              ) : (
                <p className="text-sm text-stone-700 leading-relaxed">
                  Para sair do ambiente seguro da criança e acessar o Painel dos Pais,
                  responda ao desafio matemático abaixo:
                </p>
              )}

              <form
                onSubmit={(e) =>
                  handleVerifyParentalGate(
                    e,
                    parentalGateModal.reason === 'locked-content'
                      ? 'unlock-annual'
                      : parentalGateModal.reason === 'unlock-night-sleep'
                      ? 'unlock-night-time'
                      : 'go-to-parents'
                  )
                }
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl bg-stone-100 border-2 border-stone-300 text-center space-y-2">
                  <label
                    htmlFor="parental-math-input"
                    className="block text-sm font-black text-stone-900"
                  >
                    Para continuar, peça ajuda a um adulto: Quanto é 7 x 3?
                  </label>
                  <input
                    id="parental-math-input"
                    type="number"
                    value={gateAnswer}
                    onChange={(e) => {
                      setGateAnswer(e.target.value);
                      setGateError(false);
                    }}
                    placeholder="Digite a resposta"
                    className="w-36 mx-auto block text-center text-2xl font-black px-4 py-2.5 rounded-xl bg-white border-2 border-stone-300 text-stone-900 focus:outline-none focus:border-emerald-700"
                    autoFocus
                  />
                  {gateError && (
                    <p className="text-xs font-bold text-rose-700">
                      Resposta incorreta! Dica para o adulto: 7 multiplicado por 3 é 21.
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 pt-2">
                  {parentalGateModal.reason === 'locked-content' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="submit"
                          className="py-3 px-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0"
                        >
                          <Sparkles className="w-4 h-4" />
                          Liberar Plano Anual (-20%)
                        </button>
                        <button
                          type="button"
                          onClick={(e) =>
                            handleVerifyParentalGate(e, 'unlock-monthly')
                          }
                          className="py-3 px-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Liberar Plano Mensal
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={(e) =>
                          handleVerifyParentalGate(e, 'go-to-parents')
                        }
                        className="w-full py-3 px-4 rounded-2xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver Planos Mensal e Anual no Painel dos Pais
                      </button>
                    </>
                  ) : parentalGateModal.reason === 'unlock-night-sleep' ? (
                    <div className="space-y-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-md transition-colors"
                      >
                        <Sun className="w-4 h-4" />
                        Confirmar e Despertar a Horta (+15 min Hoje)
                      </button>
                      <button
                        type="button"
                        onClick={(e) =>
                          handleVerifyParentalGate(e, 'go-to-parents')
                        }
                        className="w-full py-3 px-4 rounded-2xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        Ir para Área dos Pais
                      </button>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-black flex items-center justify-center gap-2 shadow-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Confirmar e Ir para Área dos Pais
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
