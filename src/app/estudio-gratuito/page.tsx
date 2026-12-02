import type { Metadata } from "next";
import Link from "next/link";
import { RUTA } from "@/data";
import { metadatos } from "@/lib/seo";
import { PanelLead } from "@/components/PanelLead";

export const metadata: Metadata = metadatos({
  titulo: "Estudio gratuito de tu factura",
  descripcion:
    "¿Pagas demasiado de luz o fibra? Envíanos tu factura por WhatsApp y buscamos una opción para que ahorres. Gratis y sin compromiso.",
  ruta: RUTA.estudio,
});

export default function EstudioGratuito() {
  return (
    <>
      <section className="cabeza cabeza--marca" aria-labelledby="cabeza-titulo">
        <div className="container cabeza__rejilla">
          <p className="miga"><Link href="/">Inicio</Link></p>
          <h1 id="cabeza-titulo">¿Pagas demasiado de luz, gas o fibra?</h1>
          <p className="lead cabeza__entradilla">
            Envíanos tu factura y buscamos una opción para que ahorres. El estudio es gratuito y lo hace una persona de nuestro equipo.
          </p>
        </div>
      </section>

      <PanelLead
        modo="estudio"
        titulo="Pide tu estudio"
        entradilla="Elige qué factura quieres mejorar, pulsa el botón y adjúntala en el chat de WhatsApp."
        id="solicitar"
      />
    </>
  );
}
