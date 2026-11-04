import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { VivilandiaProvider } from '@/context/vivilandia-context';
import { ChildWellbeingProvider } from '@/context/ChildWellbeingContext';
import { HybridCartProvider } from '@/context/HybridCartContext';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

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
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#FAF8F5] text-stone-900 selection:bg-emerald-800 selection:text-white"
      >
        <VivilandiaProvider>
          <HybridCartProvider>
            <ChildWellbeingProvider>{children}</ChildWellbeingProvider>
          </HybridCartProvider>
        </VivilandiaProvider>
      </body>
    </html>
  );
}
