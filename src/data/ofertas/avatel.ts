import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * TARIFAS AVATEL
 * Fuente: campaña «Nueva campaña en JSMILE» de Avatel Telecom (octubre de 2026).
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su bloque.
 * (Las comisiones del folleto son internas y no se muestran en la web.)
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil", valor: v });

const PRIME = "Amazon Prime 12 meses";
const FIJO = "Línea fija con llamadas ilimitadas a fijos y 60 min a móviles.";

export const AVATEL_VIGENCIA = "Campaña Avatel en JSMILE";

export const AVATEL_GRUPOS: GrupoOfertas[] = [
  { id: "conecta", titulo: "Fibra, fijo y móvil", corto: "Packs Conecta" },
  {
    id: "lineas-adicionales",
    complemento: true,
    titulo: "Líneas móviles adicionales",
    corto: "Líneas adicionales",
    nota: "Para añadir a tu pack Conecta de Avatel.",
  },
];

export const AVATEL_OFERTAS: Oferta[] = [
  {
    id: "avatel-conecta-sencillo", grupo: "conecta", producto: "fibra-movil", nombre: "Conecta Sencillo: Fibra 1 Gb + fijo + 100 GB",
    precioMensual: 24.99, detalles: [fibra("1 Gb"), movil("100 GB")], etiquetas: [PRIME],
    condiciones: `${FIJO} 1 línea móvil con 100 GB acumulables.`,
  },
  {
    id: "avatel-conecta-doble", grupo: "conecta", producto: "fibra-movil", nombre: "Conecta Doble: Fibra 1 Gb + fijo + 2 líneas de 100 GB",
    precioMensual: 34.99, detalles: [fibra("1 Gb"), movil("100 GB"), movil("100 GB")], etiquetas: [PRIME],
    condiciones: `${FIJO} 2 líneas móviles con 100 GB acumulables cada una.`,
  },
  {
    id: "avatel-conecta-sin-limites", grupo: "conecta", producto: "fibra-movil", nombre: "Conecta Sin Límites: Fibra 1 Gb + fijo + 2 líneas ilimitadas",
    precioMensual: 39.99, detalles: [fibra("1 Gb"), movil("Ilimitados"), movil("Ilimitados")], etiquetas: [PRIME],
    condiciones: `${FIJO} 2 líneas móviles con GB ilimitados.`,
  },

  // Líneas móviles adicionales
  {
    id: "avatel-linea-25", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 25 GB",
    precioMensual: 5, detalles: [movil("25 GB")],
  },
  {
    id: "avatel-linea-50", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 50 GB",
    precioMensual: 7.5, detalles: [movil("50 GB")],
  },
  {
    id: "avatel-linea-100", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 100 GB acumulables",
    precioMensual: 5, detalles: [movil("100 GB")], condiciones: "Datos acumulables.",
  },
  {
    id: "avatel-linea-ilimitada", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional GB ilimitados",
    precioMensual: 10, detalles: [movil("Ilimitados")],
    condiciones: "Entre 10 y 12 € al mes según el pack contratado.",
  },
];
