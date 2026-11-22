"use client";

/**
 * Receita interativa sem fogo: porções ajustáveis, passos com "quem faz"
 * (criança, adulto ou todos) e avisos de segurança em destaque.
 * - Marcar o passo como feito é só na tela (nada é guardado nem enviado).
 * - Sem JavaScript: ingredientes (para 2 porções) e passos aparecem completos.
 */
import { useState } from "react";
import { RECEITA_AMOSTRA as R, quantidadePara, type QuemFaz } from "@/lib/experiencias";
import { Moldura } from "./Moldura";

const QUEM: Record<QuemFaz, { rotulo: string; cor: string }> = {
  todos: { rotulo: "Todo mundo", cor: "bg-ceu text-folha-escura" },
  crianca: { rotulo: "A criança faz", cor: "bg-broto/40 text-folha-escura" },
  adulto: { rotulo: "Só o adulto", cor: "bg-terra/15 text-terra-escura" },
};
const OPCOES_PORCOES = [2, 4, 6];

export function ReceitaInterativa() {
  const [porcoes, setPorcoes] = useState(R.porcoesBase);
  const [feitos, setFeitos] = useState<Set<number>>(new Set());
  const alternar = (i: number) =>
    setFeitos((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const pronto = feitos.size === R.passos.length;

  return (
    <Moldura
      id="receita"
      pilar="Cozinhar"
      titulo={R.titulo}
      texto={`Receita sem fogo, em ${R.tempo}. Cada passo mostra quem faz: assim a criança participa de verdade, com segurança.`}
      semJs="Sem JavaScript, as porções ficam em 2 e os passos não marcam, mas a receita está toda aqui."
    >
      <fieldset>
        <legend className="text-sm font-bold">Porções</legend>
        <div className="mt-1 flex gap-2">
          {OPCOES_PORCOES.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={porcoes === p}
              onClick={() => setPorcoes(p)}
              className="min-h-12 min-w-12 rounded-full border-2 border-folha px-4 font-extrabold text-folha aria-pressed:bg-folha aria-pressed:text-white"
            >
              {p}
            </button>
          ))}
        </div>
      </fieldset>

      <h4 className="mt-4 font-[family-name:var(--font-texto)] font-extrabold">Ingredientes</h4>
      <ul className="mt-1 grid gap-1" data-testid="receita-ingredientes">
        {R.ingredientes.map((ing) => (
          <li key={ing.nome} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-terra" />
            {quantidadePara(ing, porcoes)}
          </li>
        ))}
      </ul>

      <h4 className="mt-4 font-[family-name:var(--font-texto)] font-extrabold">Passo a passo</h4>
      <ol className="mt-2 grid gap-2">
        {R.passos.map((p, i) => (
          <li key={p.texto} className={`rounded-2xl border-2 p-3 ${feitos.has(i) ? "border-broto bg-broto/10" : "border-areia"}`}>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={feitos.has(i)} onChange={() => alternar(i)} className="mt-1 size-6 shrink-0 accent-[var(--color-folha)]" />
              <span className="min-w-0">
                <span className={`mr-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${QUEM[p.quem].cor}`}>{QUEM[p.quem].rotulo}</span>
                <span className={feitos.has(i) ? "line-through decoration-2 opacity-70" : ""}>{p.texto}</span>
                {p.seguranca && (
                  <span className="mt-1.5 block rounded-xl bg-milho/25 px-2.5 py-1.5 text-sm font-semibold text-tinta">⚠️ {p.seguranca}</span>
                )}
              </span>
            </label>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-3 min-h-6 font-extrabold text-folha" data-testid="receita-pronta">
        {pronto ? "Salada pronta! Hora de saborear juntos. 🥗" : ""}
      </p>
    </Moldura>
  );
}
