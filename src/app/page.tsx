import { GuiaServicio } from "@/components/GuiaServicio";
import type { Metadata } from "next";
import Link from "next/link";
import { DESCRIPCION_PORTADA, TITULO_PORTADA } from "@/config/seo";
import { metadatos } from "@/lib/seo";
import { CONTACTO, mailHref, telHref, waHref } from "@/config/contacto";
import { RUTA, SERVICIOS } from "@/data";
import { construirMensaje } from "@/lib/mensaje";
import { PanelLead } from "@/components/PanelLead";
import { Marquesina } from "@/components/Marquesina";
import { IconoChat, IconoEnergia, IconoEscudo, IconoFlecha, IconoTienda, IconoWifi } from "@/components/Iconos";

export const metadata: Metadata = metadatos({ tituloAbsoluto: TITULO_PORTADA, descripcion: DESCRIPCION_PORTADA, ruta: "/", imagen: false });

/** Las 4 cajas de la portada. `href: null` = todavía no disponible. */
const BLOQUES = [
  { clave: "wifi", titulo: "WiFi", texto: "Fibra y móvil", href: RUTA.servicio("fibra-movil"), Icono: IconoWifi },
  { clave: "energia", titulo: "Energía", texto: "Luz y gas", href: RUTA.servicio("luz-gas"), Icono: IconoEnergia },
  { clave: "seguridad", titulo: "Seguridad", texto: "Alarmas", href: RUTA.servicio("alarmas"), Icono: IconoEscudo },
  { clave: "tienda", titulo: "Tienda", texto: "Móviles y tecnología", href: null, Icono: IconoTienda },
] as const;

export default function Inicio() {
  const mensajeGeneral = construirMensaje({ tipo: "general" });
  const enlaces = (slugs: string[]) =>
    SERVICIOS.map((s) => s.companias.map((c) => ({ slug: c.slug, nombre: c.nombre, href: RUTA.compania(s.slug, c.slug), servicio: s.slug })))
      .flat()
      .filter((m) => slugs.includes(m.servicio));
  const filasMarcas = [enlaces(["fibra-movil"]), enlaces(["luz-gas", "alarmas"])];

  return (
    <>
      {/* 1. Portada: titular corto + los 4 servicios en cajas */}
      <section className="portada" aria-labelledby="portada-titulo">
        <div className="container">
          {/* Titular solo para buscadores y lectores de pantalla */}
          <h1 id="portada-titulo" className="solo-lectores">JSMILE Online: ahorra en fibra, móvil, luz y alarmas</h1>
          <ul className="bloques">
            {BLOQUES.map((b) => (
              <li key={b.titulo}>
                {b.href ? (
                  <Link href={b.href} className={`bloque bloque--${b.clave}`}>
                    <b.Icono className="bloque__icono" />
                    <span className="bloque__titulo">{b.titulo}</span>
                    <span className="bloque__texto">{b.texto}</span>
                    <IconoFlecha className="bloque__flecha" />
                  </Link>
                ) : (
                  <div className={`bloque bloque--${b.clave} bloque--pronto`} aria-disabled="true">
                    <b.Icono className="bloque__icono" />
                    <span className="bloque__titulo">{b.titulo}</span>
                    <span className="bloque__texto">{b.texto}</span>
                    <span className="bloque__pronto">Próximamente</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Compañías con las que trabajamos */}
      <Marquesina filas={filasMarcas} titulo="Trabajamos con las compañías que ya conoces" />

      <GuiaServicio
        id="guia-titulo"
        titulo="Una tienda en Barcelona para ahorrar en todas tus facturas"
        parrafos={[
          "JSMILE Online es la tienda de Just Smile en Barcelona. Comparamos por ti las ofertas de fibra y móvil, alarmas, luz y gas de las principales compañías y te ayudamos a contratar la que mejor encaja con tu casa o tu negocio.",
          "Elige las ofertas, añádelas al carrito y envíanos el pedido por WhatsApp. No pagas nada en la web: una persona de nuestro equipo te confirma las condiciones antes de contratar. Te atendemos en español, catalán, inglés, farsi y árabe.",
        ]}
      />

      {/* 3. Estudio gratuito: campo cian */}
      <section className="field field--mark estudio" aria-labelledby="estudio-titulo">
        <div className="container estudio__rejilla">
          <h2 id="estudio-titulo" className="estudio__titulo">¿Pagas demasiado de luz, gas o fibra?</h2>
          <div className="estudio__texto">
            <p className="lead">Envíanos tu factura y buscamos una opción para que ahorres.</p>
            <Link className="btn btn--primary" href={RUTA.estudio}>Quiero ahorrar</Link>
          </div>
        </div>
      </section>

      {/* 4. Contacto directo */}
      <section className="seccion contacto-directo" aria-labelledby="contacto-titulo">
        <div className="container contacto-directo__rejilla">
          <h2 id="contacto-titulo">Habla con una persona</h2>
          <a className="contacto-directo__telefono figure" href={telHref}>{CONTACTO.telefonoVisible}</a>
          <ul className="contacto-directo__lista">
            <li>
              <a href={waHref(mensajeGeneral)} target="_blank" rel="noopener noreferrer">
                <IconoChat className="enlace__icono" /> WhatsApp
              </a>
            </li>
            <li><a href={mailHref(CONTACTO.emails.general)}>{CONTACTO.emails.general}</a></li>
          </ul>
        </div>
      </section>

      {/* 5. Firma: el mensaje que nos llega, escrito en tres toques */}
      <PanelLead
        modo="servicio"
        servicios={SERVICIOS}
        titulo="Cuéntanos qué buscas"
        entradilla="Tres toques y el mensaje queda listo para enviarlo por WhatsApp."
        id="solicitar"
      />
    </>
  );
}
