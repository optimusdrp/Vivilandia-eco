"use client";

/**
 * Jogo "Da semente ao prato": tocar nas cartas na ordem do caminho do alimento.
 * - Sem cronômetro, sem pontos, sem perder: o erro vira uma dica.
 * - Botões de verdade (teclado e leitor de tela funcionam) e alvos grandes.
 * - O resultado é anunciado por uma região aria-live.
 * - Sem JavaScript: as cartas aparecem e um aviso mostra a ordem certa.
 */
import { useState } from "react";
import { EMBARALHADO, ETAPAS_SEMENTE_PRATO, tocarEtapa } from "@/lib/experiencias";
import { Moldura, botaoClaro } from "./Moldura";

const porId = new Map(ETAPAS_SEMENTE_PRATO.map((e) => [e.id, e]));
const COR: Record<string, string> = { Plantar: "bg-ceu", Colher: "bg-milho/40", Cozinhar: "bg-[#fbe1c9]" };

export function JogoSementePrato() {
  const [acertos, setAcertos] = useState(0);
  const [aviso, setAviso] = useState("Toque na primeira etapa do caminho do alimento.");
  const terminou = acertos === ETAPAS_SEMENTE_PRATO.length;

  function tocar(id: string) {
    const r = tocarEtapa(id, acertos);
    setAcertos(r.proximo);
    if (r.terminou) setAviso("Da semente ao prato! Vocês montaram o caminho inteiro. 🌱🥕🍲");
    else if (r.certo) setAviso(`Isso! Agora, o que vem depois de "${ETAPAS_SEMENTE_PRATO[r.proximo - 1]!.titulo}"?`);
    else setAviso(r.dica ?? "Tente outra carta.");
  }

  return (
    <Moldura
      id="jogo"
      pilar="Plantar · Colher · Cozinhar"
      titulo="Da semente ao prato"
      texto="Para fazer junto com a criança: toquem nas cartas na ordem em que o alimento chega até a mesa."
      semJs={`Ordem certa: ${ETAPAS_SEMENTE_PRATO.map((e) => e.titulo).join(" → ")}.`}
    >
      {/* Trilha: as etapas já acertadas aparecem em ordem */}
      <ol aria-label="Caminho montado" className="grid grid-cols-5 gap-1.5">
        {ETAPAS_SEMENTE_PRATO.map((e, i) => (
          <li
            key={e.id}
            className={`flex min-h-16 items-center justify-center rounded-xl border-2 border-dashed p-1 text-center text-xs font-bold leading-tight sm:text-sm ${
              i < acertos ? `${COR[e.pilar]} border-transparent text-folha-escura` : "border-areia text-tinta-suave"
            }`}
          >
            {i < acertos ? e.titulo : i + 1}
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="mt-4 min-h-12 font-semibold text-folha-escura" data-testid="jogo-aviso">
        {aviso}
      </p>

      {/* Cartas para tocar (as já usadas ficam desativadas) */}
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {EMBARALHADO.map((id) => {
          const e = porId.get(id)!;
          const usada = ETAPAS_SEMENTE_PRATO.findIndex((x) => x.id === id) < acertos;
          return (
            <button
              key={id}
              type="button"
              onClick={() => tocar(id)}
              disabled={usada || terminou}
              className={`min-h-14 rounded-2xl p-3 text-left transition-opacity disabled:opacity-40 ${COR[e.pilar]}`}
            >
              <span className="block font-extrabold text-folha-escura">{e.titulo}</span>
              <span className="block text-sm text-tinta-suave">{e.texto}</span>
            </button>
          );
        })}
      </div>

      {terminou && (
        <button type="button" className={`${botaoClaro} mt-4`} onClick={() => { setAcertos(0); setAviso("Toque na primeira etapa do caminho do alimento."); }}>
          Jogar de novo
        </button>
      )}
    </Moldura>
  );
}
