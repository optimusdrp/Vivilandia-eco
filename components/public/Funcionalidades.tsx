/**
 * Cartões do que a Vivilândia reúne, com o selo de situação vindo de lib/plataforma.ts.
 * "Experimente aqui" leva à amostra na própria página; "Em preparação" diz a verdade
 * sobre o que ainda está sendo construído (nada de prometer o que não existe).
 */
import { FUNCIONALIDADES, SELO, type Funcionalidade, type Publico } from "@/lib/plataforma";

function Cartao({ f }: { f: Funcionalidade }) {
  const experimente = f.situacao === "experimente";
  return (
    <li className="flex min-w-0 flex-col rounded-[var(--radius-bolha)] border-2 border-areia bg-white p-5" data-situacao={f.situacao}>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-extrabold ${experimente ? "bg-broto/40 text-folha-escura" : "bg-areia text-tinta-suave"}`}
        >
          {SELO[f.situacao]}
        </span>
        {f.exclusivo && <span className="rounded-full bg-milho/40 px-3 py-1 text-xs font-extrabold text-folha-escura">Diferencial Vivilândia</span>}
      </div>
      <h3 className="mt-3 font-[family-name:var(--font-texto)] text-lg font-extrabold text-folha-escura">{f.titulo}</h3>
      <p className="mt-1 flex-1 text-tinta-suave">{f.texto}</p>
      {experimente && f.ancora && (
        <a href={f.ancora} className="mt-3 inline-flex min-h-11 items-center font-extrabold text-terra underline underline-offset-4">
          Experimentar agora
        </a>
      )}
    </li>
  );
}

/** Lista de funcionalidades; `publico` filtra para famílias ou escolas (as de "todos" entram sempre). */
export function Funcionalidades({ publico }: { publico?: Publico }) {
  const lista = publico ? FUNCIONALIDADES.filter((f) => f.publico === publico || f.publico === "todos") : FUNCIONALIDADES;
  // As que dá para experimentar vêm primeiro.
  const ordenada = [...lista].sort((a, b) => Number(b.situacao === "experimente") - Number(a.situacao === "experimente"));
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ordenada.map((f) => <Cartao key={f.id} f={f} />)}
    </ul>
  );
}
