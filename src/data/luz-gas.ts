import type { Servicio } from "./tipos";
import { IBERDROLA_GRUPOS, IBERDROLA_OFERTAS, IBERDROLA_VIGENCIA } from "./ofertas/iberdrola";

/**
 * LUZ Y GAS
 * La opción "Low cost – Estudio gratuito" NO es una compañía: tiene su propia
 * página en /estudio-gratuito y aparece como cuarta opción en la sección.
 */
export const luzGas: Servicio = {
  slug: "luz-gas",
  nombre: "Luz y gas",
  titular: "Paga menos de luz y gas",
  entradilla: "Tarifas de luz y gas de cada compañía, con sus promociones y condiciones.",
  guia: {
    titulo: "Compara tu factura de luz y gas antes de cambiar",
    parrafos: [
      "En luz y gas lo que más ahorra es elegir la tarifa que encaja con tu consumo. Por eso te pedimos una factura reciente: con ella comparamos las tarifas de Iberdrola, Endesa y Gana Energía y te decimos cuánto pagarías con cada una.",
      "El estudio es gratuito y lo hace una persona. Si te conviene cambiar, nos ocupamos del trámite y mantienes el suministro sin cortes.",
    ],
  },
  cta: "Me interesa",
  preguntaProducto: "¿Qué suministro?",
  productos: [
    { id: "luz", nombre: "luz", etiqueta: "Luz" },
    { id: "luz-gas", nombre: "luz y gas", etiqueta: "Luz y gas" },
  ],
  companias: [
    { slug: "iberdrola", nombre: "Iberdrola", prioritaria: true, vigencia: IBERDROLA_VIGENCIA, grupos: IBERDROLA_GRUPOS, ofertas: IBERDROLA_OFERTAS },
    { slug: "endesa", nombre: "Endesa", prioritaria: true, ofertas: [] },
    { slug: "gana-energia", nombre: "Gana Energía", prioritaria: true, ofertas: [] },
  ],
};
