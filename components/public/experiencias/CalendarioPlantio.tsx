"use client";

/**
 * Calendário de plantio: escolher a região e o mês e ver o que plantar agora.
 * - O mês atual é escolhido só depois de abrir no navegador (evita diferença entre
 *   servidor e navegador na virada do mês).
 * - A região escolhida não é guardada nem enviada: fica só nesta tela.
 * - Sem JavaScript: a tabela completa (todas as regiões) aparece logo abaixo.
 */
import { useEffect, useState } from "react";
import { FONTE_CALENDARIO, MESES, PLANTAS, REGIOES, epocaTexto, plantasDoMes, type Regiao } from "@/lib/calendario-plantio";
import { Moldura } from "./Moldura";

const campo = "mt-1 block min-h-12 w-full rounded-2xl border-2 border-areia bg-white px-3 text-base focus:border-folha focus:outline-none";

export function CalendarioPlantio() {
  const [regiao, setRegiao] = useState<Regiao>("sul");
  const [mes, setMes] = useState<number | null>(null);
  useEffect(() => setMes(new Date().getMonth() + 1), []);
  const lista = mes ? plantasDoMes(regiao, mes) : [];

  return (
    <Moldura
      id="calendario"
      pilar="Plantar"
      titulo="O que plantar agora?"
      texto="Escolha a sua região e o mês. Mostramos primeiro as plantas que ficam prontas mais rápido, porque criança gosta de ver resultado."
      semJs="Sem JavaScript, a seleção não funciona, mas a tabela completa está logo abaixo."
    >
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-bold">
          Região
          <select className={campo} value={regiao} onChange={(e) => setRegiao(e.target.value as Regiao)}>
            {Object.entries(REGIOES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold">
          Mês
          <select className={campo} value={mes ?? ""} onChange={(e) => setMes(Number(e.target.value))}>
            {mes === null && <option value="">Escolha</option>}
            {MESES.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </label>
      </div>

      <div aria-live="polite" className="mt-4" data-testid="calendario-resultado">
        {mes !== null && (lista.length ? (
          <ul className="grid gap-2">
            {lista.map((p) => (
              <li key={p.id} className="rounded-2xl bg-ceu/60 p-3">
                <p className="font-extrabold text-folha-escura">{p.nome}</p>
                <p className="text-sm text-tinta-suave">
                  Colheita em {p.colheita[0]} a {p.colheita[1]} dias · {p.onde}
                </p>
                {p.dica && <p className="mt-1 text-sm font-semibold text-terra-escura">{p.dica}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-areia/60 p-3">Neste mês, nenhuma planta da nossa lista é indicada para a região. Experimente outro mês.</p>
        ))}
      </div>

      {/* Tabela completa: sempre no HTML (funciona sem JavaScript e serve para imprimir) */}
      <details className="mt-4 rounded-2xl border-2 border-areia p-3">
        <summary className="min-h-10 cursor-pointer font-bold text-folha">Ver o calendário completo</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Época de plantio por região</caption>
            <thead>
              <tr>
                <th scope="col" className="p-1.5">Planta</th>
                {Object.values(REGIOES).map((r) => <th key={r} scope="col" className="p-1.5">{r}</th>)}
                <th scope="col" className="p-1.5">Colheita</th>
              </tr>
            </thead>
            <tbody>
              {PLANTAS.map((p) => (
                <tr key={p.id} className="border-t border-areia">
                  <th scope="row" className="p-1.5 font-semibold">{p.nome}</th>
                  {(Object.keys(REGIOES) as Regiao[]).map((r) => <td key={r} className="p-1.5">{epocaTexto(p.epocas[r])}</td>)}
                  <td className="p-1.5 whitespace-nowrap">{p.colheita[0]} a {p.colheita[1]} dias</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <p className="mt-3 text-xs text-tinta-suave">Fonte: {FONTE_CALENDARIO}</p>
    </Moldura>
  );
}
