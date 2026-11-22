/**
 * Moldura comum das experiências interativas: título, pilar, texto curto para os pais
 * e o aviso para quem está sem JavaScript (o conteúdo continua visível; só a interação para).
 */
export function Moldura({
  id,
  pilar,
  titulo,
  texto,
  semJs,
  children,
}: {
  id: string;
  pilar: string;
  titulo: string;
  texto: string;
  semJs: string;
  children: React.ReactNode;
}) {
  return (
    <article id={id} aria-labelledby={`${id}-titulo`} className="flex min-w-0 flex-col rounded-[var(--radius-bolha)] bg-white p-5 shadow-sm sm:p-7">
      <p className="text-sm font-extrabold tracking-wider text-terra uppercase">{pilar}</p>
      <h3 id={`${id}-titulo`} className="mt-1 text-2xl font-semibold sm:text-3xl">
        {titulo}
      </h3>
      <p className="mt-2 text-tinta-suave">{texto}</p>
      <noscript>
        <p className="mt-3 rounded-2xl bg-areia/70 p-3 text-sm font-semibold text-tinta">{semJs}</p>
      </noscript>
      <div className="mt-5 min-w-0 flex-1">{children}</div>
    </article>
  );
}

/** Botão grande e redondo usado nas experiências (alvo de toque de pelo menos 48 px). */
export const botaoClaro =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 border-folha px-5 font-extrabold text-folha hover:bg-folha hover:text-white disabled:opacity-50";
export const botaoCheio =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-terra px-5 font-extrabold text-white hover:bg-terra-escura disabled:opacity-50";
