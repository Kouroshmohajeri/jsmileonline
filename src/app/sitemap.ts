import type { MetadataRoute } from "next";
import { CONTACTO } from "@/config/contacto";
import { RUTA, SERVICIOS } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? CONTACTO.web;
  const rutas = [
    "/",
    ...SERVICIOS.map((s) => RUTA.servicio(s.slug)),
    // Solo compañías con ofertas publicadas (las demás llevan noindex)
    ...SERVICIOS.flatMap((s) => s.companias.filter((c) => c.ofertas.length > 0).map((c) => RUTA.compania(s.slug, c.slug))),
    RUTA.estudio,
    RUTA.contacto,
    "/quienes-somos",
  ];
  return rutas.map((r) => ({ url: `${base}${r === "/" ? "" : r}`, changeFrequency: "weekly", priority: r === "/" ? 1 : 0.7 }));
}
