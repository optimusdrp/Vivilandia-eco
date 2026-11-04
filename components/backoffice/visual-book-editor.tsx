'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Trash2,
  Save,
  Play,
  Volume2,
  VolumeX,
  Lock,
  Unlock,
  Sparkles,
  Crosshair,
  GitBranch,
  BookOpen,
  CheckCircle2,
  Bug,
  CloudRain,
  Sun,
  Sprout,
  Droplets,
  Flower2,
  Recycle,
  Utensils,
  Gamepad2,
  Award,
  Eye,
  Sliders,
} from 'lucide-react';
import {
  BookPageNode,
  ChoiceOption,
  HotspotIconName,
  InteractiveBook,
  InteractiveHotspot,
  SceneIllustrationTheme,
  SoundEffectType,
} from '@/types/interactive-engine';
import { AccessType, PedagogicalPillar } from '@/types/vivilandia';
import { useVivilandia } from '@/context/vivilandia-context';
import { useVivilandiaAudio } from '@/hooks/useVivilandiaAudio';
import { VIVILANDIA_STICKER_ALBUM_CATALOG } from '@/lib/child-persistence-db';
import { InteractiveBookReader } from '@/components/crianca/InteractiveBookReader';

interface VisualBookEditorProps {
  initialBookId?: string;
  onNotify?: (message: string) => void;
}

const SCENE_THEMES: {
  id: SceneIllustrationTheme;
  label: string;
  previewClasses: string;
}[] = [
  {
    id: 'garden_morning',
    label: 'Manhã Ensolarada no Jardim',
    previewClasses:
      'bg-gradient-to-b from-sky-200 via-emerald-100 to-emerald-300 border-emerald-500',
  },
  {
    id: 'dry_patch',
    label: 'Canteiro de Terra Seca',
    previewClasses:
      'bg-gradient-to-b from-amber-100 via-orange-100 to-amber-300 border-amber-500',
  },
  {
    id: 'underground_soil',
    label: 'Solo Subterrâneo das Minhocas',
    previewClasses:
      'bg-gradient-to-b from-amber-200 via-amber-700/30 to-stone-800 border-amber-700',
  },
  {
    id: 'rain_sprout',
    label: 'Chuva Fresca e Germinação',
    previewClasses:
      'bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200 border-sky-500',
  },
  {
    id: 'sunny_harvest',
    label: 'Horta Florida e Colheita',
    previewClasses:
      'bg-gradient-to-b from-amber-200 via-emerald-100 to-emerald-300 border-amber-500',
  },
  {
    id: 'vivi_kitchen',
    label: 'Cozinha Experimental da Dra. Vivi',
    previewClasses:
      'bg-gradient-to-b from-orange-100 via-amber-50 to-emerald-100 border-orange-400',
  },
];

const HOTSPOT_ICONS: { id: HotspotIconName; label: string }[] = [
  { id: 'seed', label: 'Semente / Broto' },
  { id: 'sun', label: 'Sol Brilhante' },
  { id: 'cloud_rain', label: 'Nuvem de Chuva' },
  { id: 'watering_can', label: 'Gotas / Regador' },
  { id: 'worm', label: 'Minhoca do Solo' },
  { id: 'bee', label: 'Abelha Polinizadora' },
  { id: 'carrot', label: 'Cenoura / Raiz' },
  { id: 'tomato', label: 'Flor / Tomate' },
  { id: 'compost', label: 'Composteira / Reciclagem' },
  { id: 'chef_hat', label: 'Culinária / Chef' },
];

const SOUND_EFFECTS: { id: SoundEffectType; label: string }[] = [
  { id: 'magic', label: 'Brilho Mágico' },
  { id: 'water', label: 'Gotas de Água' },
  { id: 'sprout', label: 'Brotinho Crescendo' },
  { id: 'success', label: 'Acorde de Sucesso' },
  { id: 'fanfare', label: 'Fanfarra de Troféu' },
  { id: 'error', label: 'Alerta Suave' },
];

