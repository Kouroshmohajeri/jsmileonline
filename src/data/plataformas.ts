/**
 * PLATAFORMAS DE TV (Netflix, Disney+...)
 * Sus logotipos se muestran solos en las ofertas que las nombran (en el nombre, los detalles,
 * las etiquetas o las condiciones). Los archivos están en /public/logos/plataformas/.
 */
export interface Plataforma {
  id: string;
  nombre: string;
  /** Ancho / alto del logotipo */
  ratio: number;
  /** Cómo se reconoce en el texto de la oferta */
  patron: RegExp;
}

export const PLATAFORMAS: Plataforma[] = [
  { id: "mplus", nombre: "Movistar Plus+", ratio: 2.22, patron: /movistar plus\+?/i },
  { id: "netflix", nombre: "Netflix", ratio: 3.7, patron: /netflix/i },
  { id: "disney", nombre: "Disney+", ratio: 1.84, patron: /disney\+?/i },
  { id: "hbo", nombre: "HBO Max", ratio: 2.14, patron: /hbo/i },
  { id: "prime", nombre: "Prime Video", ratio: 3.18, patron: /prime/i },
  { id: "skyshowtime", nombre: "SkyShowtime", ratio: 4.28, patron: /sky\s?showtime/i },
];

/** Plataformas que aparecen en el texto de una oferta, en el orden de PLATAFORMAS */
export function plataformasDe(textos: (string | undefined)[]): Plataforma[] {
  const t = textos.filter(Boolean).join(" ");
  return PLATAFORMAS.filter((p) => p.patron.test(t));
}
