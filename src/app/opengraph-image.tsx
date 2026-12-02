import { OG_TAMANO, imagenOg } from "@/lib/og";

export const alt = "JSMILE Online: ahorra en fibra, móvil, alarmas y luz";
export const size = OG_TAMANO;
export const contentType = "image/png";

export default function Imagen() {
  return imagenOg({ titulo: "Ahorra en tus facturas", subtitulo: "Fibra, móvil, alarmas y luz. Te atendemos por WhatsApp." });
}
