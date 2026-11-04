import React from 'react';
import Link from 'next/link';

export default function BackofficeRouteGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Brand Title */}
          <Link
            href="/backoffice"
            className="text-lg font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Vivilândia · Backoffice
          </Link>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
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
              Portal da Escola
            </Link>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/#catalogo"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ver Vitrine Ao Vivo
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}
