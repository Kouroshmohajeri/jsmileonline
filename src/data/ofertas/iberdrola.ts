import type { GrupoOfertas, Oferta } from "../tipos";

/**
 * PLANES IBERDROLA (sin precio publicado en la web: el cliente envía su factura
 * por WhatsApp y le preparamos una comparativa con su consumo real).
 */

export const IBERDROLA_VIGENCIA = "Envíanos tu factura y te decimos cuánto ahorrarías con cada plan";

export const IBERDROLA_GRUPOS: GrupoOfertas[] = [{ id: "luz", titulo: "Planes de luz", corto: "Luz" }];

export const IBERDROLA_OFERTAS: Oferta[] = [
  {
    id: "iberdrola-ahorro-inteligente-8h",
    grupo: "luz",
    producto: "luz",
    nombre: "Plan Ahorro Inteligente 8 Horas",
    precioMensual: null,
    pideFactura: true,
    detalles: [
      { etiqueta: "Ideal si", valor: "Tu consumo se concentra en unas horas del día" },
    ],
    etiquetas: ["8 horas a mejor precio"],
    condiciones:
      "Iberdrola detecta cada día tus 8 horas de mayor consumo y te las cobra a precio reducido. Necesita contador inteligente.",
  },
  {
    id: "iberdrola-impulsa-24h",
    grupo: "luz",
    producto: "luz",
    nombre: "Plan Impulsa 24h",
    precioMensual: null,
    pideFactura: true,
    detalles: [{ etiqueta: "Ideal si", valor: "Quieres pagar lo mismo a cualquier hora" }],
    etiquetas: ["Precio fijo 24 h"],
    condiciones: "Un único precio de la luz las 24 horas, fijo durante 12 meses. Para hogares y pequeños negocios.",
  },
];
