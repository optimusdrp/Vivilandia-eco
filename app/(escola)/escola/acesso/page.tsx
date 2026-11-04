'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  GraduationCap,
  Building2,
  LogIn,
  ArrowRight,
  Unlock,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';
import { SchoolTenant } from '@/types/vivilandia';

export default function AcessoEscolaPage() {
  const router = useRouter();
  const { schoolTenant, registerOrLoginSchool } = useVivilandia();

  const [mode, setMode] = useState<'credenciamento' | 'login'>('credenciamento');
  const [institutionName, setInstitutionName] = useState(
    schoolTenant.institutionName
  );
  const [cnpj, setCnpj] = useState(schoolTenant.cnpj);
  const [cityState, setCityState] = useState(schoolTenant.cityState);
  const [coordinatorName, setCoordinatorName] = useState(
    schoolTenant.coordinatorName
  );
  const [coordinatorEmail, setCoordinatorEmail] = useState(
    schoolTenant.coordinatorEmail
  );
  const [password, setPassword] = useState('escola2026');
  const [licensePlan, setLicensePlan] = useState<SchoolTenant['licensePlan']>(
    schoolTenant.licensePlan
  );

  // Optional first classroom setup during institutional registration
  const [firstClassroomName, setFirstClassroomName] = useState('');
  const [firstClassroomTeacher, setFirstClassroomTeacher] = useState('');
  const [firstClassroomAgeGroup, setFirstClassroomAgeGroup] = useState(
    'Pré-Escola (4 a 6 anos)'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coordinatorEmail.trim()) return;

    registerOrLoginSchool({
      institutionName:
        mode === 'credenciamento' && institutionName.trim()
          ? institutionName.trim()
          : schoolTenant.institutionName,
      cnpj: mode === 'credenciamento' && cnpj.trim() ? cnpj.trim() : schoolTenant.cnpj,
      cityState:
        mode === 'credenciamento' && cityState.trim()
          ? cityState.trim()
          : schoolTenant.cityState,
      coordinatorName:
        mode === 'credenciamento' && coordinatorName.trim()
          ? coordinatorName.trim()
          : schoolTenant.coordinatorName,
      coordinatorEmail: coordinatorEmail.trim(),
      licensePlan,
      firstClassroomName:
        mode === 'credenciamento' ? firstClassroomName.trim() : undefined,
      firstClassroomTeacher:
        mode === 'credenciamento' ? firstClassroomTeacher.trim() : undefined,
      firstClassroomAgeGroup:
        mode === 'credenciamento' ? firstClassroomAgeGroup : undefined,
    });

    router.push('/escola');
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
            Vivilândia · Escolas B2B
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="/"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vitrine Institucional
            </Link>
            <Link
              href="/escola"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Portal Pedagógico
            </Link>
            <Link
              href="/escola/acesso"
              className="text-emerald-900 font-semibold underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Acesso Institucional
            </Link>
            <Link
              href="/backoffice"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Backoffice Dra. Vivi
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/escola"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Abrir Painel Escolar
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: B2B Institutional Authority */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white p-8 flex flex-col justify-between space-y-8 border border-emerald-950">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-emerald-200">
              Licenciamento B2B · Educação Infantil & BNCC
            </p>
            <h1
              className="text-3xl font-bold leading-tight text-amber-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Currículo estruturado de Educação Ambiental e Agroecologia para sua escola
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Credencie sua instituição de ensino para acessar a Biblioteca de Planos de Aula da Prof.ª Dra. Vivi Pretz, gerenciar turmas do Berçário à Pré-Escola e projetar livros e jogos interativos em sala de aula.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
              <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Unlock className="w-4 h-4" />
                Licença Degustação Escolar (TRIAL Gratuito)
              </p>
              <p className="text-xs text-emerald-100/85">
                Libera os planos de aula abertos, 2 livros/jogos interativos para projeção em lousa e o cadastro de turmas.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
              <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Licença Parceira Ecossistema BNCC (Completa)
              </p>
              <p className="text-xs text-emerald-100/85">
                Desbloqueia todos os 48 planos de aula da Dra. Vivi Pretz, matriz completa de rubricas BNCC e acesso total aos jogos, livros e trilhas.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 text-xs text-emerald-200 flex items-center justify-between">
            <span>Plantar, Colher e Cozinhar</span>
            <span>Suporte Pedagógico B2B</span>
          </div>
        </div>

        {/* Right Column: Institutional Auth Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-8 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div className="flex items-center gap-2 p-1 bg-stone-100 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('credenciamento')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'credenciamento'
                    ? 'bg-emerald-800 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Credenciar Instituição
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
                Login de Educador / Escola
              </button>
            </div>

            <span className="text-xs text-stone-500 hidden sm:inline">
              Acesso exclusivo para escolas
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mode === 'credenciamento' && (
                <>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Nome da Instituição de Ensino
                    </label>
                    <input
                      type="text"
                      required
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      placeholder="Ex: Escola de Educação Infantil Jardim das Figueiras"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      CNPJ Institucional
                    </label>
                    <input
                      type="text"
                      required
                      value={cnpj}
                      onChange={(e) => setCnpj(e.target.value)}
                      placeholder="00.000.000/0001-00"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Cidade / UF
                    </label>
                    <input
                      type="text"
                      required
                      value={cityState}
                      onChange={(e) => setCityState(e.target.value)}
                      placeholder="Ex: Porto Alegre, RS"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Nome do(a) Coordenador(a) Pedagógico(a) ou Diretor(a)
                    </label>
                    <input
                      type="text"
                      required
                      value={coordinatorName}
                      onChange={(e) => setCoordinatorName(e.target.value)}
                      placeholder="Ex: Helena Vasconcelos"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  E-mail Corporativo da Escola / Educador
                </label>
                <input
                  type="email"
                  required
                  value={coordinatorEmail}
                  onChange={(e) => setCoordinatorEmail(e.target.value)}
                  placeholder="coordenacao@escola.edu.br"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Chave de Acesso Escolar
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

            {/* Institutional License Plan Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Modalidade de Licenciamento Institucional
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLicensePlan('TRIAL')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1 ${
                    licensePlan === 'TRIAL'
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">
                      Degustação Escolar (TRIAL)
                    </span>
                    <span className="text-xs font-mono font-bold">Gratuito</span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    Planos de aula gratuitos e materiais abertos.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setLicensePlan('PARTNER_FULL_ECOSYSTEM')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1 ${
                    licensePlan === 'PARTNER_FULL_ECOSYSTEM'
                      ? 'bg-amber-50 border-amber-600 text-amber-950'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">
                      Parceira Ecossistema BNCC
                    </span>
                    <span className="text-xs font-mono font-bold">
                      Licença Anual
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    Libera 100% da biblioteca Dra. Vivi Pretz e acervo pago.
                  </p>
                </button>
              </div>
            </div>

            {/* Optional First Classroom Onboarding */}
            {mode === 'credenciamento' && (
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3">
                <p className="text-xs font-bold text-stone-800">
                  Cadastrar Nova Turma no Credenciamento (Opcional)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={firstClassroomName}
                    onChange={(e) => setFirstClassroomName(e.target.value)}
                    placeholder="Ex: Pré-Escola II — Girassóis"
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  />
                  <input
                    type="text"
                    value={firstClassroomTeacher}
                    onChange={(e) => setFirstClassroomTeacher(e.target.value)}
                    placeholder="Docente (ex: Prof.ª Helena)"
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  />
                  <select
                    value={firstClassroomAgeGroup}
                    onChange={(e) => setFirstClassroomAgeGroup(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-xs"
                  >
                    <option value="Berçário (2 a 3 anos)">
                      Berçário (2 a 3 anos)
                    </option>
                    <option value="Maternal (3 a 4 anos)">
                      Maternal (3 a 4 anos)
                    </option>
                    <option value="Pré-Escola (4 a 6 anos)">
                      Pré-Escola (4 a 6 anos)
                    </option>
                  </select>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/escola"
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Voltar para o Portal da Escola →
              </Link>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                {mode === 'credenciamento'
                  ? 'Salvar Credenciamento e Abrir Portal Escolar'
                  : 'Entrar no Portal da Escola'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
