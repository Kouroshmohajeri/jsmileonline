import type { GrupoOfertas, Oferta } from "../tipos";

/**
 * OFERTAS CON FÚTBOL (sin precio publicado: se muestran como «Consúltanos»)
 * Se usan en Vodafone, Orange y Movistar. Para poner un precio, cambia `precioMensual: null` por el importe.
 */

export const FUTBOL_GRUPOS: GrupoOfertas[] = [
  { id: "futbol-casa", titulo: "Fútbol en casa", corto: "Para casa" },
  {
    id: "futbol-bares",
    titulo: "Fútbol para bares y negocios",
    corto: "Para bares y negocios",
    nota: "Para bares, restaurantes y locales abiertos al público. Te preparamos la oferta según tu negocio.",
  },
];

export const FUTBOL_VIGENCIA = "Precio según tu dirección y lo que necesites: consúltanos sin compromiso";

export function ofertasFutbol(slug: string): Oferta[] {
  return [
    {
      id: `${slug}-futbol-casa`,
      grupo: "futbol-casa",
      producto: "fibra-movil-tv",
      nombre: "Fibra, móvil y fútbol para casa",
      precioMensual: null,
      detalles: [{ etiqueta: "Incluye", valor: "Fibra, móvil y TV con fútbol" }],
      etiquetas: ["Fútbol"],
      condiciones: "Te explicamos los paquetes de fútbol disponibles y el precio para tu dirección.",
    },
    {
      id: `${slug}-futbol-bares`,
      grupo: "futbol-bares",
      producto: "fibra-movil-tv",
      nombre: "Fútbol para bares y negocios",
      precioMensual: null,
      detalles: [{ etiqueta: "Incluye", valor: "Fútbol para emitir en tu local" }],
      etiquetas: ["Fútbol", "Negocios"],
      condiciones: "Oferta para locales con licencia de emisión pública. Te asesoramos y preparamos el presupuesto.",
    },
  ];
}
