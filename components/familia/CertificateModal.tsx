'use client';

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import {
  Printer,
  X,
  Award,
  Sparkles,
  TreePine,
  ShieldCheck,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { GuardianLevelId } from '@/types/gamification';

interface CertificateModalProps {
  childName: string;
  levelNumber: GuardianLevelId;
  levelTitle: string;
  onClose: () => void;
}

export function CertificateModal({
  childName,
  levelNumber,
  levelTitle,
  onClose,
}: CertificateModalProps) {
  const certificateRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-stone-50 rounded-3xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl relative border-4 border-amber-400 text-stone-900 my-auto"
      >
        {/* Top actions toolbar (hidden on print) */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center font-black">
              📜
            </span>
            <div>
              <h3 className="font-serif font-black text-stone-900 text-base">
                Certificado Oficial da Vivilândia
              </h3>
              <p className="text-[11px] text-stone-600">
                Pronto para impressão em formato A4 ou visualização familiar
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="py-2 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              Imprimir Certificado
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRINTABLE CERTIFICATE DOCUMENT BODY */}
        <div
          ref={certificateRef}
          className="certificate-print-area mt-4 p-6 sm:p-10 rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF6ED] to-[#FFFDF9] border-8 border-double border-amber-500/80 shadow-inner relative overflow-hidden text-center space-y-6"
        >
          {/* Watermark Leaf Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <TreePine className="w-96 h-96 text-emerald-950" />
          </div>

          {/* Header Seals */}
          <div className="flex items-center justify-between gap-4 border-b-2 border-amber-400/40 pb-4">
            <div className="flex items-center gap-2 text-left">
              <span className="text-3xl">🌱</span>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-900 block font-serif">
                  Vivilândia
                </span>
                <span className="text-[10px] text-amber-800 font-bold block">
                  Plantar, Colher e Cozinhar
                </span>
              </div>
            </div>

            <div className="px-3 py-1 rounded-full bg-amber-100 border border-amber-400 text-[10px] font-black uppercase tracking-wider text-amber-900">
              Selo Oficial de Mérito Ecológico
            </div>
          </div>

          {/* Certificate Main Title */}
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-widest text-amber-800">
              Certificado de Conquista Ecológica
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-black text-emerald-950">
              Guardião da Natureza
            </h2>
            <p className="text-xs text-stone-600 italic">
              Reconhecimento pelo amor à terra, à biodiversidade e à alimentação
              saudável
            </p>
          </div>

          {/* Child Recognition Announcement */}
          <div className="space-y-2 py-2">
            <p className="text-xs sm:text-sm text-stone-700">
              Certificamos com imensa alegria e orgulho que
            </p>
            <div className="py-2 border-b-2 border-stone-800 max-w-md mx-auto">
              <h1 className="font-serif text-2xl sm:text-3xl font-black text-stone-900 tracking-wide">
                {childName}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 max-w-lg mx-auto leading-relaxed pt-2">
              concluiu com dedicação as atividades pedagógicas de educação
              ambiental, cuidado com a água e culinária consciente, alcançando o
              honroso título de:
            </p>
            <div className="inline-block px-5 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-serif text-lg sm:text-xl font-black shadow-md border-2 border-amber-300">
              ✨ Nível {levelNumber} — {levelTitle} ✨
            </div>
          </div>

          {/* BNCC Educational Alignment Footnote */}
          <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-[10px] text-stone-600 max-w-md mx-auto text-left">
            <strong>Alinhamento Pedagógico BNCC:</strong> Campo de Experiência
            &ldquo;Espaços, tempos, quantidades, relações e transformações&rdquo; (EI03ET03
            e EI03ET02) — Conscientização socioambiental, ciclo biológico e alimentação nutritiva.
          </div>

          {/* Signatures & Date Footer */}
          <div className="pt-6 border-t-2 border-amber-400/40 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-stone-800">
            {/* Date */}
            <div className="text-left space-y-0.5">
              <span className="text-[10px] text-stone-500 uppercase font-bold block">
                Emitido em
              </span>
              <span className="font-serif font-bold text-stone-900">
                {currentDate}
              </span>
            </div>

            {/* Official Signature of Prof.ª Dra. Vivi Pretz */}
            <div className="flex flex-col items-center text-center space-y-1">
              <span className="font-serif text-base italic font-bold text-emerald-950">
                Prof.ª Dra. Vivi Pretz
              </span>
              <div className="w-48 h-0.5 bg-stone-700" />
              <span className="text-[10px] font-bold text-stone-600">
                Idealizadora Pedagógica & Pesquisadora
              </span>
              <span className="text-[9px] text-amber-800">
                Plantar, Colher e Cozinhar
              </span>
            </div>

            {/* Stamp seal */}
            <div className="w-16 h-16 rounded-full border-4 border-amber-500 bg-amber-100 flex flex-col items-center justify-center text-[8px] font-black uppercase text-amber-900 tracking-tighter shadow-sm">
              <span>★ VIVILÂNDIA ★</span>
              <span className="text-xs">🌳</span>
              <span>OFICIAL</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
