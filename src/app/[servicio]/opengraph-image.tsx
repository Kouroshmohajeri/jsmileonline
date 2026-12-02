import { getServicio } from "@/data";
import { OG_TAMANO, imagenOg } from "@/lib/og";

export const alt = "Ofertas en JSMILE Online";
export const size = OG_TAMANO;
export const contentType = "image/png";

export default async function Imagen({ params }: { params: Promise<{ servicio: string }> }) {
  const s = getServicio((await params).servicio);
  return imagenOg({
    titulo: s?.titular ?? "JSMILE Online",
    subtitulo: s ? s.companias.map((c) => c.nombre).join(", ") : "Te atendemos por WhatsApp",
  });
}
