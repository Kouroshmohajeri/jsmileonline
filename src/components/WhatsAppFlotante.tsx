"use client";

import { usePathname } from "next/navigation";
import { waHref } from "@/config/contacto";
import { getCompania, getServicio } from "@/data";
import { useCarrito } from "@/lib/carrito";
import { mensajeCarrito, mensajePagina } from "@/lib/mensaje";
import { IconoWhatsApp } from "./Iconos";

/**
 * Botón flotante de WhatsApp "inteligente": el mensaje cambia según la página
 * (fibra, alarmas, luz, compañía concreta...) y en el carrito envía el pedido.
 */
export function WhatsAppFlotante() {
  const ruta = usePathname() ?? "/";
  const { items } = useCarrito();

  let mensaje: string;
  let etiqueta = "Escríbenos por WhatsApp";
  if (ruta.startsWith("/carrito") && items.length > 0) {
    mensaje = mensajeCarrito(items);
    etiqueta = "Enviar pedido por WhatsApp";
  } else {
    const [, s, c] = ruta.split("/");
    const servicio = s ? getServicio(s) : undefined;
    const compania = servicio && c ? getCompania(servicio.slug, c) : undefined;
    mensaje = mensajePagina(ruta, {
      servicio: servicio?.slug,
      servicioNombre: servicio?.nombre,
      compania: compania?.nombre,
      companiaSlug: compania?.slug,
    });
  }

  return (
    <a className="wa-flotante" href={waHref(mensaje)} target="_blank" rel="noopener noreferrer" aria-label={etiqueta} title={etiqueta}>
      <IconoWhatsApp className="wa-flotante__icono" />
    </a>
  );
}
