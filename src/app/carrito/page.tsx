import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Tu carrito",
  descripcion: "Revisa las ofertas que has elegido y envíanos tu pedido por WhatsApp.",
  ruta: "/carrito",
  indexar: false,
});

export default function PaginaCarrito() {
  return <Checkout />;
}
