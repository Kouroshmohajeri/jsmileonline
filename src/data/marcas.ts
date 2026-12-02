/**
 * Logotipos de las compañías.
 * Archivos: /public/logos/marcas/<slug>.png (silueta, se pinta en el color de la web)
 *       y /public/logos/marcas/<slug>-color.png (colores reales, se ven al pasar el ratón).
 * `ratio` = ancho / alto del logotipo; sirve para que todos se vean con el mismo peso visual.
 * Para añadir uno: guarda el PNG con el mismo slug que la compañía y añade aquí su ratio.
 */
export const MARCAS: Record<string, number> = {
  wibe: 1.781,
  o2: 1.0,
  lowi: 2.381,
  avatel: 3.469,
  orange: 1.0,
  movistar: 4.119,
  vodafone: 3.938,
  finetwork: 4.069,
  iberdrola: 3.994,
  endesa: 4.812,
  "gana-energia": 4.831,
  segurma: 5.487,
  "3d-seguridad": 5.256,
  verisure: 4.531,
  adt: 0.988,
  prosegur: 5.3,
};

export interface LogoInfo {
  /** Silueta (se pinta en el color de la web) */
  src: string;
  /** Versión a todo color, visible al pasar el ratón: /public/logos/marcas/<slug>-color.png */
  srcColor: string;
  ratio: number;
  /** Alto en em para que logos anchos y cuadrados pesen lo mismo */
  alto: number;
}

export function logoMarca(slug: string): LogoInfo | undefined {
  const ratio = MARCAS[slug];
  if (!ratio) return undefined;
  return { src: `/logos/marcas/${slug}.png`, srcColor: `/logos/marcas/${slug}-color.png`, ratio, alto: Math.min(1.55, 2 / Math.sqrt(ratio)) };
}
