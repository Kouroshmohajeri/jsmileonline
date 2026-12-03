export type ServicioSlug = "fibra-movil" | "alarmas" | "luz-gas";

export interface Producto {
  /** id corto, se usa en la referencia del mensaje (Ref: JS-FIB-WIBE-FIBRA-MOVIL) */
  id: string;
  /** Texto que va dentro del mensaje de WhatsApp */
  nombre: string;
  /** Texto del botón en la web (si falta, se usa `nombre`) */
  etiqueta?: string;
}

/** Una fila de la ficha de una oferta: "Velocidad de fibra" → "1 Gb" */
export interface Detalle {
  etiqueta: string;
  valor: string;
}

export interface Oferta {
  id: string;
  nombre: string;
  /** Producto al que pertenece (debe coincidir con un `Producto.id` del servicio) */
  producto: string;
  /** Precio mensual en euros. Déjalo en `null` para mostrar "Consúltanos". */
  precioMensual: number | null;
  /** Texto opcional junto al precio, p. ej. "durante 12 meses" */
  precioNota?: string;
  detalles: Detalle[];
  promocion?: string;
  condiciones?: string;
  /** id del grupo (ver `Compania.grupos`) en el que se muestra la oferta */
  grupo?: string;
  /** Sin precio: el cliente envía su factura por WhatsApp y le hacemos una comparativa */
  pideFactura?: boolean;
  /** Etiquetas cortas sobre la tarjeta, p. ej. "Nueva", "Dispositivo desde 0 €" */
  etiquetas?: string[];
}

/** Grupo de ofertas dentro de una compañía (p. ej. "Solo fibra") */
export interface GrupoOfertas {
  id: string;
  titulo: string;
  /** Texto corto para la barra de navegación de grupos (si falta, se usa `titulo`) */
  corto?: string;
  /** Aclaración bajo el título, p. ej. "Para clientes de Fibra y Móvil" */
  nota?: string;
  /** Extras para añadir a otra oferta (líneas adicionales, plataformas...): no cuentan para el «desde X €» */
  complemento?: boolean;
}

export interface Compania {
  slug: string;
  nombre: string;
  /** Las compañías prioritarias se muestran primero y más grandes */
  prioritaria: boolean;
  /* El logotipo se toma de /public/logos/marcas/<slug>.png (ver data/marcas.ts) */
  /** Frase corta opcional bajo el nombre */
  resumen?: string;
  /** Fecha o texto de vigencia de las tarifas, p. ej. "Tarifas vigentes desde el 8 de julio de 2026" */
  vigencia?: string;
  /** Orden y títulos de los grupos de ofertas. Si falta, las ofertas se muestran juntas. */
  grupos?: GrupoOfertas[];
  ofertas: Oferta[];
}

export interface Servicio {
  slug: ServicioSlug;
  nombre: string;
  /** Frase de la página del servicio */
  titular: string;
  entradilla: string;
  /** Texto explicativo de la página del servicio (un título y uno o dos párrafos) */
  guia: { titulo: string; parrafos: string[] };
  /** Texto del botón principal de cada ficha */
  cta: string;
  productos: Producto[];
  /** Pregunta que precede a la elección de producto */
  preguntaProducto: string;
  companias: Compania[];
}
