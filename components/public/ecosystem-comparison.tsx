'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sprout,
  GraduationCap,
  Users,
  Check,
  ArrowRight,
  Award,
  BookOpen,
  Gamepad2,
  ShieldCheck,
} from 'lucide-react';
import { useVivilandia } from '@/context/vivilandia-context';

export function EcosystemComparisonSection() {
  const { adminUser, schoolTenant, parentUser } = useVivilandia();

  return (
    <div className="space-y-20">
      {/* Seção Institucional: Plantar, Colher e Cozinhar & Prof.ª Dra. Vivi Pretz */}
      <section id="institucional" className="px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Coluna Esquerda: A Empresa e os 3 Pilares */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-emerald-800">
                Institucional · Ciência Agronômica na Educação Infantil
              </p>
              <h2
                className="text-2xl md:text-3xl font-bold text-stone-900 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Plantar, Colher e Cozinhar: onde o rigor científico encontra a infância lúdica
              </h2>
              <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                Idealizada pela <strong>{adminUser.name}</strong> ({adminUser.credentials}), a empresa nasceu para aproximar crianças pequenas da origem real dos alimentos. Através da plataforma <strong>Vivilândia</strong>, traduzimos pedologia, fisiologia vegetal e sustentabilidade em histórias narradas, jogos interativos e kits práticos de plantio.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                <p className="text-xs font-mono font-bold text-emerald-800">
                  01. PLANTAR
                </p>
                <h3 className="text-sm font-bold text-stone-900">
                  Solo Vivo e Sementes
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Investigação tátil da terra, papel das minhocas, compostagem doméstica e germinação.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                <p className="text-xs font-mono font-bold text-amber-800">
                  02. COLHER
                </p>
                <h3 className="text-sm font-bold text-stone-900">
                  Ciclos e Polinização
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Respeito ao tempo da natureza, estações do ano, partes comestíveis da planta e biodiversidade.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                <p className="text-xs font-mono font-bold text-orange-800">
                  03. COZINHAR
                </p>
                <h3 className="text-sm font-bold text-stone-900">
                  Autonomia no Prato
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Culinária pedagógica sem fogo, educação sensorial e redução da seletividade alimentar.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Perfil Científico da Fundadora */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F3EFEA] border border-stone-200 p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span className="font-semibold text-emerald-900">
                  Fundadora & Curadora Científica
                </span>
                <Award className="w-5 h-5 text-emerald-800" />
              </div>

              <div className="space-y-1">
                <h3
                  className="text-2xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {adminUser.name}
                </h3>
                <p className="text-xs font-medium text-stone-600">
                  {adminUser.credentials}
                </p>
              </div>

              <blockquote className="text-sm text-stone-800 leading-relaxed italic pt-2">
                “Quando uma criança de 4 anos descobre que a cenoura é uma raiz que cresceu escondida no escuro da terra e que as minhocas são nossas parceiras agrônomas, ela passa a olhar para o prato e para o planeta com encantamento e respeito.”
              </blockquote>
            </div>

            <div className="pt-5 border-t border-stone-300/80 space-y-3">
              <div className="flex items-center justify-between text-xs text-stone-700">
                <span>Curadoria controlada em tempo real:</span>
                <Link
                  href="/backoffice"
                  className="font-bold text-emerald-900 hover:underline whitespace-nowrap shrink-0"
                >
                  Acessar Backoffice da Gestora →
                </Link>
              </div>
              <p className="text-[11px] text-stone-500">
                No Backoffice, a Dra. Vivi Pretz define dinamicamente quais livros, jogos e materiais são Gratuitos (impacto social) ou Pagos/Premium.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Comparativa: Como a Vivilândia funciona para Famílias vs. Escolas Parceiras */}
      <section id="comparativo-modulos" className="px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-emerald-800">
              Arquitetura Multi-Perfil Independente
            </p>
            <h2
              className="text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Uma plataforma pensada para o lar e para a sala de aula
            </h2>
            <p className="text-sm text-stone-600">
              Compare os benefícios e acesse diretamente o módulo correspondente ao seu perfil.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Módulo Família (Pais + Crianças) */}
            <div className="rounded-2xl bg-white border border-stone-200 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-800">
                    Módulo B2C · Para Casa
                  </span>
                  <Users className="w-5 h-5 text-emerald-800" />
                </div>

                <div className="space-y-2">
                  <h3
                    className="text-2xl font-bold text-stone-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Para Famílias (Área dos Pais + Ambiente da Criança)
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Dois ambientes isolados na mesma conta: um painel completo para os pais gerenciarem perfis, compras e progresso, e o mundo lúdico da Vivilândia 100% seguro para os pequenos.
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-stone-700 pt-2">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Área da Criança Gamificada:</strong> Botões grandes, narração em voz (Web Speech API), simulador da Horta à Cozinha e conquista de Sementes Douradas.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Dashboard Parental:</strong> Controle de tempo diário de tela, relatórios nos pilares Plantar, Colher e Cozinhar e portão de segurança.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Acesso Flexível:</strong> Experimente livros e jogos gratuitos ou assine o plano Família Semeadora + Kits físicos entregues em casa.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-500">
                  Demonstração ativa: <strong>{parentUser.name}</strong>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/pais"
                    className="px-4 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Abrir Área dos Pais
                  </Link>
                  <Link
                    href="/crianca"
                    className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    Entrar na Vivilândia Kids
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 2: Módulo Escola Parceira (B2B) */}
            <div className="rounded-2xl bg-white border border-stone-200 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-800">
                    Módulo B2B · Para Instituições de Ensino
                  </span>
                  <GraduationCap className="w-5 h-5 text-emerald-800" />
                </div>

                <div className="space-y-2">
                  <h3
                    className="text-2xl font-bold text-stone-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Para Escolas Parceiras e Educadores
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Transforme a horta escolar e a educação alimentar em um diferencial pedagógico estruturado, com formação docente e alinhamento integral aos Campos de Experiências da BNCC.
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-stone-700 pt-2">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Gestão de Turmas e Alunos:</strong> Organize turmas do Berçário à Pré-Escola com acompanhamento do status real do canteiro escolar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Planos de Aula da Dra. Vivi Pretz:</strong> 48 sequências didáticas passo a passo com fichas de investigação científica para imprimir.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Avaliação por Rubricas BNCC:</strong> Matriz interativa (`EI02ET03`, `EI03ET03`, `EI03CG04`) para documentar a evolução de cada turma.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-500">
                  Escola ativa: <strong>{schoolTenant.institutionName}</strong>
                </div>
                <Link
                  href="/escola"
                  className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  Acessar Portal da Escola
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
