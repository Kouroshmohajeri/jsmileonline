import { LOGO_DEGRADADOS, LOGO_PARTES, LOGO_TINTA, LOGO_VIEWBOX, SIMBOLO_VIEWBOX } from "./logo-paths";

interface Props {
  /** "color": sobre fondo claro. "inverso": las partes marino pasan a blanco (sobre fondo oscuro). */
  variante?: "color" | "inverso";
  className?: string;
  /** Solo el símbolo (carita con rayo), sin el texto */
  soloSimbolo?: boolean;
  titulo?: string;
  /** Prefijo único para los degradados cuando hay varios logos en la misma página */
  id?: string;
}

export function Logo({ variante = "color", className, soloSimbolo = false, titulo = "JSMILE Online", id = "lg" }: Props) {
  const tinta = variante === "inverso" ? "var(--color-field-ink)" : `var(--logo-tinta, ${LOGO_TINTA})`;
  const partes = soloSimbolo ? LOGO_PARTES.filter((p) => p.g === "logo-j") : LOGO_PARTES;
  return (
    <svg className={className} viewBox={soloSimbolo ? SIMBOLO_VIEWBOX : LOGO_VIEWBOX} role="img" aria-label={titulo}>
      <defs>
        {LOGO_DEGRADADOS.map((g) => (
          <linearGradient key={g.id} id={`${id}-${g.id}`} gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
            {g.stops.map(([o, c]) => (
              <stop key={o} offset={o} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>
      {partes.map((p, i) => (
        <path
          key={i}
          className={p.t ? `${p.g} logo-tinta` : p.g}
          fill={p.t ? tinta : p.f.replace(/url\(#(g\d+)\)/, `url(#${id}-$1)`)}
          fillRule="evenodd"
          d={p.d}
        />
      ))}
    </svg>
  );
}
