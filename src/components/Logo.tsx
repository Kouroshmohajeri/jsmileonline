import { LOGO_J, LOGO_SWOOSH, LOGO_TAGLINE, LOGO_VIEWBOX, LOGO_WORD } from "./logo-paths";

interface Props {
  /** "color": marino + cian (sobre fondo claro). "inverso": blanco + cian (sobre marino). */
  variante?: "color" | "inverso";
  className?: string;
  /** Oculta el lema "Less is more" (útil en tamaños pequeños) */
  sinLema?: boolean;
  titulo?: string;
}

export function Logo({ variante = "color", className, sinLema = false, titulo = "JSMILE Online" }: Props) {
  const tinta = variante === "inverso" ? "var(--color-field-ink)" : "var(--color-brand-navy)";
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role="img" aria-label={titulo}>
      <path className="logo-j" fill="var(--color-brand-cyan)" fillRule="evenodd" d={LOGO_J} />
      <path className="logo-word" fill={tinta} fillRule="evenodd" d={LOGO_WORD} />
      {!sinLema && (
        <>
          <path className="logo-tagline" fill={tinta} fillRule="evenodd" d={LOGO_TAGLINE} />
          <path className="logo-swoosh" fill="var(--color-brand-cyan)" fillRule="evenodd" d={LOGO_SWOOSH} />
        </>
      )}
    </svg>
  );
}
