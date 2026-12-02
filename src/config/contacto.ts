/**
 * ============================================================
 *  DATOS DE CONTACTO DE JSMILE ONLINE
 *  Cambia aquí el teléfono, WhatsApp, emails o idiomas y se
 *  actualiza toda la web (cabecera, pie, botón flotante,
 *  formularios, páginas legales y SEO).
 * ============================================================
 */
export const CONTACTO = {
  marca: "JSMILE ONLINE",
  eslogan: "Less is more",
  web: "https://www.jsmileonline.es",

  /** Teléfono tal y como se marca (sin espacios ni prefijo) */
  telefono: "681800455",
  /** Teléfono tal y como se muestra en la web */
  telefonoVisible: "681 800 455",
  /** Prefijo internacional sin "+" */
  prefijo: "34",
  /** Número de WhatsApp con prefijo, sin "+" ni espacios (formato wa.me) */
  whatsapp: "34681800455",

  emails: {
    general: "info@jsmile.es",
  },

  /** Dirección de la tienda (se muestra en la web y en los datos para Google). */
  direccion: {
    calle: "Plaça de la Creu 8, Local 4 (Galeries Cal Ti)",
    codigoPostal: "08020",
    ciudad: "Barcelona",
    provincia: "Barcelona",
    pais: "ES",
  },

  /** Otras webs y perfiles oficiales del negocio (Google Business Profile, Instagram...). */
  perfiles: ["https://jsmile.es"] as string[],

  /** Idiomas en los que atendemos. `dir: "rtl"` para escritura de derecha a izquierda. */
  idiomas: [
    { codigo: "es", nombre: "Español", nativo: "Español", dir: "ltr" },
    { codigo: "ca", nombre: "Catalán", nativo: "Català", dir: "ltr" },
    { codigo: "en", nombre: "Inglés", nativo: "English", dir: "ltr" },
    { codigo: "fa", nombre: "Persa (farsi)", nativo: "فارسی", dir: "rtl" },
    { codigo: "ar", nombre: "Árabe", nativo: "العربية", dir: "rtl" },
  ],

  /**
   * Horario de apertura. `dias` en el formato de schema.org (Mo, Tu, We, Th, Fr, Sa, Su).
   * `texto` es como se muestra en la web.
   */
  apertura: {
    dias: ["Mo", "Tu", "We", "Th", "Fr", "Sa"],
    abre: "09:00",
    cierra: "21:00",
    texto: "Lunes a sábado, de 9:00 a 21:00",
  },

  /** Franjas que el cliente puede elegir como horario preferido de contacto */
  horarios: ["Por la mañana", "A mediodía", "Por la tarde", "Cualquier hora"],

  /**
   * Datos del titular para Aviso legal y Política de privacidad
   * (tomados del aviso legal de jsmile.es).
   */
  legal: {
    titular: "JUST SMILE 23 SL",
    nombreComercial: "Just Smile",
    nif: "B44687077",
    domicilio: "Doctor Zamenhoff 2, 08020 Barcelona (Barcelona, España)",
    establecimiento: "Plaça de la Creu 8, Local 4, Galeries Cal Ti, 08020 Barcelona",
    email: "info@jsmile.es",
    jurisdiccion: "Barcelona",
  },
} as const;

export type Idioma = (typeof CONTACTO.idiomas)[number];

export const telHref = `tel:+${CONTACTO.prefijo}${CONTACTO.telefono}`;
export const mailHref = (email: string) => `mailto:${email}`;
export const direccionTexto = `${CONTACTO.direccion.calle}, ${CONTACTO.direccion.codigoPostal} ${CONTACTO.direccion.ciudad}`;
export const mapaHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccionTexto)}`;
export const waHref = (mensaje?: string) =>
  `https://wa.me/${CONTACTO.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
