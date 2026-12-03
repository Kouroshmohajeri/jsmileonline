import { RUTA, SERVICIOS, companiasOrdenadas } from "@/data";

/** Una oferta lista para el buscador (datos simples, se pasan al navegador). */
export interface ResultadoBusqueda {
  id: string;
  nombre: string;
  compania: string;
  companiaSlug: string;
  servicio: string;
  servicioSlug: string;
  precio: number | null;
  pideFactura?: boolean;
  ruta: string;
  /** Complemento (línea adicional, plataforma...): no se usa en las sugerencias por precio */
  extra: boolean;
  /** Texto en el que se busca (nombre, compañía, detalles, etiquetas, condiciones...) */
  texto: string;
}

/** Todas las ofertas publicadas, o solo las de un servicio */
export function indiceOfertas(servicioSlug?: string): ResultadoBusqueda[] {
  return SERVICIOS.filter((s) => !servicioSlug || s.slug === servicioSlug).flatMap((s) =>
    companiasOrdenadas(s).flatMap((c) =>
      c.ofertas.map((o) => {
        const grupo = c.grupos?.find((g) => g.id === o.grupo);
        const producto = s.productos.find((p) => p.id === o.producto);
        return {
          id: o.id,
          nombre: o.nombre,
          compania: c.nombre,
          companiaSlug: c.slug,
          servicio: s.nombre,
          servicioSlug: s.slug,
          precio: o.precioMensual,
          pideFactura: o.pideFactura,
          ruta: `${RUTA.compania(s.slug, c.slug)}#oferta-${o.id}`,
          extra: Boolean(grupo?.complemento),
          texto: [
            o.nombre,
            c.nombre,
            s.nombre,
            producto?.nombre,
            grupo?.titulo,
            o.condiciones,
            o.promocion,
            ...(o.etiquetas ?? []),
            ...o.detalles.map((d) => `${d.etiqueta} ${d.valor}`),
            o.precioMensual !== null ? `${o.precioMensual} euros` : "consultar",
          ]
            .filter(Boolean)
            .join(" "),
        };
      }),
    ),
  );
}
