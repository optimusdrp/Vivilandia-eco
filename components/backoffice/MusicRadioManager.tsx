'use client';

import React, { useState } from 'react';
import {
  Music,
  Plus,
  Trash2,
  CloudRain,
  CheckCircle2,
  Unlock,
  Lock,
  Crown,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import {
  MusicAccessTier,
  MusicTrackCategory,
  PedagogicalPillar,
  VivilandiaMusicTrack,
} from '@/types/vivilandia';

export function MusicRadioManager() {
  const {
    musicTracks,
    addMusicTrack,
    updateMusicTrackAccessTier,
    deleteMusicTrack,
  } = useVivilandia();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [artist, setArtist] = useState('Prof.ª Dra. Vivi Pretz');
  const [category, setCategory] =
    useState<MusicTrackCategory>('CANCAO_EDUCATIVA');
  const [pillar, setPillar] = useState<PedagogicalPillar>('Plantar');
  const [accessTier, setAccessTier] = useState<MusicAccessTier>('FREE');
  const [durationLabel, setDurationLabel] = useState('02:20');
  const [educationalObjective, setEducationalObjective] = useState(
    'Incentivar o cuidado com a natureza e a musicalização na Educação Infantil.'
  );
  const [verse1, setVerse1] = useState('');
  const [verse2, setVerse2] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCreateTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTrack: Omit<VivilandiaMusicTrack, 'id'> = {
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        'Canção educativa para cantar junto na Vivilândia e na escola',
      artist: artist.trim() || 'Prof.ª Dra. Vivi Pretz',
      category,
      pillar,
      durationLabel: durationLabel.trim() || '02:00',
      bpm: category === 'PAISAGEM_SONORA' ? 76 : 112,
      accessTier,
      melodyNotes: [261.63, 329.63, 392.0, 523.25, 392.0, 329.63],
      soundscapePreset:
        category === 'PAISAGEM_SONORA' ? 'rain_garden' : undefined,
      educationalObjective: educationalObjective.trim(),
      bnccCode: 'EI02TS01',
      lyrics: [
        {
          id: `v1-${Date.now()}`,
          icon: pillar === 'Plantar' ? 'seed' : pillar === 'Colher' ? 'sun' : 'chef',
          text:
            verse1.trim() ||
            'Vamos plantar uma sementinha com carinho na terra fofinha!',
          actionHint: 'Bata palmas acompanhando o ritmo da música',
        },
        {
          id: `v2-${Date.now()}`,
          icon: category === 'PAISAGEM_SONORA' ? 'rain' : 'heart',
          text:
            verse2.trim() ||
            'Água fresca e luz do Sol fazem a nossa horta florescer feliz!',
          actionHint: 'Levante os braços imitando uma árvore crescendo',
        },
      ],
    };

    addMusicTrack(newTrack);
    setTitle('');
    setSubtitle('');
    setVerse1('');
    setVerse2('');
    setFeedback(`Faixa "${newTrack.title}" cadastrada com sucesso na Rádio Vivilândia!`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-emerald-800">
            Curadoria Musical & Paisagens Sonoras · Sincronizado com Criança e Escola
          </p>
          <h1
            className="text-2xl md:text-3xl font-bold text-stone-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Gestão da Rádio & Músicas da Vivilândia ({musicTracks.length} faixas)
          </h1>
          <p className="text-xs text-stone-600">
            Cadastre novas canções educativas ou sons da natureza e defina quais faixas são{' '}
            <strong>FREE</strong> e quais são exclusivas dos planos{' '}
            <strong>MONTHLY</strong> e <strong>ANNUAL</strong>.
          </p>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-xl bg-emerald-900 text-white text-xs font-semibold flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-300" />
            {feedback}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="underline opacity-80 hover:opacity-100"
          >
            Fechar
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Formulário de Cadastro de Nova Música (5 cols) */}
        <form
          onSubmit={handleCreateTrack}
          className="lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">
                Cadastrar Nova Faixa Musical
              </h2>
              <p className="text-[11px] text-stone-500">
                Disponibiliza imediatamente no Karaokê Infantil e na Escola
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700">
              Título da Canção ou Paisagem Sonora *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Ciranda do Tomatinho Vermelho"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700">
              Subtítulo Pedagógico
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Ex: Canção para lavar hortaliças e cantar em roda"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Categoria Sonora
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as MusicTrackCategory)
                }
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold bg-white"
              >
                <option value="CANCAO_EDUCATIVA">Canção Educativa</option>
                <option value="PAISAGEM_SONORA">Paisagem Sonora</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Pilar da Metodologia
              </label>
              <select
                value={pillar}
                onChange={(e) => setPillar(e.target.value as PedagogicalPillar)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold bg-white"
              >
                <option value="Plantar">Plantar</option>
                <option value="Colher">Colher</option>
                <option value="Cozinhar">Cozinhar</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Plano de Acesso Inicial
              </label>
              <select
                value={accessTier}
                onChange={(e) =>
                  setAccessTier(e.target.value as MusicAccessTier)
                }
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold bg-white"
              >
                <option value="FREE">FREE (Gratuito)</option>
                <option value="MONTHLY">MONTHLY (Mensal e Anual)</option>
                <option value="ANNUAL">ANNUAL (Exclusivo Anual)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Duração Estimada
              </label>
              <input
                type="text"
                value={durationLabel}
                onChange={(e) => setDurationLabel(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700">
              Verso 1 do Karaokê Ilustrado (&ldquo;Cantar Junto&rdquo;)
            </label>
            <input
              type="text"
              value={verse1}
              onChange={(e) => setVerse1(e.target.value)}
              placeholder="Ex: Plantei uma semente no vasinho do quintal..."
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-emerald-800"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700">
              Verso 2 do Karaokê Ilustrado
            </label>
            <input
              type="text"
              value={verse2}
              onChange={(e) => setVerse2(e.target.value)}
              placeholder="Ex: Com água e luz do Sol nasceu um broto genial!"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-emerald-800"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Publicar Faixa na Rádio Vivilândia
          </button>
        </form>

        {/* Lista de Faixas e Controle Rápido FREE vs. MONTHLY vs. ANNUAL (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {musicTracks.map((track) => (
            <div
              key={track.id}
              className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    track.category === 'PAISAGEM_SONORA'
                      ? 'bg-sky-100 text-sky-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {track.category === 'PAISAGEM_SONORA' ? (
                    <CloudRain className="w-5 h-5" />
                  ) : (
                    <Music className="w-5 h-5" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-stone-900">
                      {track.title}
                    </h3>
                    <span className="text-[11px] font-mono text-stone-500">
                      ({track.durationLabel} • Pilar {track.pillar})
                    </span>
                  </div>
                  <p className="text-xs text-stone-600">{track.subtitle}</p>
                  <p className="text-[11px] text-stone-500">
                    {track.lyrics.length} versos no Karaokê Visual •{' '}
                    {track.category === 'PAISAGEM_SONORA'
                      ? 'Paisagem Sonora da Natureza'
                      : 'Canção Educativa'}
                  </p>
                </div>
              </div>

              {/* Seletor Rápido FREE / MONTHLY / ANNUAL + Excluir */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {(
                  [
                    {
                      id: 'FREE',
                      label: 'FREE',
                      icon: Unlock,
                      activeClass: 'bg-emerald-800 text-white',
                    },
                    {
                      id: 'MONTHLY',
                      label: 'MONTHLY',
                      icon: Lock,
                      activeClass: 'bg-amber-500 text-stone-950',
                    },
                    {
                      id: 'ANNUAL',
                      label: 'ANNUAL',
                      icon: Crown,
                      activeClass: 'bg-purple-800 text-white',
                    },
                  ] as const
                ).map((tierBtn) => {
                  const IconComp = tierBtn.icon;
                  const active = track.accessTier === tierBtn.id;
                  return (
                    <button
                      key={tierBtn.id}
                      type="button"
                      onClick={() => {
                        updateMusicTrackAccessTier(track.id, tierBtn.id);
                        setFeedback(
                          `Acesso da faixa "${track.title}" atualizado para ${tierBtn.id}.`
                        );
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-colors ${
                        active
                          ? `${tierBtn.activeClass} border-transparent shadow-2xs`
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <IconComp className="w-3 h-3" />
                      {tierBtn.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => deleteMusicTrack(track.id)}
                  className="p-2 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Remover faixa"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
