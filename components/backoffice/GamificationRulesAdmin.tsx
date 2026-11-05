'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Sparkles,
  Droplets,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Save,
  RotateCcw,
  Lock,
  Layers,
  Sprout,
} from 'lucide-react';
import { useGamification } from '@/context/GamificationContext';
import {
  BadgeDefinition,
  BadgeCategory,
  GamificationRewardRule,
} from '@/types/gamification';

export function GamificationRulesAdmin() {
  const {
    rewardRules,
    badges,
    updateRewardRules,
    createOrUpdateBadge,
    deleteBadge,
  } = useGamification();

  const [activeTab, setActiveTab] = useState<'REGRAS' | 'MEDALHAS'>('REGRAS');
  const [localRules, setLocalRules] =
    useState<GamificationRewardRule[]>(rewardRules);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Badge Modal state
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState<BadgeDefinition | null>(null);
  const [badgeName, setBadgeName] = useState('');
  const [badgeDesc, setBadgeDesc] = useState('');
  const [badgeCategory, setBadgeCategory] = useState<BadgeCategory>('PLANTAR');
  const [badgeIcon, setBadgeIcon] = useState<BadgeDefinition['iconName']>('seed');
  const [badgeTier, setBadgeTier] = useState<'FREE' | 'PAID'>('FREE');
  const [badgeSeeds, setBadgeSeeds] = useState(40);
  const [badgeDrops, setBadgeDrops] = useState(20);
  const [badgeSkill, setBadgeSkill] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRuleChange = (
    id: string,
    field: 'rewardSeeds' | 'rewardWaterDrops',
    value: number
  ) => {
    setLocalRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleSaveRules = () => {
    updateRewardRules(localRules);
    showToast('Regras de recompensa salvas com sucesso no ecossistema!');
  };

  const handleOpenNewBadgeModal = () => {
    setEditingBadge(null);
    setBadgeName('');
    setBadgeDesc('');
    setBadgeCategory('PLANTAR');
    setBadgeIcon('seed');
    setBadgeTier('FREE');
    setBadgeSeeds(50);
    setBadgeDrops(25);
    setBadgeSkill('Compreensão dos ecossistemas e solo fértil (BNCC)');
    setIsBadgeModalOpen(true);
  };

  const handleOpenEditBadge = (badge: BadgeDefinition) => {
    setEditingBadge(badge);
    setBadgeName(badge.name);
    setBadgeDesc(badge.description);
    setBadgeCategory(badge.category);
    setBadgeIcon(badge.iconName);
    setBadgeTier(badge.tier);
    setBadgeSeeds(badge.rewardSeeds);
    setBadgeDrops(badge.rewardWaterDrops);
    setBadgeSkill(badge.pedagogicalSkill || '');
    setIsBadgeModalOpen(true);
  };

  const handleSaveBadge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeName.trim() || !badgeDesc.trim()) return;

    const newBadge: BadgeDefinition = {
      id: editingBadge ? editingBadge.id : `badge-${Date.now()}`,
      name: badgeName.trim(),
      description: badgeDesc.trim(),
      category: badgeCategory,
      iconName: badgeIcon,
      tier: badgeTier,
      rewardSeeds: Number(badgeSeeds),
      rewardWaterDrops: Number(badgeDrops),
      pedagogicalSkill: badgeSkill.trim(),
    };

    createOrUpdateBadge(newBadge);
    setIsBadgeModalOpen(false);
    showToast(
      editingBadge
        ? 'Medalha atualizada com sucesso!'
        : 'Nova medalha criada com sucesso!'
    );
  };

  const handleDeleteBadge = (id: string) => {
    if (confirm('Tem certeza que deseja remover esta medalha?')) {
      deleteBadge(id);
      showToast('Medalha excluída.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-emerald-800 text-white font-bold text-xs flex items-center gap-2 shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          {toastMessage}
        </motion.div>
      )}

      {/* Header & Sub-navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Configuração Pedagógica & SaaS
          </span>
          <h2 className="font-serif text-2xl font-black text-stone-900">
            Regras de Gamificação & Medalhas Ecológicas
          </h2>
          <p className="text-xs text-stone-600">
            Defina as recompensas em sementes e gotinhas, crie insígnias e
            configure exclusividades para planos Free vs. Assinantes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex p-1 rounded-xl bg-stone-200">
            <button
              type="button"
              onClick={() => setActiveTab('REGRAS')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'REGRAS'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600'
              }`}
            >
              Regras de Pontuação
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('MEDALHAS')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'MEDALHAS'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600'
              }`}
            >
              Gerenciar Medalhas ({badges.length})
            </button>
          </div>

          {activeTab === 'MEDALHAS' && (
            <button
              type="button"
              onClick={handleOpenNewBadgeModal}
              className="py-2 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nova Medalha
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: REGRAS DE PONTUAÇÃO */}
      {activeTab === 'REGRAS' && (
        <div className="rounded-3xl bg-white border border-stone-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-black text-stone-900 text-base">
              Tabela de Recompensas por Ação da Criança
            </h3>
            <button
              type="button"
              onClick={handleSaveRules}
              className="py-2 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Save className="w-4 h-4" />
              Salvar Alterações
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {localRules.map((rule) => (
              <div
                key={rule.id}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">
                    {rule.title}
                  </h4>
                  <p className="text-xs text-stone-600">{rule.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-200">
                  <div>
                    <label className="text-[11px] font-bold text-amber-800 block mb-1">
                      Sementes Douradas ✨
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={rule.rewardSeeds}
                      onChange={(e) =>
                        handleRuleChange(
                          rule.id,
                          'rewardSeeds',
                          Number(e.target.value)
                        )
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-mono font-bold focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-sky-800 block mb-1">
                      Gotinhas de Água 💧
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={rule.rewardWaterDrops}
                      onChange={(e) =>
                        handleRuleChange(
                          rule.id,
                          'rewardWaterDrops',
                          Number(e.target.value)
                        )
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-mono font-bold focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: GERENCIAMENTO DE MEDALHAS */}
      {activeTab === 'MEDALHAS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className="p-5 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-col justify-between space-y-4 relative"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-2xl">
                    {b.iconName === 'seed'
                      ? '🌰'
                      : b.iconName === 'sprout'
                      ? '🌱'
                      : b.iconName === 'worm'
                      ? '🪱'
                      : b.iconName === 'leaf'
                      ? '🍃'
                      : b.iconName === 'water'
                      ? '💧'
                      : b.iconName === 'bee'
                      ? '🐝'
                      : b.iconName === 'chef'
                      ? '👨‍🍳'
                      : '✨'}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                      {b.category}
                    </span>
                    <h4 className="font-serif font-black text-stone-900 text-base">
                      {b.name}
                    </h4>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                    b.tier === 'PAID'
                      ? 'bg-amber-100 border border-amber-300 text-amber-950'
                      : 'bg-emerald-100 border border-emerald-300 text-emerald-950'
                  }`}
                >
                  {b.tier === 'PAID' ? 'Exclusiva Assinantes' : 'Plano Grátis'}
                </span>
              </div>

              <p className="text-xs text-stone-600">{b.description}</p>

              {b.pedagogicalSkill && (
                <div className="text-[10px] text-stone-500 italic bg-stone-50 p-2 rounded-xl border border-stone-200">
                  BNCC: {b.pedagogicalSkill}
                </div>
              )}

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <span>+{b.rewardSeeds} ✨</span>
                  <span>+{b.rewardWaterDrops} 💧</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEditBadge(b)}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-emerald-800 hover:bg-stone-100"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBadge(b.id)}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-rose-700 hover:bg-stone-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT BADGE MODAL */}
      {isBadgeModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 text-stone-900 border-2 border-stone-200"
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-serif font-black text-xl text-stone-900">
                {editingBadge ? 'Editar Medalha' : 'Criar Nova Medalha'}
              </h3>
              <button
                type="button"
                onClick={() => setIsBadgeModalOpen(false)}
                className="text-stone-500 hover:text-stone-800 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveBadge} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  Nome da Medalha
                </label>
                <input
                  type="text"
                  required
                  value={badgeName}
                  onChange={(e) => setBadgeName(e.target.value)}
                  placeholder="Ex: Mestre da Compostagem"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  Descrição / Critério de Desbloqueio
                </label>
                <textarea
                  rows={2}
                  required
                  value={badgeDesc}
                  onChange={(e) => setBadgeDesc(e.target.value)}
                  placeholder="Ex: Descobriu o papel vital das minhocas e fez um composto orgânico."
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    Categoria
                  </label>
                  <select
                    value={badgeCategory}
                    onChange={(e) =>
                      setBadgeCategory(e.target.value as BadgeCategory)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  >
                    <option value="PLANTAR">🌱 Plantar</option>
                    <option value="COLHER">🌻 Colher</option>
                    <option value="COZINHAR">🥗 Cozinhar</option>
                    <option value="ECOLOGIA_GERAL">🌍 Ecologia Geral</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    Plano de Acesso
                  </label>
                  <select
                    value={badgeTier}
                    onChange={(e) =>
                      setBadgeTier(e.target.value as 'FREE' | 'PAID')
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  >
                    <option value="FREE">Gratuito (Todos os Alunos)</option>
                    <option value="PAID">Exclusivo Assinantes (VIP)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    Ícone
                  </label>
                  <select
                    value={badgeIcon}
                    onChange={(e) =>
                      setBadgeIcon(
                        e.target.value as BadgeDefinition['iconName']
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  >
                    <option value="seed">🌰 Semente</option>
                    <option value="sprout">🌱 Broto</option>
                    <option value="worm">🪱 Minhoca</option>
                    <option value="leaf">🍃 Folha</option>
                    <option value="water">💧 Água</option>
                    <option value="bee">🐝 Abelha</option>
                    <option value="chef">👨‍🍳 Chef</option>
                    <option value="sparkles">✨ Magia</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-800 block mb-1">
                    Recompensa ✨
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={badgeSeeds}
                    onChange={(e) => setBadgeSeeds(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-sky-800 block mb-1">
                    Recompensa 💧
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={badgeDrops}
                    onChange={(e) => setBadgeDrops(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  Competência Pedagógica / BNCC
                </label>
                <input
                  type="text"
                  value={badgeSkill}
                  onChange={(e) => setBadgeSkill(e.target.value)}
                  placeholder="Ex: EI03ET03 - Relações ecológicas e preservação"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="pt-3 border-t border-stone-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBadgeModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 font-bold text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md"
                >
                  Salvar Medalha
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
