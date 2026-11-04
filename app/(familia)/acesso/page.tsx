'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sprout,
  Users,
  Check,
  ArrowRight,
  Lock,
  Unlock,
  Mail,
  UserPlus,
  LogIn,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { AccessTier, ChildProfile } from '@/types/vivilandia';

export default function AcessoFamiliaPage() {
  const router = useRouter();
  const { family, registerOrLoginParent } = useVivilandia();

  const [mode, setMode] = useState<'login' | 'cadastro'>('cadastro');
  const [parentName, setParentName] = useState(family.parentName);
  const [email, setEmail] = useState(family.email);
  const [password, setPassword] = useState('vivilandia2026');
  const [selectedPlan, setSelectedPlan] = useState<AccessTier>(
    family.subscriptionTier
  );

  // First child onboarding fields (for registration)
  const [firstChildName, setFirstChildName] = useState('');
  const [firstChildAge, setFirstChildAge] = useState(5);
  const [firstChildAvatar, setFirstChildAvatar] =
    useState<ChildProfile['avatarTheme']>('girassol');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    registerOrLoginParent({
      parentName:
        mode === 'cadastro' && parentName.trim()
          ? parentName.trim()
          : family.parentName,
      email: email.trim(),
      subscriptionTier: selectedPlan,
      firstChildName: mode === 'cadastro' ? firstChildName.trim() : undefined,
      firstChildAge: mode === 'cadastro' ? firstChildAge : undefined,
      firstChildAvatar: mode === 'cadastro' ? firstChildAvatar : undefined,
    });

    router.push('/pais');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Vivilândia · Família
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="/"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vitrine Pública
            </Link>
            <Link
              href="/pais"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Dashboard dos Pais
            </Link>
            <Link
              href="/crianca"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vivilândia Kids
            </Link>
            <Link
              href="/escola"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Portal da Escola
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/pais"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ir para Área dos Pais
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: Pedagogical Value Proposition for Parents */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-stone-900 text-white p-8 flex flex-col justify-between space-y-8 border border-emerald-950">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-emerald-200">
              Ecossistema Familiar · Plantar, Colher e Cozinhar
            </p>
            <h1
              className="text-3xl font-bold leading-tight text-amber-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Uma única conta para os pais guiarem e as crianças brincarem com segurança
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Ao criar sua conta familiar na Vivilândia, você gerencia o plano de acesso, acompanha a evolução pedagógica de cada filho e libera o ambiente infantil gamificado livre de anúncios.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
              <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Unlock className="w-4 h-4" />
                Plano Explorador (Gratuito)
              </p>
              <p className="text-xs text-emerald-100/85">
                Acesso imediato aos livros interativos, jogos educativos e e-books marcados como Gratuitos pela Prof.ª Dra. Vivi Pretz no Backoffice.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
              <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Sprout className="w-4 h-4" />
                Assinatura Família Semeadora (Premium)
              </p>
              <p className="text-xs text-emerald-100/85">
                Desbloqueia 100% dos livros narrados, jogos culinários, trilhas sazonais e descontos nos Kits Físicos de Plantio.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 text-xs text-emerald-200">
            Curadoria científica: Prof.ª Dra. Vivi Pretz (Doutora em Agronomia)
          </div>
        </div>

        {/* Right Column: Registration / Login Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-8 flex flex-col justify-between space-y-6">
          {/* Mode Switcher */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div className="flex items-center gap-2 p-1 bg-stone-100 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('cadastro')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'cadastro'
                    ? 'bg-emerald-800 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Criar Conta Familiar
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'login'
                    ? 'bg-emerald-800 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                Entrar com Conta Existente
              </button>
            </div>

            <span className="text-xs text-stone-500 hidden sm:inline">
              Ambiente 100% seguro (LGPD Infantil)
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mode === 'cadastro' && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nome dos Pais ou Responsáveis
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Ex: Mariana & Lucas Oliveira"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  E-mail Familiar
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="familia@email.com.br"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Senha de Acesso Parental
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>

            {/* Plan Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Escolha a Modalidade de Acesso da Família
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('gratuito')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1 ${
                    selectedPlan === 'gratuito'
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">
                      Plano Explorador (Gratuito)
                    </span>
                    <span className="text-xs font-mono font-bold">R$ 0</span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    Libera conteúdos gratuitos para experimentação.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('premium')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1 ${
                    selectedPlan === 'premium'
                      ? 'bg-amber-50 border-amber-600 text-amber-950'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">
                      Família Semeadora (Premium)
                    </span>
                    <span className="text-xs font-mono font-bold">
                      R$ 29,90/mês
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    Libera todos os livros interativos, jogos e trilhas pagas.
                  </p>
                </button>
              </div>
            </div>

            {/* Optional First Child Setup in Registration Mode */}
            {mode === 'cadastro' && (
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3">
                <p className="text-xs font-bold text-stone-800">
                  Adicionar Novo Perfil Infantil (Opcional — já existem{' '}
                  {family.children.length} perfis de demonstração)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={firstChildName}
                    onChange={(e) => setFirstChildName(e.target.value)}
                    placeholder="Nome da criança (ex: Sofia)"
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  />
                  <select
                    value={firstChildAge}
                    onChange={(e) => setFirstChildAge(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  >
                    {[2, 3, 4, 5, 6, 7, 8].map((age) => (
                      <option key={age} value={age}>
                        {age} anos de idade
                      </option>
                    ))}
                  </select>
                  <select
                    value={firstChildAvatar}
                    onChange={(e) =>
                      setFirstChildAvatar(
                        e.target.value as ChildProfile['avatarTheme']
                      )
                    }
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  >
                    <option value="girassol">Companheiro: Girassol</option>
                    <option value="abelhinha">Companheiro: Abelhinha</option>
                    <option value="regador">Companheiro: Regador</option>
                    <option value="cenoura">Companheiro: Cenoura</option>
                  </select>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/crianca"
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Ir direto para a Área da Criança →
              </Link>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                {mode === 'cadastro'
                  ? 'Concluir Cadastro e Abrir Dashboard dos Pais'
                  : 'Entrar no Dashboard dos Pais'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
