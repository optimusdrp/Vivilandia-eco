'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  BookOpen,
  Gamepad2,
  Package,
  Compass,
  Unlock,
  Lock,
  Check,
} from 'lucide-react';
import {
  AccessTier,
  BookPage,
  ContentCategory,
  ContentFormat,
  EducationalItem,
  PedagogicalPillar,
  PublicationStatus,
  TargetAudience,
} from '@/types/vivilandia';
import {
  mapFormatToCategory,
  UpsertItemInput,
} from '@/context/vivilandia-context';
import { BNCC_OFFICIAL_DESCRIPTORS } from '@/lib/pedagogical-kitchen-bncc-data';

interface PublicationFormModalProps {
  isOpen: boolean;
  editingItem: EducationalItem | null;
  onClose: () => void;
  onSave: (data: UpsertItemInput, editingId?: string) => void;
}

export function PublicationFormModal({
  isOpen,
  editingItem,
  onClose,
  onSave,
}: PublicationFormModalProps) {
  const [activeTab, setActiveTab] = useState<'geral' | 'acesso' | 'interativo'>(
    'geral'
  );

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [format, setFormat] = useState<ContentFormat>('INTERACTIVE_BOOK');
  const [targetAudience, setTargetAudience] = useState<TargetAudience>('CHILD');
  const [pillar, setPillar] = useState<PedagogicalPillar>('Plantar');
  const [ageRange, setAgeRange] = useState('3 a 6 anos');
  const [accessTier, setAccessTier] = useState<AccessTier>('gratuito');
  const [priceBRL, setPriceBRL] = useState<number>(0);
  const [stockQuantity, setStockQuantity] = useState<number>(50);
  const [publicationStatus, setPublicationStatus] =
    useState<PublicationStatus>('PUBLISHED');
  const [scientificTopic, setScientificTopic] = useState(
    'Biologia do Solo e Germinação'
  );
  const [durationOrPages, setDurationOrPages] = useState(
    '3 páginas interativas · Áudio incluso'
  );
  const [bnccInput, setBnccInput] = useState('EI02ET03, EI03ET03');
  const [visualPalette, setVisualPalette] =
    useState<EducationalItem['visualPalette']>('emerald');
  const [featured, setFeatured] = useState(true);

  // Interactive Book Pages State
  const [bookPages, setBookPages] = useState<BookPage[]>([
    {
      pageNumber: 1,
      title: 'Capítulo 1: Descoberta no Canteiro',
      storyText:
        'A pequena semente despertou com a chuva fresca da manhã e começou a esticar suas raízes pela terra fofinha.',
      scientificFact:
        'A absorção de água (embebição) reativa o metabolismo embrionário da semente.',
      interactionQuestion: 'O que ajudou a sementinha a acordar no solo?',
      interactionOptions: [
        'A água fresca da chuva',
        'Uma pedra de plástico',
        'O escuro da gaveta',
      ],
      correctOptionIndex: 0,
      visualTheme: 'soil',
    },
  ]);

  // Interactive Game Challenge State
  const [gamePrompt, setGamePrompt] = useState(
    'Escolha os elementos orgânicos amigos da composteira e do solo vivo!'
  );
  const [gameHint, setGameHint] = useState(
    'Cascas de frutas e folhas secas viram húmus rico em nutrientes.'
  );

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setSubtitle(editingItem.subtitle);
      setDescription(editingItem.description);
      setFormat(editingItem.format);
      setTargetAudience(editingItem.targetAudience);
      setPillar(editingItem.pillar);
      setAgeRange(editingItem.ageRange);
      setAccessTier(editingItem.accessTier);
      setPriceBRL(editingItem.priceBRL ?? editingItem.price ?? 0);
      setStockQuantity(editingItem.stockQuantity ?? 40);
      setPublicationStatus(editingItem.publicationStatus || 'PUBLISHED');
      setScientificTopic(editingItem.scientificTopic);
      setDurationOrPages(
        editingItem.durationOrPages || editingItem.durationOrSpecs
      );
      setBnccInput((editingItem.bnccCodes || ['EI03ET03']).join(', '));
      setVisualPalette(editingItem.visualPalette);
      setFeatured(editingItem.featured);

      if (editingItem.bookPages && editingItem.bookPages.length > 0) {
        setBookPages(editingItem.bookPages);
      }
      if (editingItem.gameChallenges && editingItem.gameChallenges.length > 0) {
        setGamePrompt(editingItem.gameChallenges[0].prompt);
        setGameHint(editingItem.gameChallenges[0].hint);
      }
    } else {
      setTitle('');
      setSubtitle('');
      setDescription('');
      setFormat('INTERACTIVE_BOOK');
      setTargetAudience('CHILD');
      setPillar('Plantar');
      setAgeRange('3 a 6 anos');
      setAccessTier('gratuito');
      setPriceBRL(0);
      setStockQuantity(50);
      setPublicationStatus('PUBLISHED');
      setScientificTopic('Biologia do Solo e Raízes');
      setDurationOrPages('3 páginas interativas · Áudio incluso');
      setBnccInput('EI02ET03, EI03ET03');
      setVisualPalette('amber');
      setFeatured(true);
    }
    setActiveTab('geral');
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const category: ContentCategory = mapFormatToCategory(
      format,
      targetAudience
    );

    const parsedBncc = bnccInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: UpsertItemInput = {
      title: title.trim(),
      subtitle:
        subtitle.trim() || 'Publicação autoral Plantar, Colher e Cozinhar',
      description: description.trim(),
      category,
      format,
      targetAudience,
      pillar,
      ageRange,
      accessTier,
      priceBRL: accessTier === 'gratuito' ? 0 : Number(priceBRL),
      stockQuantity: format === 'PHYSICAL' ? Number(stockQuantity) : undefined,
      publicationStatus,
      bnccCodes: parsedBncc,
      featured,
      author: 'Prof.ª Dra. Vivi Pretz',
      scientificTopic:
        scientificTopic.trim() || 'Educação Ambiental na Infância',
      durationOrPages: durationOrPages.trim() || 'Conteúdo Pedagógico',
      visualPalette,
      bookPages: format === 'INTERACTIVE_BOOK' ? bookPages : undefined,
      gameChallenges:
        format === 'INTERACTIVE_GAME'
          ? editingItem?.gameChallenges && editingItem.gameChallenges.length > 0
            ? [
                {
                  ...editingItem.gameChallenges[0],
                  prompt: gamePrompt,
                  hint: gameHint,
                },
                ...editingItem.gameChallenges.slice(1),
              ]
            : [
                {
                  id: `challenge-${Date.now()}`,
                  prompt: gamePrompt,
                  hint: gameHint,
                  targetCategory: 'compostavel',
                  items: [
                    {
                      id: 'item-1',
                      label: 'Cascas de Frutas e Folhas Secas',
                      category: 'compostavel',
                      explanation:
                        'Excelente! Decompõem e formam húmus nutritivo para a horta.',
                    },
                    {
                      id: 'item-2',
                      label: 'Embalagem Plástica Descartável',
                      category: 'nao_compostavel',
                      explanation:
                        'Plástico não deve ir para a composteira orgânica.',
                    },
                  ],
                },
              ]
          : undefined,
    };

    onSave(payload, editingItem?.id);
  };

  const handleAddBookPage = () => {
    setBookPages((prev) => [
      ...prev,
      {
        pageNumber: prev.length + 1,
        title: `Capítulo ${prev.length + 1}: Nova Descoberta`,
        storyText: 'Digite aqui o texto narrado desta página...',
        scientificFact: 'Nota científica da Dra. Vivi Pretz.',
        interactionQuestion: 'Pergunta interativa para a criança:',
        interactionOptions: [
          'Resposta correta da natureza',
          'Segunda alternativa',
          'Terceira alternativa',
        ],
        correctOptionIndex: 0,
        visualTheme: 'sprout',
      },
    ]);
  };

  const handleUpdateBookPage = (
    idx: number,
    updates: Partial<BookPage>
  ) => {
    setBookPages((prev) =>
      prev.map((page, i) => (i === idx ? { ...page, ...updates } : page))
    );
  };

  const handleRemoveBookPage = (idx: number) => {
    if (bookPages.length <= 1) return;
    setBookPages((prev) =>
      prev
        .filter((_, i) => i !== idx)
        .map((p, i) => ({ ...p, pageNumber: i + 1 }))
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl rounded-2xl bg-white border border-stone-200 shadow-xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Curadoria Científica · Prof.ª Dra. Vivi Pretz
            </p>
            <h3 className="text-lg font-bold text-stone-900">
              {editingItem
                ? `Editar Publicação: ${editingItem.title}`
                : 'Nova Publicação no Acervo Vivilândia'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-200 transition-colors"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Segmented Tabs */}
        <div className="px-6 pt-4 border-b border-stone-200 bg-white flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('geral')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'geral'
                ? 'border-emerald-800 text-emerald-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            1. Dados Pedagógicos & Formato
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('acesso')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'acesso'
                ? 'border-emerald-800 text-emerald-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            2. Regra de Acesso (Gratuito vs. Pago) & Preço
          </button>
          {(format === 'INTERACTIVE_BOOK' || format === 'INTERACTIVE_GAME') && (
            <button
              type="button"
              onClick={() => setActiveTab('interativo')}
              className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'interativo'
                  ? 'border-emerald-800 text-emerald-900'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              3. Roteiro Interativo (
              {format === 'INTERACTIVE_BOOK'
                ? `${bookPages.length} Páginas`
                : 'Desafio do Jogo'}
              )
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {activeTab === 'geral' && (
            <div className="space-y-4">
              {/* Format Selector Cards */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  Formato da Publicação
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      {
                        id: 'INTERACTIVE_BOOK',
                        label: 'Livro Interativo',
                        icon: BookOpen,
                      },
                      {
                        id: 'INTERACTIVE_GAME',
                        label: 'Jogo Educativo',
                        icon: Gamepad2,
                      },
                      {
                        id: 'DIGITAL',
                        label: 'Material Digital',
                        icon: Compass,
                      },
                      {
                        id: 'PHYSICAL',
                        label: 'Material Físico',
                        icon: Package,
                      },
                    ] as const
                  ).map((fmt) => {
                    const Icon = fmt.icon;
                    const selected = format === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setFormat(fmt.id)}
                        className={`p-3 rounded-xl border text-left transition-colors flex flex-col justify-between gap-2 ${
                          selected
                            ? 'bg-emerald-900 text-white border-emerald-950'
                            : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-xs font-bold whitespace-nowrap">
                          {fmt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Título da Publicação
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: O Segredo da Sementinha Dourada"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Subtítulo Resumo
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Ex: Livro interativo narrado sobre dormência, água e fototropismo"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Público-Alvo Principal
                  </label>
                  <select
                    value={targetAudience}
                    onChange={(e) =>
                      setTargetAudience(e.target.value as TargetAudience)
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
                    <option value="CHILD">Criança (Ambiente Vivilândia)</option>
                    <option value="PARENTS">Família / Pais (Loja & Guia)</option>
                    <option value="SCHOOL">Escola Parceira (Portal B2B)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Pilar Metodológico
                  </label>
                  <select
                    value={pillar}
                    onChange={(e) =>
                      setPillar(e.target.value as PedagogicalPillar)
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
                    <option value="Plantar">1. Plantar (Solo e Sementes)</option>
                    <option value="Colher">2. Colher (Ciclos e Estações)</option>
                    <option value="Cozinhar">
                      3. Cozinhar (Culinária e Nutrição)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Tópico Científico Agronômico
                  </label>
                  <input
                    type="text"
                    value={scientificTopic}
                    onChange={(e) => setScientificTopic(e.target.value)}
                    placeholder="Ex: Vermicompostagem e Microbiologia"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Faixa Etária Recomendada
                  </label>
                  <input
                    type="text"
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    placeholder="Ex: 3 a 6 anos"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-xs font-semibold text-stone-700">
                    Códigos e Campos de Experiência da BNCC (Educação Infantil)
                  </label>
                  <input
                    type="text"
                    value={bnccInput}
                    onChange={(e) => setBnccInput(e.target.value)}
                    placeholder="Ex: EI02ET03, EI03ET03, EI03CG04"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm font-mono"
                  />
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {BNCC_OFFICIAL_DESCRIPTORS.map((desc) => {
                      const isIncluded = bnccInput
                        .toUpperCase()
                        .includes(desc.code);
                      return (
                        <button
                          key={desc.code}
                          type="button"
                          title={`${desc.fieldLabel} — ${desc.description}`}
                          onClick={() => {
                            const currentCodes = bnccInput
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean);
                            const nextCodes = isIncluded
                              ? currentCodes.filter(
                                  (c) => c.toUpperCase() !== desc.code
                                )
                              : [...currentCodes, desc.code];
                            setBnccInput(nextCodes.join(', '));
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border transition-colors ${
                            isIncluded
                              ? 'bg-emerald-800 text-white border-emerald-900'
                              : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          {desc.code} ({desc.fieldCode})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Paleta Visual do Card
                  </label>
                  <select
                    value={visualPalette}
                    onChange={(e) =>
                      setVisualPalette(
                        e.target.value as EducationalItem['visualPalette']
                      )
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
                    <option value="emerald">Verde-Folha (Natureza)</option>
                    <option value="amber">Amarelo-Sol (Energia)</option>
                    <option value="terracotta">Terracota (Culinária)</option>
                    <option value="sky">Azul-Céu (Água e Clima)</option>
                    <option value="soil">Marrom-Terra (Solo Vivo)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Descrição Detalhada da Publicação
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Explique os objetivos pedagógicos e o que a criança, família ou escola encontrará neste material..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'acesso' && (
            <div className="space-y-6">
              {/* Dynamic Access Toggle Box */}
              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-emerald-800">
                      Regra de Negócio Central · Controle do Backoffice
                    </p>
                    <h4 className="text-base font-bold text-stone-900">
                      Definir Acesso: Gratuito (Livre) vs. Pago (Premium / Loja)
                    </h4>
                    <p className="text-xs text-stone-600 max-w-lg">
                      Itens marcados como <strong>Gratuitos</strong> ficam abertos para experimentação imediata na Vitrine e na Área da Criança. Itens <strong>Pagos</strong> exigem assinatura ativa ou compra avulsa.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setAccessTier('gratuito');
                        setPriceBRL(0);
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        accessTier === 'gratuito'
                          ? 'bg-emerald-800 text-white'
                          : 'bg-white border border-stone-300 text-stone-700'
                      }`}
                    >
                      <Unlock className="w-4 h-4" />
                      Gratuito (FREE)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccessTier('premium');
                        if (priceBRL === 0) setPriceBRL(29.9);
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        accessTier === 'premium'
                          ? 'bg-amber-600 text-white'
                          : 'bg-white border border-stone-300 text-stone-700'
                      }`}
                    >
                      <Lock className="w-4 h-4" />
                      Pago / Premium (PAID)
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Preço Avulso (R$)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    disabled={accessTier === 'gratuito'}
                    value={accessTier === 'gratuito' ? 0 : priceBRL}
                    onChange={(e) => setPriceBRL(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm font-mono tabular-nums disabled:bg-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Extensão / Especificação Técnica
                  </label>
                  <input
                    type="text"
                    value={durationOrPages}
                    onChange={(e) => setDurationOrPages(e.target.value)}
                    placeholder="Ex: Kit físico · 12 itens ou 4 páginas"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Status de Publicação
                  </label>
                  <select
                    value={publicationStatus}
                    onChange={(e) =>
                      setPublicationStatus(e.target.value as PublicationStatus)
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm bg-white"
                  >
                    <option value="PUBLISHED">Publicado na Vitrine</option>
                    <option value="DRAFT">Rascunho em Curadoria</option>
                    <option value="ARCHIVED">Arquivado</option>
                  </select>
                </div>

                {format === 'PHYSICAL' && (
                  <div className="sm:col-span-3 p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-amber-950">
                        Controle de Estoque Físico (Kits de Plantio / Tabuleiros / Livros Impressos)
                      </p>
                      <p className="text-xs text-stone-600">
                        Quantidade disponível para envio imediato no centro de distribuição:
                      </p>
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={stockQuantity}
                      onChange={(e) => setStockQuantity(Number(e.target.value))}
                      className="w-28 px-3 py-2 rounded-lg bg-white border border-amber-300 text-sm font-mono tabular-nums font-bold text-right"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'interativo' && format === 'INTERACTIVE_BOOK' && (
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-stone-600">
                  Configure as páginas narradas e perguntas de descoberta do livro:
                </p>
                <button
                  type="button"
                  onClick={handleAddBookPage}
                  className="px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar Página
                </button>
              </div>

              {bookPages.map((pg, idx) => (
                <div
                  key={pg.pageNumber}
                  className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900">
                      Página {pg.pageNumber}
                    </span>
                    {bookPages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveBookPage(idx)}
                        className="text-xs text-red-700 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remover
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={pg.title}
                      onChange={(e) =>
                        handleUpdateBookPage(idx, { title: e.target.value })
                      }
                      placeholder="Título da página"
                      className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={pg.scientificFact}
                      onChange={(e) =>
                        handleUpdateBookPage(idx, {
                          scientificFact: e.target.value,
                        })
                      }
                      placeholder="Nota científica da Dra. Vivi"
                      className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={pg.storyText}
                      onChange={(e) =>
                        handleUpdateBookPage(idx, { storyText: e.target.value })
                      }
                      placeholder="Texto da história (será lido em voz alta para a criança)"
                      className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                    />
                    <input
                      type="text"
                      value={pg.interactionQuestion}
                      onChange={(e) =>
                        handleUpdateBookPage(idx, {
                          interactionQuestion: e.target.value,
                        })
                      }
                      placeholder="Pergunta interativa para a criança"
                      className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'interativo' && format === 'INTERACTIVE_GAME' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Comando / Desafio Principal do Jogo
                </label>
                <input
                  type="text"
                  value={gamePrompt}
                  onChange={(e) => setGamePrompt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Dica Pedagógica da Dra. Vivi Pretz
                </label>
                <input
                  type="text"
                  value={gameHint}
                  onChange={(e) => setGameHint(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
            <span className="text-xs text-stone-500">
              Status selecionado:{' '}
              <strong
                className={
                  accessTier === 'gratuito'
                    ? 'text-emerald-800'
                    : 'text-amber-800'
                }
              >
                {accessTier === 'gratuito'
                  ? 'GRATUITO (Acesso Livre)'
                  : `PAGO / PREMIUM (R$ ${Number(priceBRL).toFixed(2).replace('.', ',')})`}
              </strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100 whitespace-nowrap shrink-0"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Check className="w-4 h-4" />
                {editingItem ? 'Salvar Alterações' : 'Publicar no Acervo'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
