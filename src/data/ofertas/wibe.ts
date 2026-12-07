import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * TARIFAS WIBE
 * Fuente: https://www.wibeonline.es/planes (consultada el 1 de diciembre de 2026).
 * Para cambiar un precio, edita `precioMensual`. Para quitar una oferta, borra su bloque.
 */

const fibra = (v: string): Detalle => ({ etiqueta: "Fibra", valor: v });
const movil = (v: string): Detalle => ({ etiqueta: "Móvil", valor: v });

const MAS_ELEGIDO = "Más elegido";

export const WIBE_GRUPOS: GrupoOfertas[] = [
  { id: "fibra-600", titulo: "Fibra 600 Mb y móvil", corto: "Fibra 600 Mb" },
  { id: "fibra-1gb", titulo: "Fibra 1 Gb y móvil", corto: "Fibra 1 Gb" },
  {
    id: "lineas-adicionales",
    complemento: true,
    titulo: "Líneas móviles adicionales",
    corto: "Líneas adicionales",
    nota: "Para añadir a tu fibra y móvil de WiBe. Puedes combinar varias.",
  },
];

export const WIBE_OFERTAS: Oferta[] = [
  // Fibra 600 Mb
  {
    id: "wibe-600-30", grupo: "fibra-600", producto: "fibra-movil", nombre: "Fibra 600 Mb + 30 GB",
    precioMensual: 29.9, detalles: [fibra("600 Mb"), movil("30 GB")],
    condiciones: "1 línea con 30 GB. Llamadas ilimitadas.",
  },
  {
    id: "wibe-600-60", grupo: "fibra-600", producto: "fibra-movil", nombre: "Fibra 600 Mb + 60 GB",
    precioMensual: 35, detalles: [fibra("600 Mb"), movil("60 GB")], etiquetas: [MAS_ELEGIDO],
    condiciones: "1 línea con 60 GB o 2 líneas con 30 GB cada una. Llamadas ilimitadas.",
  },
  {
    id: "wibe-600-150", grupo: "fibra-600", producto: "fibra-movil", nombre: "Fibra 600 Mb + 150 GB",
    precioMensual: 39, precioNota: "antes 42 €", detalles: [fibra("600 Mb"), movil("150 GB")],
    etiquetas: [MAS_ELEGIDO, "Oferta limitada"],
    promocion: "Solo este mes: ahorra 3 € al mes.",
    condiciones: "1 línea con 150 GB.",
  },
  {
    id: "wibe-600-ilimitada", grupo: "fibra-600", producto: "fibra-movil", nombre: "Fibra 600 Mb + GB ilimitados",
    precioMensual: 48, detalles: [fibra("600 Mb"), movil("Ilimitados")],
    condiciones: "1 línea con GB ilimitados. Llamadas ilimitadas.",
  },

  // Fibra 1 Gb
  {
    id: "wibe-1gb-30", grupo: "fibra-1gb", producto: "fibra-movil", nombre: "Fibra 1 Gb + 30 GB",
    precioMensual: 35, detalles: [fibra("1 Gb"), movil("30 GB")],
    condiciones: "1 línea con 30 GB. Llamadas ilimitadas.",
  },
  {
    id: "wibe-1gb-60", grupo: "fibra-1gb", producto: "fibra-movil", nombre: "Fibra 1 Gb + 60 GB",
    precioMensual: 39, detalles: [fibra("1 Gb"), movil("60 GB")], etiquetas: [MAS_ELEGIDO],
    condiciones: "1 línea con 60 GB o 2 líneas con 30 GB cada una. Llamadas ilimitadas.",
  },
  {
    id: "wibe-1gb-ilimitada", grupo: "fibra-1gb", producto: "fibra-movil", nombre: "Fibra 1 Gb + GB ilimitados",
    precioMensual: 52, detalles: [fibra("1 Gb"), movil("Ilimitados")],
    condiciones: "1 línea con GB ilimitados. Llamadas ilimitadas.",
  },

  // Líneas móviles adicionales
  {
    id: "wibe-linea-30", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 30 GB acumulables",
    precioMensual: 3, detalles: [movil("30 GB")], condiciones: "Datos acumulables.",
  },
  {
    id: "wibe-linea-30-20", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 30 GB + 20 GB acumulables",
    precioMensual: 5.9, detalles: [movil("30 + 20 GB")], condiciones: "Datos acumulables.",
  },
  {
    id: "wibe-linea-60", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 60 GB acumulables",
    precioMensual: 11, detalles: [movil("60 GB")], condiciones: "Datos acumulables.",
  },
  {
    id: "wibe-linea-150-int", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional 150 GB + 1000 min internacionales",
    precioMensual: 15, detalles: [movil("150 GB")], condiciones: "Incluye 1000 minutos de llamadas internacionales.",
  },
  {
    id: "wibe-linea-ilimitada", grupo: "lineas-adicionales", producto: "fibra-movil", nombre: "Línea adicional GB y llamadas ilimitadas",
    precioMensual: 24, detalles: [movil("Ilimitados")], condiciones: "GB y llamadas ilimitadas.",
  },
];
