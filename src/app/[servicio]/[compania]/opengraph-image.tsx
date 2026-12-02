import { getCompania, getServicio } from "@/data";
import { formatoEuros } from "@/lib/mensaje";
import { OG_TAMANO, imagenOg } from "@/lib/og";

export const alt = "Ofertas de la compañía en JSMILE Online";
export const size = OG_TAMANO;
export const contentType = "image/png";

export default async function Imagen({ params }: { params: Promise<{ servicio: string; compania: string }> }) {
  const p = await params;
  const s = getServicio(p.servicio);
  const c = getCompania(p.servicio, p.compania);
  const precios = (c?.ofertas ?? []).filter((o) => o.precioMensual !== null).map((o) => o.precioMensual as number);
  return imagenOg({
    titulo: s && c ? `${s.nombre} con ${c.nombre}` : "JSMILE Online",
    subtitulo: precios.length ? `Desde ${formatoEuros(Math.min(...precios))} al mes` : "Pídenos las tarifas por WhatsApp",
    companiaSlug: c?.slug,
  });
}
