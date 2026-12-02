import type { Metadata } from "next";
import Link from "next/link";
import { RUTA } from "@/data";
import { metadatos } from "@/lib/seo";
import { PanelLead } from "@/components/PanelLead";
import { GuiaServicio } from "@/components/GuiaServicio";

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

      <GuiaServicio
        id="guia-titulo"
        titulo="Qué revisamos en tu factura y qué te llevas"
        parrafos={[
          "En la factura de luz y gas miramos la potencia contratada, tu consumo, el precio de la energía y los servicios añadidos que quizá no necesitas. En la de fibra y móvil, la velocidad, las líneas, los gigas y la permanencia que te queda.",
          "Con eso comparamos las tarifas de las compañías con las que trabajamos y te decimos cuál encaja contigo y cuánto pagarías. Si no te compensa cambiar, también te lo decimos. Usamos tu factura solo para el estudio, sin compromiso, y te atendemos desde Barcelona en español, catalán, inglés, farsi y árabe.",
        ]}
      />
    </>
  );
}
