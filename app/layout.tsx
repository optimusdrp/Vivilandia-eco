import type { Metadata } from 'next';
import { VivilandiaProvider } from '@/context/vivilandia-context';
import { ChildWellbeingProvider } from '@/context/ChildWellbeingContext';
import { HybridCartProvider } from '@/context/HybridCartContext';
import { GamificationProvider } from '@/context/GamificationContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vivilândia — Plantar, Colher e Cozinhar',
  description:
    'Plataforma EdTech e ecossistema pedagógico de educação ambiental, agronomia e culinária infantil idealizado pela Prof.ª Dra. Vivi Pretz.',
  openGraph: {
    title: 'Vivilândia — Plantar, Colher e Cozinhar',
    description:
      'Plataforma EdTech e ecossistema pedagógico de educação ambiental, agronomia e culinária infantil idealizado pela Prof.ª Dra. Vivi Pretz.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vivilândia — Plantar, Colher e Cozinhar',
    description:
      'Plataforma EdTech e ecossistema pedagógico de educação ambiental, agronomia e culinária infantil idealizado pela Prof.ª Dra. Vivi Pretz.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#FAF8F5] text-stone-900 selection:bg-emerald-800 selection:text-white"
      >
        <VivilandiaProvider>
          <HybridCartProvider>
            <GamificationProvider>
              <ChildWellbeingProvider>{children}</ChildWellbeingProvider>
            </GamificationProvider>
          </HybridCartProvider>
        </VivilandiaProvider>
      </body>
    </html>
  );
}
