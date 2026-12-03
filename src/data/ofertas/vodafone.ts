import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * TARIFAS VODAFONE · PROMO FLASH (IVA incluido)
 * Fuente: presentación de Vodafone «Promo Flash», diapositiva 10 (diciembre de 2026).
 * Solo para clientes que vienen de R, Telecable o Euskaltel en Galicia, La Rioja, País Vasco,
 * Asturias, Navarra y Burgos. Permanencia de 12 meses.
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su bloque.
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil", valor: v });
const permanencia: Detalle = { etiqueta: "Permanencia", valor: "12 meses" };

const TRY_BUY =
  "Try&Buy: fibra de 1 Gb + Secure Net al precio de 600 Mb durante 3 meses. Desde el tercer mes, +11 € al mes si sigues con 1 Gb.";
const INCLUYE = "Incluye fijo, 2 líneas de 160 GB y Vodafone TV con deco.";

export const VODAFONE_VIGENCIA =
  "Promo Flash, IVA incluido. Solo para clientes que vienen de R, Telecable o Euskaltel en Galicia, La Rioja, País Vasco, Asturias, Navarra y Burgos. Permanencia de 12 meses.";

export const VODAFONE_GRUPOS: GrupoOfertas[] = [
  {
    id: "one",
    titulo: "ONE x2 160 GB: fibra, fijo, 2 líneas y TV",
    corto: "Paquetes ONE",
    nota: `Fibra 600 Mb, fijo, 2 líneas de 160 GB y Vodafone TV con deco. Elige una plataforma. ${TRY_BUY}`,
  },
  {
    id: "mejoras",
    complemento: true,
    titulo: "Mejoras y líneas adicionales",
    corto: "Líneas adicionales",
    nota: "Para añadir a tu paquete ONE de Vodafone.",
  },
];

const one = (id: string, plataforma: string, precio: number): Oferta => ({
  id: `vodafone-one-${id}`,
  grupo: "one",
  producto: "fibra-movil-tv",
  nombre: `ONE 600 Mb + fijo + 2 líneas 160 GB + ${plataforma}`,
  precioMensual: precio,
  detalles: [fibra("600 Mb"), movil("160 GB"), movil("160 GB"), permanencia],
  condiciones: INCLUYE,
});

export const VODAFONE_OFERTAS: Oferta[] = [
  one("prime", "Prime Video", 51),
  one("hbo", "HBO Max", 53),
  one("disney", "Disney+", 53),
  one("netflix", "Netflix", 54),

  // Mejoras y líneas adicionales
  {
    id: "vodafone-ilimitadas", grupo: "mejoras", producto: "fibra-movil", nombre: "Mejora ambas líneas a ilimitadas",
    precioMensual: 5, detalles: [movil("Ilimitados"), movil("Ilimitados")],
  },
  {
    id: "vodafone-linea-igual", grupo: "mejoras", producto: "fibra-movil", nombre: "2.ª o 3.ª línea igual a la principal (160 GB o ilimitada)",
    precioMensual: 6, detalles: [movil("160 GB o ilimitada")],
    condiciones: "Siempre que sea igual que la línea principal del paquete.",
  },
  {
    id: "vodafone-linea-10", grupo: "mejoras", producto: "fibra-movil", nombre: "Línea adicional 10 GB + 50 minutos",
    precioMensual: 2, detalles: [movil("10 GB")],
  },
  {
    id: "vodafone-linea-60", grupo: "mejoras", producto: "fibra-movil", nombre: "Línea adicional 60 GB",
    precioMensual: 8.5, detalles: [movil("60 GB")],
  },
  {
    id: "vodafone-linea-160", grupo: "mejoras", producto: "fibra-movil", nombre: "Línea adicional 160 GB",
    precioMensual: 11, detalles: [movil("160 GB")],
  },
  {
    id: "vodafone-linea-ilimitada", grupo: "mejoras", producto: "fibra-movil", nombre: "Línea adicional ilimitada",
    precioMensual: 16, detalles: [movil("Ilimitados")],
  },
];
