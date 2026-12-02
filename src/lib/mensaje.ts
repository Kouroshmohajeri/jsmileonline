import { CARRITO, CODIGO_SERVICIO, ETIQUETAS, MENSAJE_PAGINA, PLANTILLAS, SALUDO } from "@/config/mensajes";
import type { ServicioSlug } from "@/data/tipos";

export type TipoLead = ServicioSlug | "estudio" | "general";

export interface Lead {
  tipo: TipoLead;
  /** Nombre visible de la compañía (WiBe, Iberdrola...) */
  compania?: string;
  companiaSlug?: string;
  /** Nombre visible del producto (fibra y móvil, alarma para casa, luz...) */
  producto?: string;
  productoId?: string;
  /** Nombre de una oferta concreta (botón de la ficha de oferta) */
  oferta?: string;
  /** La oferta pide la factura para hacer una comparativa */
  pideFactura?: boolean;
  /** Nombre visible del servicio, para la plantilla de oferta */
  servicio?: string;
  /** Solo para el estudio gratuito */
  suministro?: string;
  nombre?: string;
  telefono?: string;
  email?: string;
  horario?: string;
  idioma?: string;
  direccion?: string;
}

const rellenar = (t: string, v: Record<string, string | undefined>) =>
  t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

const codigo = (s?: string) =>
  (s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toUpperCase();

/** Referencia estable para que AveroChat identifique servicio, compañía y producto */
export function referencia(l: Lead): string {
  const partes = ["JS", CODIGO_SERVICIO[l.tipo]];
  if (l.tipo === "estudio") partes.push(codigo(l.suministro) || "LUZ-GAS");
  else if (l.tipo !== "general") {
    partes.push(codigo(l.companiaSlug) || "SIN-COMPANIA");
    if (l.productoId) partes.push(codigo(l.productoId));
  }
  return partes.join("-");
}

export function construirMensaje(l: Lead): string {
  let frase: string;
  if (l.tipo === "estudio") {
    frase = rellenar(PLANTILLAS.estudio, { suministro: (l.suministro ?? "luz y gas").toLowerCase() });
  } else if (l.oferta && l.pideFactura) {
    frase = rellenar(PLANTILLAS.ofertaFactura, { oferta: l.oferta, compania: l.compania });
  } else if (l.oferta) {
    frase = rellenar(PLANTILLAS.oferta, { oferta: l.oferta, compania: l.compania, servicio: l.servicio?.toLowerCase() });
  } else if (l.tipo === "general") {
    frase = PLANTILLAS.general;
  } else {
    const p = PLANTILLAS[l.tipo];
    frase = rellenar(l.compania ? p.conCompania : p.sinCompania, {
      producto: l.producto ?? "",
      compania: l.compania,
    });
  }

  const lineas = [`${SALUDO}, ${frase}`];
  if (l.nombre?.trim()) lineas.push(`${ETIQUETAS.nombre} ${l.nombre.trim()}.`);
  if (l.telefono?.trim()) lineas.push(`${ETIQUETAS.telefono}: ${l.telefono.trim()}.`);
  if (l.email?.trim()) lineas.push(`${ETIQUETAS.email}: ${l.email.trim()}.`);
  if (l.direccion?.trim()) lineas.push(`${ETIQUETAS.direccion}: ${l.direccion.trim()}.`);
  if (l.horario?.trim()) lineas.push(`${ETIQUETAS.horario}: ${l.horario.trim().toLowerCase()}.`);
  if (l.idioma?.trim() && l.idioma !== "Español") lineas.push(`${ETIQUETAS.idioma} ${l.idioma.trim()}.`);
  lineas.push("", `${ETIQUETAS.referencia}: ${referencia(l)}`);
  return lineas.join("\n");
}

export const capitalizar = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const eurosEnteros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const eurosDecimales = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 35 € o 29,90 € */
export const formatoEuros = (n: number) => (Number.isInteger(n) ? eurosEnteros : eurosDecimales).format(n);
const euros = { format: formatoEuros };

/** Mensaje de WhatsApp con todas las ofertas seleccionadas en el carrito */
export function mensajeCarrito(
  items: { id: string; nombre: string; compania: string; precio: number | null; pideFactura?: boolean }[],
  nombre?: string,
): string {
  const lineas = [`${SALUDO}, ${CARRITO.intro}`];
  items.forEach((x, i) => {
    const nombre = x.nombre.startsWith(`${x.compania}:`) ? x.nombre : `${x.compania}: ${x.nombre}`;
    const precio = x.precio !== null ? `${euros.format(x.precio)} al mes` : x.pideFactura ? "comparativa con mi factura" : "consultar precio";
    lineas.push(`${i + 1}. ${nombre} (${precio})`);
  });
  const total = items.reduce((t, x) => t + (x.precio ?? 0), 0);
  if (total > 0) lineas.push(`${CARRITO.total}: ${euros.format(total)} al mes`);
  if (items.some((x) => x.pideFactura)) lineas.push("", CARRITO.factura);
  if (nombre?.trim()) lineas.push("", `${ETIQUETAS.nombre} ${nombre.trim()}.`);
  lineas.push("", `${ETIQUETAS.referencia}: JS-${CARRITO.codigo} ${items.map((x) => codigo(x.id)).join(" ")}`);
  return lineas.join("\n");
}

/** Mensaje del botón flotante según la página en la que está el cliente */
export function mensajePagina(
  ruta: string,
  ctx: { servicio?: ServicioSlug; servicioNombre?: string; compania?: string; companiaSlug?: string },
): string {
  const ref = (codigoServicio: string, extra?: string) =>
    `${ETIQUETAS.referencia}: JS-${codigoServicio}${extra ? `-${codigo(extra)}` : ""}`;
  if (ruta.startsWith("/estudio-gratuito")) return construirMensaje({ tipo: "estudio", suministro: "luz" });
  if (ruta.startsWith("/contacto")) return `${SALUDO}, ${MENSAJE_PAGINA.contacto}\n\n${ref(CODIGO_SERVICIO.general)}`;
  if (ctx.servicio) {
    const clave = ctx.compania ? (`${ctx.servicio}-compania` as const) : ctx.servicio;
    const frase = rellenar(MENSAJE_PAGINA[clave], { compania: ctx.compania });
    return `${SALUDO}, ${frase}\n\n${ref(CODIGO_SERVICIO[ctx.servicio], ctx.companiaSlug)}`;
  }
  return `${SALUDO}, ${MENSAJE_PAGINA.inicio}\n\n${ref(CODIGO_SERVICIO.general)}`;
}
