'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sprout,
  Droplets,
  Award,
  Sparkles,
  TreePine,
  Sun,
  Users,
  Maximize2,
  Printer,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Volume2,
  Heart,
  Flame,
  Apple,
} from 'lucide-react';
import { useGamification, GUARDIAN_LEVELS } from '@/context/GamificationContext';
import { BadgeDefinition, BadgeCategory } from '@/types/gamification';
import { CertificateModal } from '@/components/familia/CertificateModal';

interface GamificationHubProps {
  mode?: 'CHILD' | 'SCHOOL';
  childName?: string;
  onOpenParentGate?: () => void;
}

export function GamificationHub({
  mode = 'CHILD',
  childName = 'Ana Curiosa',
  onOpenParentGate,
}: GamificationHubProps) {
  const {
    goldenSeeds,
    waterDrops,
    totalXp,
    currentLevel,
    nextLevel,
    levelProgressPercent,
    unlockedBadgeIds,
    badges,
    treeState,
    collectiveGarden,
    pendingWelcomeReward,
    nurtureTree,
    claimPendingWelcomeReward,
  } = useGamification();

  const [activeTab, setActiveTab] = useState<
    'ARVORE_VIDA' | 'JORNADA_NIVEIS' | 'MURAL_MEDALHAS' | 'HORTA_COLETIVA'
  >(mode === 'SCHOOL' ? 'HORTA_COLETIVA' : 'ARVORE_VIDA');

  const [badgeFilter, setBadgeFilter] = useState<'TODAS' | BadgeCategory>('TODAS');
  const [selectedBadge, setSelectedBadge] = useState<BadgeDefinition | null>(null);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [treeInteractiveTip, setTreeInteractiveTip] = useState<string | null>(
    null
  );
  const [isFullScreenTree, setIsFullScreenTree] = useState(false);

  const speakTip = (text: string) => {
    setTreeInteractiveTip(text);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const ut = new SpeechSynthesisUtterance(text);
      ut.lang = 'pt-BR';
      ut.rate = 0.94;
      window.speechSynthesis.speak(ut);
    }
  };

  const handleNurture = () => {
    const success = nurtureTree();
    if (success) {
      speakTip(
        'Você regou a Árvore da Vida com 5 Gotinhas! Novas folhas e flores estão crescendo fortes!'
      );
    } else {
      speakTip(
        'Você precisa de pelo menos 5 Gotinhas de Água para regar a Árvore da Vida. Leia mais um livro para ganhar gotinhas!'
      );
    }
  };

  const filteredBadges = badges.filter((b) => {
    if (badgeFilter === 'TODAS') return true;
    return b.category === badgeFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner: Currencies, Level Badge & Quick Actions */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-900 to-stone-900 text-white p-5 sm:p-6 shadow-xl border-2 border-emerald-500/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Child & Level Status */}
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white/40 flex items-center justify-center text-3xl shadow-lg shrink-0">
              {currentLevel.id === 1 && '🌰'}
              {currentLevel.id === 2 && '🌱'}
              {currentLevel.id === 3 && '🌻'}
              {currentLevel.id === 4 && '🥗'}
              {currentLevel.id === 5 && '👑'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Nível {currentLevel.id} · {currentLevel.name}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-black">
                  {totalXp} XP
                </span>
              </div>
              <h2 className="font-serif text-2xl font-black text-white">
                {mode === 'SCHOOL' ? 'Horta Coletiva da Escola' : `Guardião ${childName}`}
              </h2>
              <p className="text-xs text-stone-200 mt-0.5">
                &ldquo;{currentLevel.motto}&rdquo;
              </p>
            </div>
          </div>

          {/* Currencies Counter & Nurture Button */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Golden Seeds Chip */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-200 shadow-sm">
              <span className="text-xl">✨</span>
              <div className="text-left">
                <span className="text-[10px] font-bold uppercase block text-amber-300">
                  Sementes
                </span>
                <span className="text-base font-black text-amber-100">
                  {goldenSeeds}
                </span>
              </div>
            </div>

            {/* Water Drops Chip */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-sky-400/20 border border-sky-300/40 text-sky-200 shadow-sm">
              <Droplets className="w-5 h-5 text-sky-300 fill-sky-300" />
              <div className="text-left">
                <span className="text-[10px] font-bold uppercase block text-sky-300">
                  Gotinhas
                </span>
                <span className="text-base font-black text-sky-100">
                  {waterDrops}
                </span>
              </div>
            </div>

            {/* Nurture Tree Action */}
            <button
              type="button"
              onClick={handleNurture}
              className="py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-stone-950 text-xs font-black flex items-center gap-2 shadow-md transform active:scale-95 transition-all"
            >
              <TreePine className="w-4 h-4 text-emerald-950" />
              Regar Árvore (-5 💧)
            </button>

            {/* Print Certificate Action */}
            <button
              type="button"
              onClick={() => setIsCertificateOpen(true)}
              className="py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4 text-amber-300" />
              Certificado
            </button>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-stone-200 mb-1.5">
            <span className="font-semibold">
              Progresso para {nextLevel ? nextLevel.name : 'Nível Máximo Alcançado!'}
            </span>
            <span className="font-mono font-bold text-amber-300">
              {levelProgressPercent}%
            </span>
          </div>
          <div className="w-full h-3 bg-stone-900/60 rounded-full overflow-hidden border border-white/10 p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelProgressPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-300 shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Pending Welcome Reward Alert (if coming from Landing Page seed) */}
      {pendingWelcomeReward && !pendingWelcomeReward.claimed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-3xl bg-gradient-to-r from-amber-100 to-yellow-50 border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg text-stone-900"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center text-2xl shrink-0 shadow-md">
              🎁
            </div>
            <div>
              <h4 className="font-serif font-black text-stone-900 text-sm sm:text-base">
                Você tem uma Recompensa de Boas-Vindas da Landing Page!
              </h4>
              <p className="text-xs text-stone-700">
                Resgate agora suas <strong>+50 Sementes Douradas</strong> e{' '}
                <strong>+20 Gotinhas</strong> plantadas na página inicial!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={claimPendingWelcomeReward}
            className="py-2.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs flex items-center gap-2 shadow-md transform active:scale-95 transition-all whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Resgatar Minhas Sementes
          </button>
        </motion.div>
      )}

      {/* Navigation Switcher Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-stone-200/80 max-w-fit overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('ARVORE_VIDA')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'ARVORE_VIDA'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-stone-700 hover:text-stone-950'
          }`}
        >
          <TreePine className="w-4 h-4" />
          A Árvore da Vida
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('MURAL_MEDALHAS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'MURAL_MEDALHAS'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-stone-700 hover:text-stone-950'
          }`}
        >
          <Award className="w-4 h-4" />
          Medalhas ({unlockedBadgeIds.length}/{badges.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('JORNADA_NIVEIS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'JORNADA_NIVEIS'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-stone-700 hover:text-stone-950'
          }`}
        >
          <Sprout className="w-4 h-4" />
          Jornada dos Níveis
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('HORTA_COLETIVA')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'HORTA_COLETIVA'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-stone-700 hover:text-stone-950'
          }`}
        >
          <Users className="w-4 h-4" />
          Horta Coletiva da Turma
        </button>
      </div>

      {/* TAB 1: A ÁRVORE DA VIDA INTERATIVA */}
      {activeTab === 'ARVORE_VIDA' && (
        <div className="rounded-3xl bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-100 border-4 border-emerald-600/30 p-6 sm:p-8 shadow-xl relative overflow-hidden">
          {/* Header Controls for Tree */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative z-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Seu Ecossistema Vivo
              </span>
              <h3 className="font-serif text-2xl font-black text-stone-900">
                A Árvore da Vida de {childName}
              </h3>
              <p className="text-xs text-stone-600">
                Toque nos frutos, flores, abelhinhas e pássaros para ouvir
                curiosidades ecológicas!
              </p>
            </div>

            {treeInteractiveTip && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 rounded-2xl bg-white/95 border-2 border-emerald-500 shadow-md text-xs text-stone-800 flex items-center gap-2 max-w-sm"
              >
                <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="font-semibold italic leading-tight">
                  {treeInteractiveTip}
                </span>
              </motion.div>
            )}
          </div>

          {/* Interactive Tree Graphic Area */}
          <div className="relative w-full h-96 sm:h-[440px] rounded-3xl bg-gradient-to-b from-sky-200/60 via-emerald-100/40 to-amber-200/60 border border-emerald-300/40 flex items-end justify-center overflow-hidden shadow-inner">
            {/* Sun in sky */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
              className="absolute top-6 right-8 text-amber-400 drop-shadow-md cursor-pointer"
              onClick={() =>
                speakTip('O Sol fornece energia vital para as plantas crescerem fortes e verdes!')
              }
            >
              <Sun className="w-16 h-16" />
            </motion.div>

            {/* Cloud */}
            <div className="absolute top-10 left-12 text-white/80 drop-shadow-sm pointer-events-none">
              ☁️
            </div>

            {/* Butterflies fluttering */}
            {Array.from({ length: treeState.butterfliesCount }).map((_, i) => (
              <motion.div
                key={`butterfly-${i}`}
                animate={{
                  x: [0, (i % 2 === 0 ? 30 : -30), 0],
                  y: [0, -25, 0],
                  rotate: [0, 15, -15, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + i,
                  ease: 'easeInOut',
                }}
                onClick={() =>
                  speakTip(
                    'As borboletas bebem o néctar das flores e ajudam a espalhar o pólen!'
                  )
                }
                className="absolute text-2xl cursor-pointer select-none z-20"
                style={{
                  top: `${20 + i * 15}%`,
                  left: `${25 + i * 20}%`,
                }}
              >
                🦋
              </motion.div>
            ))}

            {/* Singing Birds */}
            {Array.from({ length: treeState.birdsCount }).map((_, i) => (
              <motion.div
                key={`bird-${i}`}
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.2 + i * 0.4 }}
                onClick={() =>
                  speakTip(
                    'Os passarinhos comem frutas e espalham sementes para novas florestas brotarem!'
                  )
                }
                className="absolute text-2xl cursor-pointer select-none z-20"
                style={{
                  top: `${30 + i * 12}%`,
                  right: `${20 + i * 15}%`,
                }}
              >
                🐦
              </motion.div>
            ))}

            {/* Beehive */}
            {treeState.beehiveActive && (
              <motion.div
                whileHover={{ scale: 1.15 }}
                onClick={() =>
                  speakTip(
                    'Colmeia ativa! As abelhas produzem mel puro e polinizam mais de 70% dos alimentos do planeta!'
                  )
                }
                className="absolute top-36 left-32 bg-amber-500 text-stone-950 p-2 rounded-2xl border-2 border-amber-300 shadow-lg text-xs font-black cursor-pointer z-20 flex items-center gap-1.5"
              >
                <span className="text-xl">🐝</span>
                <span>Colmeia Dourada</span>
              </motion.div>
            )}

            {/* Tree Canopy (Leaves & Blooms) */}
            <div className="relative w-80 sm:w-96 h-80 sm:h-96 flex items-center justify-center z-10">
              {/* Giant Foliage Balls */}
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-green-400 shadow-2xl opacity-95 border-4 border-emerald-400/50"
              />
              <div className="absolute -top-4 w-52 h-52 rounded-full bg-emerald-400/80 blur-xs" />
              <div className="absolute -left-6 top-16 w-48 h-48 rounded-full bg-teal-600/60 blur-xs" />

              {/* Dynamic Blooming Flowers on Tree */}
              {Array.from({ length: treeState.flowersCount }).map((_, i) => (
                <motion.button
                  key={`flower-${i}`}
                  type="button"
                  whileHover={{ scale: 1.3, rotate: 15 }}
                  onClick={() =>
                    speakTip(
                      'Flor perfumada! Quando a flor é polinizada pela abelha, ela se transforma em um fruto saboroso!'
                    )
                  }
                  className="absolute text-xl sm:text-2xl cursor-pointer select-none filter drop-shadow z-20"
                  style={{
                    top: `${20 + ((i * 37) % 55)}%`,
                    left: `${18 + ((i * 53) % 65)}%`,
                  }}
                >
                  🌸
                </motion.button>
              ))}

              {/* Dynamic Fruits on Tree */}
              {Array.from({ length: treeState.fruitsCount }).map((_, i) => (
                <motion.button
                  key={`fruit-${i}`}
                  type="button"
                  whileHover={{ scale: 1.35 }}
                  onClick={() =>
                    speakTip(
                      'Fruta madura da Vivilândia! Cheia de vitaminas para fortalecer o corpo da criança!'
                    )
                  }
                  className="absolute text-2xl sm:text-3xl cursor-pointer select-none filter drop-shadow z-20"
                  style={{
                    top: `${35 + ((i * 43) % 45)}%`,
                    left: `${25 + ((i * 31) % 55)}%`,
                  }}
                >
                  {i % 2 === 0 ? '🍎' : '🍊'}
                </motion.button>
              ))}

              {/* Tree Trunk Base */}
              <div className="absolute -bottom-10 w-20 sm:w-24 h-48 bg-gradient-to-b from-amber-800 to-amber-950 rounded-t-3xl border-x-4 border-amber-950 shadow-2xl flex flex-col items-center justify-end pb-3 text-amber-200 text-xs font-bold">
                <span className="text-[10px] text-amber-300">Tronco</span>
              </div>
            </div>

            {/* Earth & Grass Foreground */}
            <div className="w-full h-16 bg-gradient-to-t from-amber-950 via-emerald-950 to-emerald-800 border-t-4 border-emerald-600 z-10 flex items-center justify-between px-8 text-white text-xs font-bold">
              <span className="flex items-center gap-1.5 text-emerald-200">
                🌿 Solo Vivo ({treeState.soilRichness}% Fértil)
              </span>
              <span className="text-amber-200 font-normal">
                {treeState.leavesCount} Folhas · {treeState.flowersCount} Flores · {treeState.fruitsCount} Frutos
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MURAL DE MEDALHAS ECOLÓGICAS */}
      {activeTab === 'MURAL_MEDALHAS' && (
        <div className="space-y-4">
          {/* Category filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['TODAS', 'PLANTAR', 'COLHER', 'COZINHAR', 'ECOLOGIA_GERAL'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBadgeFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    badgeFilter === cat
                      ? 'bg-amber-400 text-stone-950 font-black shadow-sm'
                      : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                  }`}
                >
                  {cat === 'TODAS'
                    ? 'Todas as Medalhas'
                    : cat === 'PLANTAR'
                    ? '🌱 Plantar'
                    : cat === 'COLHER'
                    ? '🌻 Colher'
                    : cat === 'COZINHAR'
                    ? '🥗 Cozinhar'
                    : '🌍 Ecologia Geral'}
                </button>
              )
            )}
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredBadges.map((badge) => {
              const isUnlocked = unlockedBadgeIds.includes(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedBadge(badge)}
                  className={`p-5 rounded-3xl border-2 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    isUnlocked
                      ? 'bg-white border-amber-400 shadow-md'
                      : 'bg-stone-100/70 border-stone-200 opacity-75'
                  }`}
                >
                  {badge.tier === 'PAID' && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-black text-amber-900">
                      VIP
                    </div>
                  )}

                  <div className="space-y-3">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-stone-950 border border-white'
                          : 'bg-stone-200 text-stone-400'
                      }`}
                    >
                      {isUnlocked ? (
                        badge.iconName === 'seed' ? (
                          '🌰'
                        ) : badge.iconName === 'sprout' ? (
                          '🌱'
                        ) : badge.iconName === 'worm' ? (
                          '🪱'
                        ) : badge.iconName === 'leaf' ? (
                          '🍃'
                        ) : badge.iconName === 'water' ? (
                          '💧'
                        ) : badge.iconName === 'bee' ? (
                          '🐝'
                        ) : badge.iconName === 'chef' ? (
                          '👨‍🍳'
                        ) : (
                          '✨'
                        )
                      ) : (
                        <Lock className="w-6 h-6" />
                      )}
                    </div>

                    <div>
                      <h4 className="font-serif font-black text-base text-stone-900">
                        {badge.name}
                      </h4>
                      <p className="text-xs text-stone-600 line-clamp-2 mt-1">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between text-[11px] font-bold">
                    <span
                      className={
                        isUnlocked ? 'text-emerald-700' : 'text-stone-500'
                      }
                    >
                      {isUnlocked ? '✓ Conquistada' : 'Bloqueada'}
                    </span>
                    <span className="text-amber-800">
                      +{badge.rewardSeeds} ✨
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: JORNADA DOS NÍVEIS */}
      {activeTab === 'JORNADA_NIVEIS' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-stone-700">
            Cada atividade na Vivilândia concede <strong>Sementes Douradas</strong> e{' '}
            <strong>Gotinhas</strong>. Conforme seu XP sobe, você desbloqueia novos
            títulos ecológicos e novos elementos para a Árvore da Vida!
          </div>

          <div className="space-y-3">
            {GUARDIAN_LEVELS.map((lvl) => {
              const isCurrent = lvl.id === currentLevel.id;
              const isPast = lvl.id < currentLevel.id;
              return (
                <div
                  key={lvl.id}
                  className={`p-5 rounded-3xl border-2 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isCurrent
                      ? 'bg-amber-50/80 border-amber-400 shadow-md'
                      : isPast
                      ? 'bg-emerald-50/50 border-emerald-300'
                      : 'bg-white border-stone-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl font-black ${
                        isCurrent
                          ? 'bg-amber-400 text-stone-950 shadow-md'
                          : isPast
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-200 text-stone-500'
                      }`}
                    >
                      {lvl.id}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-black text-stone-900 text-base">
                          {lvl.name}
                        </h4>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 font-black text-[10px]">
                            Seu Nível Atual
                          </span>
                        )}
                        {isPast && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-950 font-bold text-[10px]">
                            ✓ Concluído
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 italic">
                        {lvl.title} · {lvl.minXp} a {lvl.maxXp === 9999 ? '∞' : lvl.maxXp} XP
                      </p>
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <span className="font-bold text-stone-700 block">
                      Benefícios Desbloqueados:
                    </span>
                    <ul className="text-stone-600 text-[11px] list-disc list-inside">
                      {lvl.unlockedPerks.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: HORTA COLETIVA DA TURMA (ESCOLA B2B) */}
      {activeTab === 'HORTA_COLETIVA' && (
        <div className="rounded-3xl bg-white border-2 border-stone-200 p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-600" />
                Painel do Professor & Sala de Aula
              </span>
              <h3 className="font-serif text-2xl font-black text-stone-900">
                {collectiveGarden.classroomName}
              </h3>
              <p className="text-xs text-stone-600">
                Soma de todas as sementes e gotinhas conquistadas pelos alunos da turma!
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                speakTip(
                  `A ${collectiveGarden.classroomName} já acumulou ${collectiveGarden.totalSeedsCollected} sementes douradas e está pertinho de bater a meta da composteira escolar!`
                );
              }}
              className="py-2.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              Projetar com Áudio na Sala
            </button>
          </div>

          {/* Collective Stats Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <span className="text-2xl font-black text-amber-900 block font-mono">
                {collectiveGarden.totalSeedsCollected}
              </span>
              <span className="text-xs font-bold text-amber-700">
                Sementes Coletivas
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
              <span className="text-2xl font-black text-sky-900 block font-mono">
                {collectiveGarden.totalWaterDrops}
              </span>
              <span className="text-xs font-bold text-sky-700">
                Gotinhas Economizadas
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="text-2xl font-black text-emerald-900 block font-mono">
                {collectiveGarden.plantedCropsCount}
              </span>
              <span className="text-xs font-bold text-emerald-700">
                Canteiros Plantados
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-center">
              <span className="text-2xl font-black text-orange-900 block font-mono">
                {collectiveGarden.harvestsCount}
              </span>
              <span className="text-xs font-bold text-orange-700">
                Colheitas Compartilhadas
              </span>
            </div>
          </div>

          {/* Community Goal Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white space-y-3 shadow-md">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-amber-300">
                🎯 Meta da Turma: {collectiveGarden.communityGoal.title}
              </span>
              <span className="font-mono font-black text-amber-200">
                {collectiveGarden.communityGoal.currentSeeds} /{' '}
                {collectiveGarden.communityGoal.targetSeeds} Sementes
              </span>
            </div>
            <div className="w-full h-3.5 bg-stone-900/60 rounded-full overflow-hidden p-0.5">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (collectiveGarden.communityGoal.currentSeeds /
                        collectiveGarden.communityGoal.targetSeeds) *
                        100
                    )
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-stone-200 italic">
              Recompensa Coletiva:{' '}
              {collectiveGarden.communityGoal.rewardDescription}
            </p>
          </div>
        </div>
      )}

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-sm w-full p-6 border-4 border-amber-400 shadow-2xl space-y-4 text-center text-stone-900"
          >
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-400 text-stone-950 flex items-center justify-center text-4xl shadow-md">
              {selectedBadge.iconName === 'seed'
                ? '🌰'
                : selectedBadge.iconName === 'sprout'
                ? '🌱'
                : selectedBadge.iconName === 'worm'
                ? '🪱'
                : selectedBadge.iconName === 'leaf'
                ? '🍃'
                : selectedBadge.iconName === 'water'
                ? '💧'
                : selectedBadge.iconName === 'bee'
                ? '🐝'
                : selectedBadge.iconName === 'chef'
                ? '👨‍🍳'
                : '✨'}
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                {selectedBadge.category}
              </span>
              <h3 className="font-serif text-2xl font-black">
                {selectedBadge.name}
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                {selectedBadge.description}
              </p>
            </div>

            {selectedBadge.pedagogicalSkill && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-left text-[11px] text-amber-950">
                <strong>Competência BNCC:</strong> {selectedBadge.pedagogicalSkill}
              </div>
            )}

            <div className="flex items-center justify-center gap-4 text-xs font-bold text-stone-700">
              <span>+{selectedBadge.rewardSeeds} Sementes ✨</span>
              <span>+{selectedBadge.rewardWaterDrops} Gotas 💧</span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs"
            >
              Fechar Detalhes
            </button>
          </motion.div>
        </div>
      )}

      {/* Official Certificate Modal */}
      {isCertificateOpen && (
        <CertificateModal
          childName={childName}
          levelNumber={currentLevel.id}
          levelTitle={currentLevel.name}
          onClose={() => setIsCertificateOpen(false)}
        />
      )}
    </div>
  );
}
