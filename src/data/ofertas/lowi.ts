import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * TARIFAS LOWI
 * Fuente: tarifas de Lowi que nos pasa JSMILE (diciembre de 2026).
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su bloque.
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil", valor: v });

export const LOWI_VIGENCIA = "Tarifas de Lowi en JSMILE (diciembre de 2026)";

export const LOWI_GRUPOS: GrupoOfertas[] = [
  { id: "fibra-movil", titulo: "Fibra y móvil", corto: "Fibra y móvil" },
  {
    id: "tv",
    complemento: true,
    titulo: "Añade TV",
    corto: "Añade TV",
    nota: "Plataformas para añadir a tu fibra y móvil de Lowi. El precio se suma a tu cuota.",
  },
];

export const LOWI_OFERTAS: Oferta[] = [
  {
    id: "lowi-600-50", grupo: "fibra-movil", producto: "fibra-movil", nombre: "Fibra 600 Mb + 50 GB",
    precioMensual: 30, detalles: [fibra("600 Mb"), movil("50 GB")],
  },
  {
    id: "lowi-600-150", grupo: "fibra-movil", producto: "fibra-movil", nombre: "Fibra 600 Mb + 150 GB",
    precioMensual: 35, detalles: [fibra("600 Mb"), movil("150 GB")],
  },
  {
    id: "lowi-1gb-100", grupo: "fibra-movil", producto: "fibra-movil", nombre: "Fibra 1 Gb + 100 GB",
    precioMensual: 36, detalles: [fibra("1 Gb"), movil("100 GB")],
  },

  // Añade TV
  { id: "lowi-tv-hbo", grupo: "tv", producto: "fibra-movil-tv", nombre: "HBO Max", precioMensual: 6, detalles: [] },
  { id: "lowi-tv-disney", grupo: "tv", producto: "fibra-movil-tv", nombre: "Disney+", precioMensual: 6, detalles: [] },
  { id: "lowi-tv-netflix", grupo: "tv", producto: "fibra-movil-tv", nombre: "Netflix", precioMensual: 8, detalles: [] },
  { id: "lowi-tv-prime", grupo: "tv", producto: "fibra-movil-tv", nombre: "Prime Video", precioMensual: 4, detalles: [] },
];