export function VisualBookEditor({
  initialBookId,
  onNotify,
}: VisualBookEditorProps) {
  const {
    interactiveBooks,
    upsertInteractiveBook,
    toggleInteractiveBookAccess,
  } = useVivilandia();
  const { speak, stop, playSound, isSpeaking } = useVivilandiaAudio();

  const [selectedBookId, setSelectedBookId] = useState<string>(
    initialBookId || interactiveBooks[0]?.id || ''
  );
  const [draftBook, setDraftBook] = useState<InteractiveBook>(() => {
    const found = interactiveBooks.find((b) => b.id === initialBookId);
    return found || interactiveBooks[0];
  });

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    () => draftBook?.nodes[0]?.id || ''
  );
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    null
  );
  const [inspectorTab, setInspectorTab] = useState<'hotspots' | 'choices'>(
    'hotspots'
  );
  const [clickCanvasMode, setClickCanvasMode] = useState<
    'move-selected' | 'create-new'
  >('move-selected');
  const [previewMode, setPreviewMode] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);

  // Sincroniza quando a gestora troca de livro no seletor superior
  useEffect(() => {
    const found = interactiveBooks.find((b) => b.id === selectedBookId);
    if (found) {
      setDraftBook(JSON.parse(JSON.stringify(found)) as InteractiveBook);
      setSelectedNodeId(found.nodes[0]?.id || '');
      setSelectedHotspotId(found.nodes[0]?.hotspots?.[0]?.id || null);
    }
  }, [selectedBookId]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentNode: BookPageNode =
    draftBook.nodes.find((n) => n.id === selectedNodeId) || draftBook.nodes[0];

  const currentHotspots = currentNode?.hotspots || [];
  const currentChoices = currentNode?.choices || [];
  const activeHotspot =
    currentHotspots.find((h) => h.id === selectedHotspotId) ||
    currentHotspots[0] ||
    null;

  const renderIcon = (iconName: HotspotIconName, className = 'w-5 h-5') => {
    switch (iconName) {
      case 'worm':
      case 'bee':
        return <Bug className={className} />;
      case 'cloud_rain':
        return <CloudRain className={className} />;
      case 'sun':
        return <Sun className={className} />;
      case 'seed':
      case 'carrot':
        return <Sprout className={className} />;
      case 'watering_can':
        return <Droplets className={className} />;
      case 'tomato':
        return <Flower2 className={className} />;
      case 'compost':
        return <Recycle className={className} />;
      case 'chef_hat':
        return <Utensils className={className} />;
    }
  };

  const updateCurrentNode = (
    updater: (node: BookPageNode) => BookPageNode
  ) => {
    setDraftBook((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === currentNode.id ? updater(n) : n
      ),
    }));
  };

  // Criar um novo livro interativo do zero
  const handleCreateNewBook = () => {
    const newId = `livro-interativo-${Date.now()}`;
    const firstNodeId = `node-${Date.now()}-1`;
    const secondNodeId = `node-${Date.now()}-2`;

    const newBook: InteractiveBook = {
      id: newId,
      title: 'Nova História na Horta da Vivilândia',
      subtitle: 'Aventura interativa criada no Editor Visual da Gestora',
      ageRange: '3 a 6 anos',
      environmentalTheme: 'Educação Ambiental, Solo e Alimentação Saudável',
      pillar: 'Plantar',
      accessType: 'FREE',
      coverPalette: 'emerald',
      author: 'Prof.ª Dra. Vivi Pretz',
      initialNodeId: firstNodeId,
      nodes: [
        {
          id: firstNodeId,
          pageNumber: 1,
          title: 'Descobrindo o Canteiro Mágico',
          illustrationTheme: 'garden_morning',
          narrationText:
            'Bem-vindos ao jardim da Vivilândia! Hoje vamos plantar uma semente especial e observar como a natureza trabalha.',
          scientificCuriosity:
            'O solo saudável possui água, ar, minerais e matéria orgânica que alimentam as raízes.',
          hotspots: [
            {
              id: `hs-${Date.now()}-1`,
              label: 'Sementinha Viva',
              iconName: 'seed',
              position: { x: 35, y: 60 },
              spokenFact:
                'Toque em mim! Eu sou uma semente pronta para germinar!',
              soundEffect: 'magic',
              rewardSeeds: 10,
            },
          ],
          choices: [
            {
              id: `ch-${Date.now()}-1`,
              label: 'Regar com Água Fresca',
              subtitle: 'Ajudar a semente a despertar na terra fofinha',
              iconName: 'watering_can',
              spokenPrompt: 'Regar a semente com água fresca!',
              targetPageId: secondNodeId,
              isCorrectEcologicalChoice: true,
              feedbackMessage:
                'Muito bem! A água fresca despertou o brotinho verde!',
              rewardSeeds: 15,
            },
          ],
        },
        {
          id: secondNodeId,
          pageNumber: 2,
          title: 'A Grande Colheita Colorida',
          illustrationTheme: 'sunny_harvest',
          narrationText:
            'Com água limpa e luz do Sol, nossa plantinha cresceu forte e saudável! Parabéns por cuidar da natureza!',
          scientificCuriosity:
            'Através da fotossíntese, as folhas verdes usam a luz solar para produzir energia!',
          isEndingNode: true,
          hotspots: [
            {
              id: `hs-${Date.now()}-2`,
              label: 'Sol Dourado',
              iconName: 'sun',
              position: { x: 72, y: 28 },
              spokenFact:
                'A luz do Sol ilumina toda a horta da Vivilândia!',
              soundEffect: 'fanfare',
              rewardSeeds: 15,
            },
          ],
        },
      ],
    };

    upsertInteractiveBook(newBook);
    setSelectedBookId(newBook.id);
    setDraftBook(newBook);
    setSelectedNodeId(firstNodeId);
    if (onNotify) {
      onNotify(
        `Novo livro interativo "${newBook.title}" criado! Personalize as páginas, hotspots e escolhas abaixo.`
      );
    }
  };

  // Adicionar nova página ao livro atual
  const handleAddPageNode = () => {
    const nextPageNumber = draftBook.nodes.length + 1;
    const newNodeId = `node-pag-${nextPageNumber}-${Date.now().toString().slice(-4)}`;

    const newNode: BookPageNode = {
      id: newNodeId,
      pageNumber: nextPageNumber,
      title: `Página ${nextPageNumber}: Nova Descoberta na Natureza`,
      illustrationTheme: 'rain_sprout',
      narrationText:
        'Digite aqui o texto que será narrado em voz alta para a criança quando ela abrir esta página da história...',
      scientificCuriosity:
        'Curiosidade científica da Prof.ª Dra. Vivi Pretz para enriquecer a página.',
      hotspots: [
        {
          id: `hs-${Date.now()}`,
          label: 'Elemento Brilhante',
          iconName: 'sprout' as HotspotIconName,
          position: { x: 50, y: 55 },
          spokenFact:
            'Fala educativa curta quando a criança tocar neste elemento!',
          soundEffect: 'magic',
          rewardSeeds: 10,
        },
      ],
      choices: [],
      isEndingNode: false,
    };

    // corrige ícone válido
    newNode.hotspots![0].iconName = 'seed';

    setDraftBook((prev) => {
      const updatedNodes = prev.nodes.map((node, idx) => {
        if (idx === prev.nodes.length - 1 && !node.nextPageId) {
          return { ...node, nextPageId: newNodeId, isEndingNode: false };
        }
        return node;
      });
      return {
        ...prev,
        nodes: [...updatedNodes, newNode],
      };
    });

    setSelectedNodeId(newNodeId);
    setSelectedHotspotId(newNode.hotspots![0].id);
  };

  const handleDeleteCurrentPage = () => {
    if (draftBook.nodes.length <= 1) return;
    const remaining = draftBook.nodes
      .filter((n) => n.id !== currentNode.id)
      .map((n, index) => ({
        ...n,
        pageNumber: index + 1,
      }));

    setDraftBook((prev) => ({
      ...prev,
      initialNodeId: remaining[0].id,
      nodes: remaining,
    }));
    setSelectedNodeId(remaining[0].id);
  };

  // Clique direto no Canvas Ilustrado para posicionar ou criar Hotspot
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const x = Math.max(10, Math.min(90, Math.round(rawX)));
    const y = Math.max(15, Math.min(85, Math.round(rawY)));

    if (clickCanvasMode === 'create-new' || !activeHotspot) {
      const newHotspot: InteractiveHotspot = {
        id: `hs-${Date.now()}`,
        label: `Segredo ${currentHotspots.length + 1}`,
        iconName: 'seed',
        position: { x, y },
        spokenFact:
          'Olha que legal! Você descobriu um segredo da natureza nesta cena!',
        soundEffect: 'magic',
        rewardSeeds: 10,
      };
      updateCurrentNode((node) => ({
        ...node,
        hotspots: [...(node.hotspots || []), newHotspot],
      }));
      setSelectedHotspotId(newHotspot.id);
      setInspectorTab('hotspots');
      setClickCanvasMode('move-selected');
      playSound('magic');
    } else {
      updateCurrentNode((node) => ({
        ...node,
        hotspots: (node.hotspots || []).map((h) =>
          h.id === activeHotspot.id ? { ...h, position: { x, y } } : h
        ),
      }));
      playSound('sprout');
    }
  };

  const handleAddHotspotButton = () => {
    const newHotspot: InteractiveHotspot = {
      id: `hs-${Date.now()}`,
      label: `Elemento ${currentHotspots.length + 1}`,
      iconName: 'sun',
      position: { x: 50, y: 50 },
      spokenFact:
        'Explique aqui de forma lúdica o papel deste elemento na natureza!',
      soundEffect: 'magic',
      rewardSeeds: 10,
    };
    updateCurrentNode((node) => ({
      ...node,
      hotspots: [...(node.hotspots || []), newHotspot],
    }));
    setSelectedHotspotId(newHotspot.id);
    setInspectorTab('hotspots');
  };

  const handleUpdateHotspot = (
    hotspotId: string,
    updates: Partial<InteractiveHotspot>
  ) => {
    updateCurrentNode((node) => ({
      ...node,
      hotspots: (node.hotspots || []).map((h) =>
        h.id === hotspotId ? { ...h, ...updates } : h
      ),
    }));
  };

  const handleDeleteHotspot = (hotspotId: string) => {
    updateCurrentNode((node) => ({
      ...node,
      hotspots: (node.hotspots || []).filter((h) => h.id !== hotspotId),
    }));
    setSelectedHotspotId(null);
  };

  // Adicionar Botão de Escolha Ramificada (ChoiceOption)
  const handleAddBranchingChoice = () => {
    const defaultTarget =
      draftBook.nodes.find((n) => n.pageNumber === currentNode.pageNumber + 1)
        ?.id || currentNode.id;

    const newChoice: ChoiceOption = {
      id: `choice-${Date.now()}`,
      label: 'Nova Escolha da Criança',
      subtitle: 'Descrição curta da ação ecológica',
      iconName: 'watering_can',
      spokenPrompt: 'Nova escolha da criança!',
      targetPageId: defaultTarget,
      isCorrectEcologicalChoice: true,
      feedbackMessage:
        'Muito bem! Essa atitude ajuda a natureza a crescer saudável!',
      rewardSeeds: 15,
    };

    updateCurrentNode((node) => ({
      ...node,
      choices: [...(node.choices || []), newChoice],
    }));
    setInspectorTab('choices');
  };

  const handleUpdateChoice = (
    choiceId: string,
    updates: Partial<ChoiceOption>
  ) => {
    updateCurrentNode((node) => ({
      ...node,
      choices: (node.choices || []).map((c) =>
        c.id === choiceId ? { ...c, ...updates } : c
      ),
    }));
  };

  const handleDeleteChoice = (choiceId: string) => {
    updateCurrentNode((node) => ({
      ...node,
      choices: (node.choices || []).filter((c) => c.id !== choiceId),
    }));
  };

  const handleSaveBookChanges = () => {
    upsertInteractiveBook(draftBook);
    playSound('success');
    if (onNotify) {
      onNotify(
        `Livro interativo "${draftBook.title}" salvo e publicado! Todas as ${draftBook.nodes.length} páginas, hotspots, escolhas ramificadas e regra (${
          draftBook.accessType === 'FREE' ? 'GRATUITO' : 'PAGO / PREMIUM'
        }) já estão ativos na Área da Criança.`
      );
    }
  };

  const handleToggleDraftAccessType = () => {
    const nextAccess: AccessType =
      draftBook.accessType === 'FREE' ? 'PAID' : 'FREE';
    const updated = { ...draftBook, accessType: nextAccess };
    setDraftBook(updated);
    upsertInteractiveBook(updated);
    toggleInteractiveBookAccess(draftBook.id);
    if (onNotify) {
      onNotify(
        `Acesso do livro "${draftBook.title}" alterado dinamicamente para ${
          nextAccess === 'FREE'
            ? 'GRATUITO (Liberado na Área da Criança)'
            : 'PAGO / PREMIUM (Protegido por Parental Gate 7x3=21)'
        }.`
      );
    }
  };

  const currentThemeConfig =
    SCENE_THEMES.find((t) => t.id === currentNode.illustrationTheme) ||
    SCENE_THEMES[0];

  return (
    <div className="space-y-6">
      {/* Barra Superior do Estúdio: Seleção de Livro, Toggle FREE/PAID, Preview e Salvar */}
      <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-900 text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <label
              htmlFor="studio-book-selector"
              className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500"
            >
              Livro Interativo em Edição
            </label>
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <select
                id="studio-book-selector"
                value={draftBook.id}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-300 text-sm font-bold text-stone-900 focus:outline-none focus:border-emerald-700"
              >
                {interactiveBooks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.accessType === 'FREE' ? 'GRATUITO' : 'PAGO'})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleCreateNewBook}
                className="px-3 py-1.5 rounded-lg border border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Criar Novo Livro
              </button>
            </div>
          </div>
        </div>

        {/* Ações Rápidas: Toggle Gratuito/Pago + Alternar Preview + Salvar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Toggle Rápido FREE vs PAID */}
          <button
            type="button"
            onClick={handleToggleDraftAccessType}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors whitespace-nowrap shrink-0 ${
              draftBook.accessType === 'FREE'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100'
            }`}
          >
            {draftBook.accessType === 'FREE' ? (
              <>
                <Unlock className="w-4 h-4 text-emerald-700" />
                Acesso: GRATUITO (Clique p/ tornar Pago)
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-amber-700" />
                Acesso: PAGO / PREMIUM (Clique p/ tornar Gratuito)
              </>
            )}
          </button>

          {/* Alternar entre Editor Visual e Simulador Infantil Ao Vivo */}
          <button
            type="button"
            onClick={() => {
              stop();
              setPreviewMode((prev) => !prev);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 ${
              previewMode
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
            }`}
          >
            {previewMode ? (
              <>
                <Sliders className="w-4 h-4" />
                Voltar ao Editor Visual
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-emerald-700" />
                Testar Livro no Motor Ao Vivo
              </>
            )}
          </button>

          {/* Botão Salvar e Publicar */}
          <button
            type="button"
            onClick={handleSaveBookChanges}
            className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors whitespace-nowrap shrink-0"
          >
            <Save className="w-4 h-4" />
            Salvar Alterações no Livro
          </button>
        </div>
      </div>

      {/* MODO PREVIEW AO VIVO NO MOTOR DA CRIANÇA */}
      {previewMode ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-amber-950">
              <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                <strong>Modo de Teste Interativo Ao Vivo:</strong> Você está
                interagindo exatamente como a criança verá na Área da Criança
                (incluindo voz pt-BR, hotspots e escolhas ramificadas).
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPreviewMode(false)}
              className="px-3 py-1.5 rounded-lg bg-amber-900 text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              Fechar Simulador
            </button>
          </div>
          <InteractiveBookReader book={draftBook} />
        </div>
      ) : (
        <>
          {/* Faixa de Metadados Gerais do Livro */}
          <div className="p-5 rounded-2xl bg-white border border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                Título do Livro Interativo
              </label>
              <input
                type="text"
                value={draftBook.title}
                onChange={(e) =>
                  setDraftBook((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-bold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                Tema Ambiental / Científico
              </label>
              <input
                type="text"
                value={draftBook.environmentalTheme}
                onChange={(e) =>
                  setDraftBook((prev) => ({
                    ...prev,
                    environmentalTheme: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-medium text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                Pilar Pedagógico
              </label>
              <select
                value={draftBook.pillar}
                onChange={(e) =>
                  setDraftBook((prev) => ({
                    ...prev,
                    pillar: e.target.value as PedagogicalPillar,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
              >
                <option value="Plantar">Pilar 1: Plantar</option>
                <option value="Colher">Pilar 2: Colher</option>
                <option value="Cozinhar">Pilar 3: Cozinhar</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-500 mb-1">
                Faixa Etária Indicada
              </label>
              <input
                type="text"
                value={draftBook.ageRange}
                onChange={(e) =>
                  setDraftBook((prev) => ({
                    ...prev,
                    ageRange: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-medium text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>

          {/* Barra de Páginas / Nós da História (Timeline Visual) */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-900">
                  Mapa de Páginas / Nós da História ({draftBook.nodes.length})
                </span>
                <span className="text-[11px] text-stone-500">
                  Selecione uma página para editar a narração, os hotspots na
                  cena e as escolhas ramificadas
                </span>
              </div>

              <div className="flex items-center gap-2">
                {draftBook.nodes.length > 1 && (
                  <button
                    type="button"
                    onClick={handleDeleteCurrentPage}
                    className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Excluir Página Atual
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleAddPageNode}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar Nova Página
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {draftBook.nodes.map((node) => {
                const isSelected = node.id === currentNode.id;
                const hotspotsCount = node.hotspots?.length || 0;
                const choicesCount = node.choices?.length || 0;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setSelectedNodeId(node.id);
                      setSelectedHotspotId(node.hotspots?.[0]?.id || null);
                    }}
                    className={`p-3 rounded-xl border text-left min-w-[210px] transition-all shrink-0 ${
                      isSelected
                        ? 'bg-emerald-900 text-white border-emerald-900 shadow-xs'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          isSelected
                            ? 'bg-amber-400 text-stone-950'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        PÁG. {node.pageNumber}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-semibold opacity-85">
                        <span>{hotspotsCount} hotspots</span>
                        <span>•</span>
                        <span>{choicesCount} escolhas</span>
                      </div>
                    </div>
                    <p className="text-xs font-bold truncate">{node.title}</p>
                    <p className="text-[10px] opacity-75 truncate mt-0.5 font-mono">
                      ID: {node.id}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid Principal de Edição da Página: Esquerda (Narração + Palco Visual de Hotspots) | Direita (Inspector de Hotspots & Escolhas Ramificadas) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* COLUNA ESQUERDA (7 Colunas): Texto da Narração & Palco Visual Interativo */}
            <div className="lg:col-span-7 space-y-6">
              {/* Card 1: Texto da Narração, Tema da Cena e Fluxo da Página */}
              <div className="p-6 rounded-2xl bg-white border border-stone-200 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      Página {currentNode.pageNumber} · Conteúdo & Narração em
                      Voz
                    </span>
                    <h3 className="text-base font-bold text-stone-900">
                      Configurar Cena e Texto Falado
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      isSpeaking
                        ? stop()
                        : speak(
                            `${currentNode.title}. ${currentNode.narrationText}`,
                            currentNode.audioUrl
                          )
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      isSpeaking
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-sky-100 hover:bg-sky-200 text-sky-950'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        Parar Teste de Voz
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        Ouvir Narração (pt-BR)
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Título da Página
                    </label>
                    <input
                      type="text"
                      value={currentNode.title}
                      onChange={(e) =>
                        updateCurrentNode((n) => ({
                          ...n,
                          title: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-bold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Cenário Visual Ilustrado (illustrationTheme)
                    </label>
                    <select
                      value={currentNode.illustrationTheme}
                      onChange={(e) =>
                        updateCurrentNode((n) => ({
                          ...n,
                          illustrationTheme: e.target
                            .value as SceneIllustrationTheme,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                    >
                      {SCENE_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Texto da Narração da História (Lido automaticamente para a
                    criança)
                  </label>
                  <textarea
                    rows={3}
                    value={currentNode.narrationText}
                    onChange={(e) =>
                      updateCurrentNode((n) => ({
                        ...n,
                        narrationText: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium text-stone-900 leading-relaxed focus:bg-white focus:outline-none focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Segredo Científico da Prof.ª Dra. Vivi Pretz (Rodapé da
                    Cena)
                  </label>
                  <input
                    type="text"
                    value={currentNode.scientificCuriosity}
                    onChange={(e) =>
                      updateCurrentNode((n) => ({
                        ...n,
                        scientificCuriosity: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs text-stone-800 focus:bg-white focus:outline-none focus:border-emerald-700"
                  />
                </div>

                {/* Configurações de Fluxo da Página: Próxima Página Linear, Mini-Jogo Embutido e Página Final */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Próxima Página Linear (Sem escolha)
                    </label>
                    <select
                      value={currentNode.nextPageId || ''}
                      onChange={(e) =>
                        updateCurrentNode((n) => ({
                          ...n,
                          nextPageId: e.target.value || undefined,
                        }))
                      }
                      className="w-full px-2.5 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-800"
                    >
                      <option value="">Nenhuma / Usa Escolhas</option>
                      {draftBook.nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          Pág. {n.pageNumber}: {n.title.slice(0, 24)}...
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(currentNode.embeddedMiniGameId)}
                      onChange={(e) =>
                        updateCurrentNode((n) => ({
                          ...n,
                          embeddedMiniGameId: e.target.checked
                            ? 'game-plantar-colher-cozinhar'
                            : undefined,
                        }))
                      }
                      className="w-4 h-4 accent-emerald-700 rounded"
                    />
                    <span className="text-xs font-bold text-amber-950 leading-tight">
                      Embutir Mini-Jogo &ldquo;Plantar, Colher e Cozinhar&rdquo;
                    </span>
                  </label>

                  <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(currentNode.isEndingNode)}
                      onChange={(e) =>
                        updateCurrentNode((n) => ({
                          ...n,
                          isEndingNode: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 accent-emerald-700 rounded"
                    />
                    <span className="text-xs font-bold text-emerald-950 leading-tight">
                      Página de Desfecho / Final da História
                    </span>
                  </label>
                </div>
              </div>

              {/* Card 2: Palco Visual de Posicionamento de Hotspots por Clique */}
              <div className="p-6 rounded-2xl bg-white border border-stone-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                      Editor Visual de Cena (Clique na Imagem para Posicionar)
                    </span>
                    <h4 className="text-base font-bold text-stone-900">
                      Mapa Interativo de Hotspots ({currentHotspots.length}{' '}
                      elementos)
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setClickCanvasMode('move-selected')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                        clickCanvasMode === 'move-selected'
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-stone-50 text-stone-700 border-stone-200'
                      }`}
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                      Clique Move Selecionado
                    </button>
                    <button
                      type="button"
                      onClick={() => setClickCanvasMode('create-new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                        clickCanvasMode === 'create-new'
                          ? 'bg-amber-400 text-stone-950 border-amber-600 font-bold'
                          : 'bg-stone-50 text-stone-700 border-stone-200'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Clique Cria Novo Hotspot
                    </button>
                  </div>
                </div>

                {/* Palco Ilustrado Clicável */}
                <div
                  ref={canvasRef}
                  onClick={handleCanvasClick}
                  className={`relative w-full h-[300px] rounded-2xl border-4 cursor-crosshair overflow-hidden select-none ${currentThemeConfig.previewClasses}`}
                >
                  {/* Guia de Coordenadas */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                    <span className="px-3 py-1 rounded-full bg-white/90 text-stone-900 text-[11px] font-bold shadow-2xs">
                      {clickCanvasMode === 'create-new'
                        ? 'Clique em qualquer ponto da cena para CRIAR um novo hotspot!'
                        : activeHotspot
                        ? `Clique na cena para MOVER "${activeHotspot.label}" (${activeHotspot.position.x}%, ${activeHotspot.position.y}%)`
                        : 'Clique na cena para adicionar um hotspot'}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-[10px] font-mono">
                      Tema: {currentThemeConfig.label}
                    </span>
                  </div>

                  {/* Renderiza todos os Hotspots da página atual */}
                  {currentHotspots.map((hs) => {
                    const isSelected = activeHotspot?.id === hs.id;
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedHotspotId(hs.id);
                          setInspectorTab('hotspots');
                          playSound(hs.soundEffect);
                        }}
                        style={{
                          left: `${hs.position.x}%`,
                          top: `${hs.position.y}%`,
                        }}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute px-3.5 py-2.5 rounded-2xl border-3 shadow-md flex items-center gap-2 transition-transform ${
                          isSelected
                            ? 'bg-emerald-800 text-white border-amber-300 scale-110 z-20 ring-4 ring-amber-300/60'
                            : 'bg-white/95 hover:bg-amber-50 text-stone-900 border-amber-400 z-10'
                        }`}
                      >
                        {renderIcon(hs.iconName, 'w-5 h-5 shrink-0')}
                        <div className="text-left">
                          <p className="text-xs font-extrabold leading-none">
                            {hs.label}
                          </p>
                          <p className="text-[10px] font-mono opacity-80 mt-0.5">
                            X:{hs.position.x}% Y:{hs.position.y}%
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* COLUNA DIREITA (5 Colunas): Inspector de Hotspots e Construtor de Escolhas Ramificadas (targetPageId) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 overflow-hidden">
              {/* Abas do Inspector */}
              <div className="grid grid-cols-2 border-b border-stone-200 bg-stone-50">
                <button
                  type="button"
                  onClick={() => setInspectorTab('hotspots')}
                  className={`py-3.5 px-4 text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                    inspectorTab === 'hotspots'
                      ? 'bg-white text-emerald-900 border-emerald-800'
                      : 'text-stone-600 border-transparent hover:text-stone-900'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  Hotspots da Cena ({currentHotspots.length})
                </button>
                <button
                  type="button"
                  onClick={() => setInspectorTab('choices')}
                  className={`py-3.5 px-4 text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                    inspectorTab === 'choices'
                      ? 'bg-white text-emerald-900 border-emerald-800'
                      : 'text-stone-600 border-transparent hover:text-stone-900'
                  }`}
                >
                  <GitBranch className="w-4 h-4 text-emerald-700" />
                  Escolhas Ramificadas ({currentChoices.length})
                </button>
              </div>

              <div className="p-5 space-y-5">
                {/* ABA 1: CONFIGURADOR DE HOTSPOTS */}
                {inspectorTab === 'hotspots' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-stone-700">
                        Elementos Tocáveis da Página {currentNode.pageNumber}
                      </p>
                      <button
                        type="button"
                        onClick={handleAddHotspotButton}
                        className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Novo Hotspot
                      </button>
                    </div>

                    {/* Pílulas Seletoras dos Hotspots da Página */}
                    {currentHotspots.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {currentHotspots.map((hs) => (
                          <button
                            key={hs.id}
                            type="button"
                            onClick={() => setSelectedHotspotId(hs.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
                              activeHotspot?.id === hs.id
                                ? 'bg-emerald-900 text-white border-emerald-900'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            {renderIcon(hs.iconName, 'w-3.5 h-3.5')}
                            {hs.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeHotspot ? (
                      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3.5">
                        <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
                          <span className="text-xs font-extrabold text-stone-900">
                            Editando: {activeHotspot.label}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteHotspot(activeHotspot.id)
                            }
                            className="text-xs font-semibold text-rose-700 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remover
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Nome do Elemento
                            </label>
                            <input
                              type="text"
                              value={activeHotspot.label}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  label: e.target.value,
                                })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-bold text-stone-900"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Ícone Lúdico
                            </label>
                            <select
                              value={activeHotspot.iconName}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  iconName: e.target.value as HotspotIconName,
                                })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-semibold text-stone-900"
                            >
                              {HOTSPOT_ICONS.map((ic) => (
                                <option key={ic.id} value={ic.id}>
                                  {ic.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Sliders de Coordenadas X e Y */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Posição Horizontal (X: {activeHotspot.position.x}
                              %)
                            </label>
                            <input
                              type="range"
                              min={10}
                              max={90}
                              value={activeHotspot.position.x}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  position: {
                                    ...activeHotspot.position,
                                    x: Number(e.target.value),
                                  },
                                })
                              }
                              className="w-full accent-emerald-700"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Posição Vertical (Y: {activeHotspot.position.y}%)
                            </label>
                            <input
                              type="range"
                              min={15}
                              max={85}
                              value={activeHotspot.position.y}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  position: {
                                    ...activeHotspot.position,
                                    y: Number(e.target.value),
                                  },
                                })
                              }
                              className="w-full accent-emerald-700"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Fala Educativa ao Tocar (Narrada em Voz Alta)
                          </label>
                          <textarea
                            rows={2}
                            value={activeHotspot.spokenFact}
                            onChange={(e) =>
                              handleUpdateHotspot(activeHotspot.id, {
                                spokenFact: e.target.value,
                              })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs text-stone-900"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Efeito Sonoro
                            </label>
                            <select
                              value={activeHotspot.soundEffect}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  soundEffect: e.target
                                    .value as SoundEffectType,
                                })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-semibold text-stone-900"
                            >
                              {SOUND_EFFECTS.map((sfx) => (
                                <option key={sfx.id} value={sfx.id}>
                                  {sfx.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Sementinhas de Recompensa
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={50}
                              value={activeHotspot.rewardSeeds}
                              onChange={(e) =>
                                handleUpdateHotspot(activeHotspot.id, {
                                  rewardSeeds: Number(e.target.value),
                                })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-bold text-stone-900"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Vincular Figurinha do Álbum (Opcional)
                          </label>
                          <select
                            value={activeHotspot.unlockStickerId || ''}
                            onChange={(e) =>
                              handleUpdateHotspot(activeHotspot.id, {
                                unlockStickerId: e.target.value || undefined,
                              })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-semibold text-stone-900"
                          >
                            <option value="">
                              Nenhuma figurinha específica
                            </option>
                            {VIVILANDIA_STICKER_ALBUM_CATALOG.map((st) => (
                              <option key={st.id} value={st.id}>
                                {st.code} - {st.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 rounded-xl bg-stone-50 border border-dashed border-stone-300 text-center space-y-2">
                        <p className="text-xs font-semibold text-stone-600">
                          Nenhum hotspot nesta página ainda.
                        </p>
                        <p className="text-[11px] text-stone-500">
                          Clique diretamente no palco ilustrado ao lado ou no
                          botão &ldquo;+ Novo Hotspot&rdquo;.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* ABA 2: CONSTRUTOR DE ESCOLHAS RAMIFICADAS (targetPageId) */}
                {inspectorTab === 'choices' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-stone-800">
                          Decisões Ramificadas da Página{' '}
                          {currentNode.pageNumber}
                        </p>
                        <p className="text-[11px] text-stone-500">
                          Configure os botões de decisão e para qual página
                          (targetPageId) cada escolha leva
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddBranchingChoice}
                        className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Adicionar Escolha
                      </button>
                    </div>

                    {currentChoices.length === 0 ? (
                      <div className="p-6 rounded-xl bg-stone-50 border border-dashed border-stone-300 text-center space-y-2">
                        <p className="text-xs font-semibold text-stone-700">
                          Esta página segue fluxo linear (sem bifurcação).
                        </p>
                        <p className="text-[11px] text-stone-500">
                          Clique em &ldquo;+ Adicionar Escolha&rdquo; para criar
                          cartões de decisão ramificada para a criança.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
                        {currentChoices.map((choice, idx) => (
                          <div
                            key={choice.id}
                            className={`p-4 rounded-xl border-2 space-y-3 ${
                              choice.isCorrectEcologicalChoice
                                ? 'bg-emerald-50/50 border-emerald-300'
                                : 'bg-amber-50/50 border-amber-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded bg-stone-900 text-white text-[10px] font-bold uppercase">
                                Opção #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteChoice(choice.id)}
                                className="text-xs font-semibold text-rose-700 hover:underline flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Excluir Opção
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div>
                                <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                                  Texto do Botão (label)
                                </label>
                                <input
                                  type="text"
                                  value={choice.label}
                                  onChange={(e) =>
                                    handleUpdateChoice(choice.id, {
                                      label: e.target.value,
                                      spokenPrompt: e.target.value,
                                    })
                                  }
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-bold text-stone-900"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                                  Ícone do Cartão
                                </label>
                                <select
                                  value={choice.iconName}
                                  onChange={(e) =>
                                    handleUpdateChoice(choice.id, {
                                      iconName: e.target
                                        .value as HotspotIconName,
                                    })
                                  }
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-semibold text-stone-900"
                                >
                                  {HOTSPOT_ICONS.map((ic) => (
                                    <option key={ic.id} value={ic.id}>
                                      {ic.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                                Subtítulo Explicativo
                              </label>
                              <input
                                type="text"
                                value={choice.subtitle}
                                onChange={(e) =>
                                  handleUpdateChoice(choice.id, {
                                    subtitle: e.target.value,
                                  })
                                }
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs text-stone-800"
                              />
                            </div>

                            {/* Destino da Ramificação: targetPageId */}
                            <div className="p-2.5 rounded-lg bg-white border border-stone-300 space-y-1">
                              <label className="block text-[11px] font-bold text-emerald-900">
                                Página de Destino ao Clicar (targetPageId):
                              </label>
                              <select
                                value={choice.targetPageId}
                                onChange={(e) =>
                                  handleUpdateChoice(choice.id, {
                                    targetPageId: e.target.value,
                                  })
                                }
                                className="w-full px-2 py-1.5 rounded bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-950"
                              >
                                {draftBook.nodes.map((nodeOpt) => (
                                  <option key={nodeOpt.id} value={nodeOpt.id}>
                                    Ir para Pág. {nodeOpt.pageNumber} —{' '}
                                    {nodeOpt.title} ({nodeOpt.id})
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                                Feedback Falado Imediato (feedbackMessage)
                              </label>
                              <textarea
                                rows={2}
                                value={choice.feedbackMessage}
                                onChange={(e) =>
                                  handleUpdateChoice(choice.id, {
                                    feedbackMessage: e.target.value,
                                  })
                                }
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs text-stone-800"
                              />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={choice.isCorrectEcologicalChoice}
                                  onChange={(e) =>
                                    handleUpdateChoice(choice.id, {
                                      isCorrectEcologicalChoice:
                                        e.target.checked,
                                      rewardSeeds: e.target.checked ? 15 : 0,
                                    })
                                  }
                                  className="w-4 h-4 accent-emerald-700 rounded"
                                />
                                <span className="text-xs font-bold text-stone-800">
                                  Atitude Ecológica Correta (+15 Sementes)
                                </span>
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
