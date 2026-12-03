import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * TARIFAS O2
 * Fuente: folleto «Tarifas O2», vigentes desde el 8 de julio de 2026.
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su línea.
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil 5G+", valor: v });
const tv = (v: string): Detalle => ({ etiqueta: "TV", valor: v });

const NUEVA = "Nueva";
/** Las ofertas de más de 45 €/mes incluyen 1 terminal a coste 0 */
const TERMINAL = "1 terminal a coste 0";
const UMBRAL_TERMINAL = 45;

export const O2_VIGENCIA = "Tarifas vigentes desde el 8 de julio de 2026";

export const O2_GRUPOS: GrupoOfertas[] = [
  { id: "tv-mplus", titulo: "Fibra, móvil y Movistar Plus+", corto: "Con Movistar Plus+" },
  { id: "tv-disney", titulo: "Fibra, móvil, Movistar Plus+ y Disney+", corto: "+ Disney+" },
  { id: "tv-netflix", titulo: "Fibra, móvil, Movistar Plus+ y Netflix", corto: "+ Netflix" },
  { id: "tv-todo", titulo: "Fibra, móvil, Movistar Plus+, Netflix y Disney+", corto: "+ Netflix y Disney+" },
  { id: "fibra-movil", titulo: "Fibra y móvil" },
  { id: "solo-fibra", titulo: "Solo fibra" },
  {
    id: "segunda-residencia",
    titulo: "Fibra segunda residencia",
    corto: "Segunda residencia",
    nota: "Para clientes de Fibra y Móvil, con o sin TV, que necesitan fibra en su segunda residencia.",
  },
  {
    id: "lineas-adicionales",
    complemento: true,
    titulo: "Líneas móviles adicionales",
    corto: "Líneas adicionales",
    nota: "Para clientes de Fibra y Móvil, con o sin TV, que necesitan más líneas móviles.",
  },
];

const o = (
  id: string,
  grupo: string,
  producto: string,
  nombre: string,
  precio: number,
  detalles: Detalle[],
  etiquetas?: string[],
): Oferta => {
  const lista = [...(etiquetas ?? [])];
  if (precio > UMBRAL_TERMINAL) lista.push(TERMINAL);
  return { id: `o2-${id}`, grupo, producto, nombre, precioMensual: precio, detalles, etiquetas: lista.length ? lista : undefined };
};

export const O2_OFERTAS: Oferta[] = [
  // Fibra, móvil y TV
  o("600-35-mplus", "tv-mplus", "fibra-movil-tv", "Fibra 600 Mb + 35 GB + Movistar Plus+", 38, [fibra("600 Mb"), movil("35 GB"), tv("Movistar Plus+")]),
  o("1gb-350-mplus", "tv-mplus", "fibra-movil-tv", "Fibra 1 Gb + 350 GB + Movistar Plus+", 50, [fibra("1 Gb"), movil("350 GB"), tv("Movistar Plus+")]),
  o("600-60-disney", "tv-disney", "fibra-movil-tv", "Fibra 600 Mb + 60 GB + Movistar Plus+ y Disney+", 45, [fibra("600 Mb"), movil("60 GB"), tv("Movistar Plus+ y Disney+")], [NUEVA]),
  o("1gb-375-disney", "tv-disney", "fibra-movil-tv", "Fibra 1 Gb + 375 GB + Movistar Plus+ y Disney+", 56, [fibra("1 Gb"), movil("375 GB"), tv("Movistar Plus+ y Disney+")], [NUEVA]),
  o("600-60-netflix", "tv-netflix", "fibra-movil-tv", "Fibra 600 Mb + 60 GB + Movistar Plus+ y Netflix", 47, [fibra("600 Mb"), movil("60 GB"), tv("Movistar Plus+ y Netflix")]),
  o("1gb-375-netflix", "tv-netflix", "fibra-movil-tv", "Fibra 1 Gb + 375 GB + Movistar Plus+ y Netflix", 58, [fibra("1 Gb"), movil("375 GB"), tv("Movistar Plus+ y Netflix")]),
  o("600-60-todo", "tv-todo", "fibra-movil-tv", "Fibra 600 Mb + 60 GB + Movistar Plus+, Netflix y Disney+", 52, [fibra("600 Mb"), movil("60 GB"), tv("Movistar Plus+, Netflix y Disney+")], [NUEVA]),
  o("1gb-375-todo", "tv-todo", "fibra-movil-tv", "Fibra 1 Gb + 375 GB + Movistar Plus+, Netflix y Disney+", 62, [fibra("1 Gb"), movil("375 GB"), tv("Movistar Plus+, Netflix y Disney+")], [NUEVA]),

  // Fibra y móvil
  o("600-60", "fibra-movil", "fibra-movil", "Fibra 600 Mb + 60 GB", 35, [fibra("600 Mb"), movil("60 GB")]),
  o("600-10-40", "fibra-movil", "fibra-movil", "Fibra 600 Mb + 2 líneas (10 GB y 40 GB)", 35, [fibra("600 Mb"), movil("10 GB"), movil("40 GB")]),
  o("1gb-120", "fibra-movil", "fibra-movil", "Fibra 1 Gb + 120 GB", 38, [fibra("1 Gb"), movil("120 GB")]),

  // Solo fibra
  o("fibra-600", "solo-fibra", "fibra", "Fibra 600 Mb", 27, [fibra("600 Mb")]),
  o("fibra-1gb", "solo-fibra", "fibra", "Fibra 1 Gb", 31, [fibra("1 Gb")]),

  // Fibra segunda residencia
  o("2res-300", "segunda-residencia", "fibra", "Fibra segunda residencia 300 Mb", 15, [fibra("300 Mb")]),
  o("2res-600", "segunda-residencia", "fibra", "Fibra segunda residencia 600 Mb", 20, [fibra("600 Mb")]),
  o("2res-1gb", "segunda-residencia", "fibra", "Fibra segunda residencia 1 Gb", 27, [fibra("1 Gb")]),

  // Líneas móviles adicionales
  o("linea-40", "lineas-adicionales", "movil", "Línea adicional 40 GB", 5, [movil("40 GB")]),
  o("linea-150", "lineas-adicionales", "movil", "Línea adicional 150 GB", 10, [movil("150 GB")]),
  o("linea-300", "lineas-adicionales", "movil", "Línea adicional 300 GB", 15, [movil("300 GB")]),
];
