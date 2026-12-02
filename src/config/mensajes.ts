/**
 * ============================================================
 *  PLANTILLAS DE MENSAJES DE WHATSAPP
 *  Cada mensaje que el cliente envía desde la web empieza con
 *  una frase fija + una referencia (Ref: JS-...) que AveroChat
 *  puede usar como disparador de cada flujo.
 *
 *  Variables disponibles: {producto} {compania} {servicio} {suministro}
 * ============================================================
 */
import type { ServicioSlug } from "@/data/tipos";

export const SALUDO = "Hola JSMILE";

/** Código corto de cada servicio dentro de la referencia */
export const CODIGO_SERVICIO: Record<ServicioSlug | "estudio" | "general", string> = {
  "fibra-movil": "FIB",
  alarmas: "ALA",
  "luz-gas": "ENE",
  estudio: "EST",
  general: "GEN",
};

export const PLANTILLAS = {
  "fibra-movil": {
    conCompania: "me interesa {producto} con {compania}.",
    sinCompania: "me interesa {producto}. ¿Qué compañía me recomendáis?",
  },
  alarmas: {
    conCompania: "quiero información de {producto} con {compania}.",
    sinCompania: "quiero información de {producto}. ¿Qué compañía me recomendáis?",
  },
  "luz-gas": {
    conCompania: "me interesa una tarifa de {producto} con {compania}.",
    sinCompania: "me interesa una tarifa de {producto}. ¿Qué compañía me recomendáis?",
  },
  estudio:
    "quiero el estudio gratuito de mi factura de {suministro}. Ahora os envío la factura por aquí (foto o PDF).",
  /** Ofertas sin precio en las que pedimos la factura para hacer una comparativa */
  ofertaFactura:
    "me interesa el {oferta} de {compania}. Ahora os envío mi factura (foto o PDF) para que me hagáis una comparativa.",
  /** Cuando el cliente pulsa el botón de una oferta concreta */
  oferta: "me interesa la oferta «{oferta}» de {compania} ({servicio}).",
  general: "quiero información para ahorrar en mis facturas.",
} as const;

/**
 * MENSAJE DEL BOTÓN FLOTANTE DE WHATSAPP SEGÚN LA PÁGINA
 * {compania} se sustituye por la compañía de la página (WiBe, Iberdrola...).
 */
export const MENSAJE_PAGINA = {
  inicio: "quiero ahorrar en mis facturas. ¿Me ayudáis?",
  "fibra-movil": "necesito fibra y móvil. ¿Qué me recomendáis para mi zona?",
  "fibra-movil-compania": "necesito fibra y móvil con {compania}. ¿Qué ofertas tenéis ahora?",
  alarmas: "necesito una alarma para mi casa o mi negocio. ¿Qué me recomendáis?",
  "alarmas-compania": "necesito una alarma de {compania}. ¿Me dais información?",
  "luz-gas": "necesito pagar menos de luz. ¿Qué tarifa me recomendáis?",
  "luz-gas-compania": "necesito información de las tarifas de luz de {compania}.",
  contacto: "quiero hablar con vosotros sobre mis facturas.",
  carritoVacio: "estoy mirando vuestras ofertas y tengo una duda.",
} as const;

/** Mensaje de la selección (carrito) de varias ofertas */
export const CARRITO = {
  intro: "quiero contratar estas ofertas:",
  total: "Total",
  /** Se añade si alguna oferta necesita la factura para la comparativa */
  factura: "Ahora os envío mi factura (foto o PDF) para la comparativa.",
  /** Código de servicio en la referencia del carrito */
  codigo: "CAR",
} as const;

/** Etiquetas de los campos opcionales que se añaden al mensaje */
export const ETIQUETAS = {
  nombre: "Me llamo",
  telefono: "Mi teléfono",
  email: "Mi correo",
  horario: "Horario preferido",
  idioma: "Prefiero que me atendáis en",
  direccion: "Dirección para comprobar cobertura",
  referencia: "Ref",
} as const;
