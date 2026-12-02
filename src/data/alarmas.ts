import type { Servicio } from "./tipos";
import { ALARMAS_GRUPOS, ALARMAS_OFERTAS, ALARMAS_VIGENCIA } from "./ofertas/alarmas";

const conOfertas = (slug: string) => ({ vigencia: ALARMAS_VIGENCIA, grupos: ALARMAS_GRUPOS, ofertas: ALARMAS_OFERTAS[slug] ?? [] });

/**
 * ALARMAS
 * Ficha de oferta sugerida: Características, Equipamiento incluido, Cuota mensual,
 * Instalación y condiciones (usa `detalles`, `precioMensual`, `condiciones`).
 */
export const alarmas: Servicio = {
  slug: "alarmas",
  nombre: "Alarmas",
  titular: "Alarmas para tu casa o tu negocio",
  entradilla: "Compara equipos, cuota e instalación. Te preparamos el presupuesto sin compromiso.",
  guia: {
    titulo: "Alarmas con conexión a central para casas y negocios",
    parrafos: [
      "Trabajamos con Segurma, 3D Seguridad, Verisure, ADT y Prosegur. Cada kit incluye fotodetectores (detectores con cámara) y sensores según la compañía, con cuota mensual y, en muchos casos, instalación incluida.",
      "Dinos si es para tu casa o para tu negocio y cuántas estancias quieres proteger. Te comparamos equipos, cuota y permanencia, y te preparamos el presupuesto sin compromiso por WhatsApp.",
    ],
  },
  cta: "Quiero información",
  preguntaProducto: "¿Dónde la necesitas?",
  productos: [
    { id: "hogar", nombre: "una alarma para casa", etiqueta: "Casa" },
    { id: "negocio", nombre: "una alarma para negocio", etiqueta: "Negocio" },
  ],
  companias: [
    { slug: "segurma", ...conOfertas("segurma"), nombre: "Segurma", prioritaria: true },
    { slug: "3d-seguridad", ...conOfertas("3d-seguridad"), nombre: "3D Seguridad", prioritaria: true },
    { slug: "verisure", ...conOfertas("verisure"), nombre: "Verisure", prioritaria: true },
    { slug: "adt", ...conOfertas("adt"), nombre: "ADT", prioritaria: true },
    {
      slug: "prosegur",
      ...conOfertas("prosegur"),
      nombre: "Prosegur",
      resumen: "Movistar Prosegur Alarmas",
      prioritaria: false,
    },
  ],
};
