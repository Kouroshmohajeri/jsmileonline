import type { Detalle, Oferta } from "../tipos";

/**
 * TARIFAS ORANGE
 * Fuente: ofertas de Orange que nos pasa JSMILE (diciembre de 2026).
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su bloque.
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil", valor: v });

export const ORANGE_VIGENCIA = "Ofertas de Orange en JSMILE (diciembre de 2026)";

export const ORANGE_OFERTAS: Oferta[] = [
  {
    id: "orange-600-futbol", producto: "fibra-movil-tv", nombre: "Fibra 600 Mb + línea ilimitada + Todo el Fútbol",
    precioMensual: 103, detalles: [fibra("600 Mb"), movil("Ilimitados")], etiquetas: ["Fútbol"],
    condiciones: "Incluye Orange TV, SkyShowtime y Todo el Fútbol.",
  },
  {
    id: "orange-1gb-plataformas", producto: "fibra-movil-tv", nombre: "Fibra 1 Gb + línea ilimitada + plataformas",
    precioMensual: 101, detalles: [fibra("1 Gb"), movil("Ilimitados")],
    condiciones: "Incluye Orange TV, SkyShowtime, Netflix, Prime Video, Disney+ y HBO Max.",
  },
];
