import type { Servicio } from "./tipos";
import { O2_GRUPOS, O2_OFERTAS, O2_VIGENCIA } from "./ofertas/o2";
import { WIBE_GRUPOS, WIBE_OFERTAS } from "./ofertas/wibe";
import { AVATEL_GRUPOS, AVATEL_OFERTAS, AVATEL_VIGENCIA } from "./ofertas/avatel";
import { FUTBOL_GRUPOS, FUTBOL_VIGENCIA, ofertasFutbol } from "./ofertas/futbol";

const WIBE_VIGENCIA = "Precios de wibeonline.es a 1 de diciembre de 2026";

/**
 * FIBRA Y MÓVIL
 * Las ofertas de cada compañía están en data/ofertas/<compañía>.ts (ver o2.ts y wibe.ts como ejemplo).
 * Para añadir o quitar una compañía, añade o borra su bloque.
 */
export const fibraMovil: Servicio = {
  slug: "fibra-movil",
  nombre: "Fibra y móvil",
  titular: "Fibra y móvil al mejor precio",
  entradilla: "Elige la compañía, mira sus ofertas y te confirmamos la cobertura en tu dirección.",
  guia: {
    titulo: "Fibra y móvil en Barcelona, sin perder el tiempo comparando",
    parrafos: [
      "Reunimos las tarifas de fibra y móvil de WiBe, O2, Lowi, Avatel, Orange, Movistar y Vodafone en un solo sitio. Puedes ver solo fibra, fibra con líneas móviles o paquetes con televisión y fútbol, tanto para casa como para bares.",
      "Antes de contratar comprobamos la cobertura en tu dirección y te explicamos la permanencia, la portabilidad de tu número y la instalación. Te atendemos por WhatsApp o en nuestra tienda de Barcelona.",
    ],
  },
  cta: "Me interesa",
  preguntaProducto: "¿Qué necesitas?",
  productos: [
    { id: "fibra-movil", nombre: "fibra y móvil" },
    { id: "fibra-movil-tv", nombre: "fibra, móvil y TV" },
    { id: "fibra", nombre: "solo fibra" },
  ],
  companias: [
    { slug: "wibe", nombre: "WiBe", prioritaria: true, vigencia: WIBE_VIGENCIA, grupos: WIBE_GRUPOS, ofertas: WIBE_OFERTAS },
    { slug: "o2", nombre: "O2", prioritaria: true, vigencia: O2_VIGENCIA, grupos: O2_GRUPOS, ofertas: O2_OFERTAS },
    { slug: "lowi", nombre: "Lowi", prioritaria: true, ofertas: [] },
    { slug: "avatel", nombre: "Avatel", prioritaria: true, vigencia: AVATEL_VIGENCIA, grupos: AVATEL_GRUPOS, ofertas: AVATEL_OFERTAS },
    { slug: "orange", nombre: "Orange", prioritaria: false, vigencia: FUTBOL_VIGENCIA, grupos: FUTBOL_GRUPOS, ofertas: ofertasFutbol("orange") },
    { slug: "movistar", nombre: "Movistar", prioritaria: false, vigencia: FUTBOL_VIGENCIA, grupos: FUTBOL_GRUPOS, ofertas: ofertasFutbol("movistar") },
    { slug: "vodafone", nombre: "Vodafone", prioritaria: false, vigencia: FUTBOL_VIGENCIA, grupos: FUTBOL_GRUPOS, ofertas: ofertasFutbol("vodafone") },
    // Finetwork, desactivada por ahora (para volver a mostrarla, quita las // del principio):
    // { slug: "finetwork", nombre: "Finetwork", prioritaria: false, ofertas: [] },
  ],
};
