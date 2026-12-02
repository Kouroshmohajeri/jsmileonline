import { alarmas } from "./alarmas";
import { fibraMovil } from "./fibra-movil";
import { luzGas } from "./luz-gas";
import type { Compania, Servicio, ServicioSlug } from "./tipos";

export * from "./tipos";

/** Orden en el que aparecen los servicios en la web */
export const SERVICIOS: Servicio[] = [fibraMovil, alarmas, luzGas];

export function getServicio(slug: string): Servicio | undefined {
  return SERVICIOS.find((s) => s.slug === slug);
}

export function getCompania(servicio: string, compania: string): Compania | undefined {
  return getServicio(servicio)?.companias.find((c) => c.slug === compania);
}

/** Compañías ordenadas: primero las prioritarias, en el orden del archivo */
export function companiasOrdenadas(s: Servicio): Compania[] {
  return [...s.companias.filter((c) => c.prioritaria), ...s.companias.filter((c) => !c.prioritaria)];
}

export const RUTA = {
  servicio: (s: ServicioSlug) => `/${s}`,
  compania: (s: ServicioSlug, c: string) => `/${s}/${c}`,
  estudio: "/estudio-gratuito",
  contacto: "/contacto",
} as const;

/** Suministros del estudio gratuito de facturas */
/** Facturas que se pueden enviar para el estudio gratuito */
export const SUMINISTROS = ["Luz", "Luz y gas", "Fibra y móvil"] as const;
export type Suministro = (typeof SUMINISTROS)[number];
