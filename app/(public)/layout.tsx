import React from 'react';
import Link from 'next/link';
import {
  HybridCartDrawer,
  HybridCartTriggerButton,
} from '@/components/commerce/HybridCartDrawer';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Vivilândia
          </Link>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="/#loja-hibrida"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Loja & Combos Phygital
            </Link>
            <Link
              href="/pais"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Área dos Pais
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
              Escolas Parceiras
            </Link>
            <Link
              href="/backoffice"
              className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Backoffice Gestora
            </Link>
          </nav>

          {/* Zone 3: Hybrid Cart Trigger + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <HybridCartTriggerButton />
            <Link
              href="/crianca"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Entrar na Vivilândia
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
      <HybridCartDrawer />

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-stone-200 bg-[#F3EFEA] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <p
              className="text-lg font-bold text-emerald-950"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Vivilândia · Plantar, Colher e Cozinhar
            </p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Ecossistema de educação ambiental, agronomia lúdica e autonomia
              alimentar para a primeira infância. Fundado pela Prof.ª Dra. Vivi
              Pretz (Doutora em Agronomia e Educadora Ambiental).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-600">
            <Link href="/" className="hover:text-stone-900 whitespace-nowrap">
              Vitrine Institucional
            </Link>
            <Link
              href="/pais"
              className="hover:text-stone-900 whitespace-nowrap"
            >
              Portal da Família
            </Link>
            <Link
              href="/crianca"
              className="hover:text-stone-900 whitespace-nowrap"
            >
              Ambiente da Criança
            </Link>
            <Link
              href="/escola"
              className="hover:text-stone-900 whitespace-nowrap"
            >
              Módulo Escola B2B
            </Link>
            <Link
              href="/backoffice"
              className="hover:text-stone-900 whitespace-nowrap"
            >
              Painel Dra. Vivi Pretz
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
