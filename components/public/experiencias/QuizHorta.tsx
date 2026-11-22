"use client";

/**
 * Quiz para os pais: "Que horta cabe na sua casa?".
 * Três perguntas (espaço, sol e tempo) e uma sugestão de primeira horta.
 * As respostas ficam só nesta tela: nada é guardado nem enviado.
 * Sem JavaScript: as perguntas aparecem e o aviso explica as sugestões gerais.
 */
import { useState } from "react";
import { PLANTAS } from "@/lib/calendario-plantio";
import { QUIZ_HORTA, recomendarHorta, type RespostasQuiz } from "@/lib/experiencias";
import { Moldura, botaoClaro } from "./Moldura";

const nomePlanta = (id: string) => PLANTAS.find((p) => p.id === id)?.nome.replace(/ \(.*\)$/, "") ?? id;

export function QuizHorta() {
  const [resp, setResp] = useState<Partial<RespostasQuiz>>({});
  const completo = QUIZ_HORTA.every((q) => resp[q.id]);
  const rec = completo ? recomendarHorta(resp as RespostasQuiz) : null;

  return (
    <Moldura
      id="quiz"
      pilar="Para os pais"
      titulo="Que horta cabe na sua casa?"
      texto="Três perguntas rápidas e uma sugestão de primeira horta, até para quem mora em apartamento."
      semJs="Sem JavaScript, o resultado não aparece. Em geral: janela = temperos em vaso; varanda = jardineiras com rabanete e alface; quintal = canteiro."
    >
      <div className="grid gap-4">
        {QUIZ_HORTA.map((q) => (
          <fieldset key={q.id}>
            <legend className="font-bold">{q.pergunta}</legend>
            <div className="mt-1.5 grid gap-1.5">
              {q.opcoes.map((o) => (
                <label
                  key={o.id}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border-2 border-areia px-3 has-[:checked]:border-folha has-[:checked]:bg-ceu/50"
                >
                  <input
                    type="radio"
                    name={`quiz-${q.id}`}
                    value={o.id}
                    checked={resp[q.id] === o.id}
                    onChange={() => setResp((r) => ({ ...r, [q.id]: o.id }))}
                    className="size-5 accent-[var(--color-folha)]"
                  />
                  {o.texto}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" data-testid="quiz-resultado">
        {rec && (
          <div className="mt-5 rounded-2xl bg-folha-escura p-4 text-creme">
            <p className="font-[family-name:var(--font-titulo)] text-xl font-semibold text-creme">{rec.titulo}</p>
            <p className="mt-1 text-creme/90">{rec.texto}</p>
            {rec.plantas.length > 0 && <p className="mt-2 font-bold">Para começar: {rec.plantas.map(nomePlanta).join(", ")}.</p>}
            {rec.experimento && <p className="mt-2 text-creme/90">🧪 {rec.experimento}</p>}
            <p className="mt-2 text-sm text-creme/80">Veja no calendário abaixo se é época dessas plantas na sua região.</p>
          </div>
        )}
      </div>
      {completo && (
        <button type="button" className={`${botaoClaro} mt-3`} onClick={() => setResp({})}>
          Responder de novo
        </button>
      )}
    </Moldura>
  );
}
