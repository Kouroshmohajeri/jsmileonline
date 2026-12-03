import type { Servicio } from "./tipos";
import { O2_GRUPOS, O2_OFERTAS, O2_VIGENCIA } from "./ofertas/o2";
import { WIBE_GRUPOS, WIBE_OFERTAS } from "./ofertas/wibe";
import { AVATEL_GRUPOS, AVATEL_OFERTAS, AVATEL_VIGENCIA } from "./ofertas/avatel";
import { LOWI_GRUPOS, LOWI_OFERTAS, LOWI_VIGENCIA } from "./ofertas/lowi";
import { ORANGE_OFERTAS, ORANGE_VIGENCIA } from "./ofertas/orange";
import { VODAFONE_GRUPOS, VODAFONE_OFERTAS, VODAFONE_VIGENCIA } from "./ofertas/vodafone";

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
      "Reunimos las tarifas de fibra y móvil de O2, Lowi, Avatel, WiBe, Vodafone y Orange en un solo sitio. Puedes ver solo fibra, fibra con líneas móviles o paquetes con televisión, plataformas como Netflix o Disney+ y fútbol.",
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
  // Orden en la web: primero las prioritarias, en este orden.
  companias: [
    { slug: "o2", nombre: "O2", prioritaria: true, vigencia: O2_VIGENCIA, grupos: O2_GRUPOS, ofertas: O2_OFERTAS },
    { slug: "lowi", nombre: "Lowi", prioritaria: true, vigencia: LOWI_VIGENCIA, grupos: LOWI_GRUPOS, ofertas: LOWI_OFERTAS },
    { slug: "avatel", nombre: "Avatel", prioritaria: true, vigencia: AVATEL_VIGENCIA, grupos: AVATEL_GRUPOS, ofertas: AVATEL_OFERTAS },
    { slug: "wibe", nombre: "WiBe", prioritaria: true, vigencia: WIBE_VIGENCIA, grupos: WIBE_GRUPOS, ofertas: WIBE_OFERTAS },
    { slug: "vodafone", nombre: "Vodafone", prioritaria: false, vigencia: VODAFONE_VIGENCIA, grupos: VODAFONE_GRUPOS, ofertas: VODAFONE_OFERTAS },
    { slug: "orange", nombre: "Orange", prioritaria: false, vigencia: ORANGE_VIGENCIA, ofertas: ORANGE_OFERTAS },
    // Movistar y Finetwork, desactivadas por ahora.
  ],
};
