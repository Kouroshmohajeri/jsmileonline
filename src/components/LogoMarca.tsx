import type { CSSProperties } from "react";
import { logoMarca } from "@/data/marcas";

interface Props {
  slug: string;
  nombre: string;
  className?: string;
}

/**
 * Logotipo de una compañía en dos capas:
 * - en reposo, pintado con `currentColor` (máscara CSS) para que todos compartan el color de la web;
 * - al pasar el ratón (o con foco) sobre el enlace que lo contiene, aparecen sus colores reales.
 * El tamaño se controla con `font-size` del contenedor.
 */
export function LogoMarca({ slug, nombre, className }: Props) {
  const logo = logoMarca(slug);
  if (!logo) return <span className={`logo-marca logo-marca--texto ${className ?? ""}`}>{nombre}</span>;
  const estilo = {
    "--logo": `url(${logo.src})`,
    "--logo-color": `url(${logo.srcColor})`,
    "--ratio": logo.ratio,
    "--alto": `${logo.alto}em`,
  } as CSSProperties;
  return (
    <span role="img" aria-label={nombre} className={`logo-marca ${className ?? ""}`} style={estilo}>
      <span className="logo-marca__tinta" aria-hidden="true" />
      <span className="logo-marca__color" aria-hidden="true" />
    </span>
  );
}
