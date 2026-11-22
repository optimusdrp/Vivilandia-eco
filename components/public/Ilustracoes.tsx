/**
 * Ilustrações próprias da Vivilândia, desenhadas em SVG (leves, nítidas em qualquer tela
 * e sem imagens de terceiros). Todas são decorativas (aria-hidden): o texto da página
 * carrega o sentido, para leitores de tela não lerem desenhos.
 *
 * As classes "balanco", "vapor" e "sol-gira" só animam quando a pessoa não pediu
 * menos movimento (ver app/globals.css).
 */

type Props = { className?: string };

/** Marca: broto com duas folhas dentro de um círculo de terra. */
export function MarcaBroto({ className }: Props) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="var(--color-areia)" />
      <path d="M8 34c5-4 27-4 32 0v3a16 16 0 0 1-32 0z" fill="var(--color-terra)" />
      <path d="M24 34V20" stroke="var(--color-folha)" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 24c-8 0-11-6-11-10 6 0 11 3 11 10z" fill="var(--color-broto)" />
      <path d="M24 21c7 0 10-6 10-10-6 0-10 3-10 10z" fill="var(--color-folha)" />
    </svg>
  );
}

/** Cena principal: sol, canteiro com brotos, cenoura colhida e panela no fogo. */
export function CenaHorta({ className }: Props) {
  return (
    <svg viewBox="0 0 520 420" className={className} aria-hidden="true" focusable="false">
      {/* Recorte com cantos arredondados: nada do desenho "vaza" da moldura. */}
      <defs>
        <clipPath id="moldura-horta">
          <rect x="0" y="0" width="520" height="420" rx="40" />
        </clipPath>
      </defs>
      <g clipPath="url(#moldura-horta)">
      {/* céu */}
      <rect x="0" y="0" width="520" height="420" fill="var(--color-ceu)" />
      {/* sol */}
      <g className="sol-gira">
        <circle cx="420" cy="92" r="44" fill="var(--color-milho)" />
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI) / 5;
          return (
            <line
              key={i}
              x1={420 + Math.cos(a) * 56}
              y1={92 + Math.sin(a) * 56}
              x2={420 + Math.cos(a) * 70}
              y2={92 + Math.sin(a) * 70}
              stroke="var(--color-milho)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          );
        })}
      </g>
      {/* nuvem */}
      <path d="M70 110a26 26 0 0 1 50-10 20 20 0 0 1 30 18H70z" fill="#fff" opacity=".9" />
      {/* colinas */}
      <path d="M0 260c90-50 180-50 260-10s170 30 260-20v190H0z" fill="var(--color-broto)" opacity=".55" />
      {/* canteiro de terra */}
      <path d="M30 300c60-24 400-24 460 0v80a40 40 0 0 1-40 40H70a40 40 0 0 1-40-40z" fill="var(--color-terra)" />
      <path d="M60 318c50-12 350-12 400 0" stroke="var(--color-terra-escura)" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* brotos (balançam com o vento) */}
      {[
        { x: 110, c: "balanco" },
        { x: 190, c: "balanco balanco-2" },
        { x: 270, c: "balanco balanco-3" },
      ].map(({ x, c }) => (
        <g key={x} className={c}>
          <path d={`M${x} 300v-58`} stroke="var(--color-folha)" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${x} 262c-26 0-36-18-36-30 20 0 36 10 36 30z`} fill="var(--color-broto)" />
          <path d={`M${x} 252c24 0 34-18 34-30-20 0-34 10-34 30z`} fill="var(--color-folha)" />
        </g>
      ))}

      {/* cenoura colhida, apoiada no canteiro */}
      <g transform="translate(-24 0) rotate(-28 360 280)">
        <path d="M340 250h40l-20 92z" fill="#ec8a2c" />
        <path d="M346 266h12M352 284h12M356 302h8" stroke="#c96f1c" strokeWidth="4" strokeLinecap="round" />
        <path d="M360 250c-6-22-18-26-24-28 4 10 6 20 24 28zM360 250c0-24 8-32 12-36 2 12 0 24-12 36zM360 250c8-18 22-20 28-20-4 10-12 18-28 20z" fill="var(--color-folha)" />
      </g>

      {/* panela no fogo, com vapor */}
      <g>
        <path d="M410 312h80v40a20 20 0 0 1-20 20h-40a20 20 0 0 1-20-20z" fill="var(--color-tinta)" />
        <rect x="402" y="304" width="96" height="12" rx="6" fill="var(--color-tinta-suave)" />
        <path d="M398 324h-10M502 324h10" stroke="var(--color-tinta)" strokeWidth="6" strokeLinecap="round" />
        <g className="vapor" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
          <path d="M432 292c-8-10 8-16 0-28" />
          <path d="M452 288c-8-10 8-16 0-28" />
          <path d="M472 292c-8-10 8-16 0-28" />
        </g>
      </g>
      </g>
    </svg>
  );
}

/** Ícone do pilar Plantar: mão com semente e broto. */
export function IconePlantar({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill="var(--color-ceu)" />
      <path d="M12 44c8-5 32-5 40 0v4a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="var(--color-terra)" />
      <path d="M32 44V28" stroke="var(--color-folha)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M32 33c-9 0-12-7-12-11 7 0 12 4 12 11zM32 30c8 0 11-7 11-11-7 0-11 4-11 11z" fill="var(--color-broto)" />
    </svg>
  );
}

/** Ícone do pilar Colher: cesta com tomate e folhas. */
export function IconeColher({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill="var(--color-areia)" />
      <circle cx="26" cy="30" r="8" fill="#e2553b" />
      <circle cx="38" cy="29" r="7" fill="var(--color-milho)" />
      <path d="M24 22c2-3 5-3 6 0" stroke="var(--color-folha)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M14 34h36l-4 16a4 4 0 0 1-4 3H22a4 4 0 0 1-4-3z" fill="var(--color-terra)" />
      <path d="M20 40h24M22 46h20" stroke="var(--color-terra-escura)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Ícone do pilar Cozinhar: panela com colher de pau. */
export function IconeCozinhar({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill="#fbe1c9" />
      <path d="M40 10l-8 22" stroke="#a87443" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 32h32v12a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8z" fill="var(--color-folha)" />
      <rect x="13" y="29" width="38" height="6" rx="3" fill="var(--color-folha-escura)" />
      <path d="M26 24c-3-4 3-6 0-10M34 24c-3-4 3-6 0-10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".8" />
    </svg>
  );
}
