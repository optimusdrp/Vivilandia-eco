"use client";

/**
 * Horta virtual de amostra: escolher uma semente e avançar pelas etapas até a colheita.
 * - Nada se perde: não há planta que morre nem tempo correndo.
 * - O tempo até a colheita vem do calendário (Catálogo Brasileiro de Hortaliças).
 * - A planta cresce com uma transição suave, desligada para quem pediu menos movimento.
 * - Sem JavaScript: aparece a etapa "semente" com o texto das quatro etapas abaixo.
 */
import { useState } from "react";
import { PLANTAS } from "@/lib/calendario-plantio";
import { ESTAGIOS_HORTA, PLANTAS_HORTA } from "@/lib/experiencias";
import { Moldura, botaoCheio, botaoClaro } from "./Moldura";

const plantas = PLANTAS_HORTA.map((id) => PLANTAS.find((p) => p.id === id)!);

/** Desenho da planta em cada etapa (0 a 3), em SVG próprio. */
function Desenho({ etapa, planta }: { etapa: number; planta: string }) {
  const altura = [0, 26, 62, 90][etapa]!;
  return (
    <svg viewBox="0 0 240 180" className="h-auto w-full" role="img" aria-label={`${ESTAGIOS_HORTA[etapa]!.nome}: ${planta}`}>
      <rect width="240" height="180" rx="24" fill="var(--color-ceu)" />
      <circle cx="200" cy="38" r="20" fill="var(--color-milho)" />
      <path d="M20 132c50-14 150-14 200 0v26a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14z" fill="var(--color-terra)" />
      {/* semente sempre visível no chão */}
      <ellipse cx="120" cy="140" rx="7" ry="4.5" fill="#6b4a2b" />
      {/* caule e folhas crescem com a etapa (transição suave, parada com movimento reduzido) */}
      <g className="transition-transform duration-700 motion-reduce:transition-none" style={{ transformOrigin: "120px 136px", transform: `scaleY(${etapa === 0 ? 0 : 1})` }}>
        <path d={`M120 136v-${altura}`} stroke="var(--color-folha)" strokeWidth="6" strokeLinecap="round" />
        {etapa >= 1 && <path d={`M120 ${136 - altura + 14}c-18 0-26-12-26-22 14 0 26 8 26 22z`} fill="var(--color-broto)" />}
        {etapa >= 1 && <path d={`M120 ${136 - altura + 8}c18 0 24-12 24-22-14 0-24 8-24 22z`} fill="var(--color-folha)" />}
        {etapa >= 2 && <path d="M120 112c-24 0-34-14-34-26 18 0 34 10 34 26zM120 104c22 0 32-14 32-26-18 0-32 10-32 26z" fill="var(--color-broto)" />}
      </g>
      {etapa === 3 && <text x="120" y="30" textAnchor="middle" fontSize="22">🧺</text>}
    </svg>
  );
}

export function HortaVirtual() {
  const [plantaId, setPlantaId] = useState<string>(plantas[0]!.id);
  const [etapa, setEtapa] = useState(0);
  const [regou, setRegou] = useState(false);
  const planta = plantas.find((p) => p.id === plantaId)!;
  const est = ESTAGIOS_HORTA[etapa]!;
  // Dias aproximados: metade do ciclo para "folhas", ciclo mínimo para a colheita.
  const dias = [0, null, Math.round(planta.colheita[0] / 2), planta.colheita[0]][etapa];

  return (
    <Moldura
      id="horta"
      pilar="Plantar · Colher"
      titulo="Plante uma semente"
      texto="Uma amostra da horta virtual: escolha a semente, regue e acompanhe as etapas até a colheita, sem pressa e sem perder nada."
      semJs={`Etapas: ${ESTAGIOS_HORTA.map((e) => e.nome).join(" → ")}.`}
    >
      <fieldset>
        <legend className="text-sm font-bold">Semente</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {plantas.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === plantaId}
              onClick={() => { setPlantaId(p.id); setEtapa(0); setRegou(false); }}
              className="min-h-12 rounded-full border-2 border-folha px-4 font-bold text-folha aria-pressed:bg-folha aria-pressed:text-white"
            >
              {p.nome.replace(/ \(.*\)$/, "")}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mx-auto mt-4 max-w-xs">
        <Desenho etapa={etapa} planta={planta.nome} />
      </div>

      <div aria-live="polite" className="mt-3" data-testid="horta-etapa">
        <p className="font-extrabold text-folha-escura">
          {est.nome}
          {dias ? ` · por volta do dia ${dias}` : ""}
        </p>
        <p className="text-tinta-suave">{est.texto}</p>
        {regou && etapa < 3 && <p className="mt-1 text-sm font-semibold text-folha">💧 Terra regada. Agora é esperar o tempo da planta.</p>}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {etapa < 3 ? (
          <>
            <button type="button" className={botaoClaro} onClick={() => setRegou(true)} disabled={regou}>
              💧 Regar
            </button>
            <button type="button" className={botaoCheio} onClick={() => { setEtapa(etapa + 1); setRegou(false); }}>
              Ver a próxima etapa
            </button>
          </>
        ) : (
          <button type="button" className={botaoClaro} onClick={() => { setEtapa(0); setRegou(false); }}>
            Plantar de novo
          </button>
        )}
      </div>
      <p className="mt-3 text-xs text-tinta-suave">Na horta de verdade, {planta.nome.toLowerCase().replace(/ \(.*\)$/, "")} fica pronta em {planta.colheita[0]} a {planta.colheita[1]} dias.</p>
    </Moldura>
  );
}
