import type { Metadata } from "next";
import Link from "next/link";
import { CONTACTO, direccionTexto, mapaHref, telHref, waHref } from "@/config/contacto";
import { RUTA, SERVICIOS } from "@/data";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Quiénes somos",
  descripcion: `JSMILE Online es la tienda de ${CONTACTO.legal.nombreComercial} en Barcelona: te ayudamos a ahorrar en fibra, móvil, alarmas y luz con las principales compañías.`,
  ruta: "/quienes-somos",
});

/* Solo datos verificados. Añade aquí la historia, el equipo y fotos de la tienda cuando los tengas. */
export default function QuienesSomos() {
  const L = CONTACTO.legal;
  return (
    <section className="cabeza legal" aria-labelledby="qs-titulo">
      <div className="container legal__rejilla">
        <h1 id="qs-titulo">Quiénes somos</h1>
        <div className="legal__texto">
          <p className="lead">
            JSMILE Online es la web de {L.nombreComercial} ({L.titular}), con tienda en {direccionTexto}. Te ayudamos a elegir
            y contratar fibra y móvil, alarmas y luz con las compañías que ya conoces.
          </p>

          <h2>Qué hacemos</h2>
          <ul className="legal__datos">
            {SERVICIOS.map((s) => (
              <li key={s.slug}>
                <Link href={RUTA.servicio(s.slug)}>{s.nombre}</Link>: {s.companias.map((c) => c.nombre).join(", ")}.
              </li>
            ))}
            <li>
              <Link href={RUTA.estudio}>Estudio gratuito</Link> de tu factura de luz o fibra para decirte cuánto puedes ahorrar.
            </li>
          </ul>

          <h2>Cómo trabajamos</h2>
          <p>
            Eliges las ofertas en la web, nos las envías por WhatsApp y una persona de nuestro equipo te contesta para confirmar
            cobertura, precio y condiciones antes de contratar. No pagas nada por adelantado en la web.
          </p>

          <h2>Te atendemos en tu idioma</h2>
          <p>
            {CONTACTO.idiomas.map((i, n) => (
              <span key={i.codigo}>
                <bdi lang={i.codigo} dir={i.dir}>{i.nativo}</bdi>
                {n < CONTACTO.idiomas.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>

          <h2>Dónde estamos</h2>
          <p>
            <a href={mapaHref} target="_blank" rel="noopener noreferrer">{direccionTexto}</a>. Abrimos de{" "}
            {CONTACTO.apertura.texto.toLowerCase()}. Teléfono y WhatsApp:{" "}
            <a href={telHref}>{CONTACTO.telefonoVisible}</a>.
          </p>
          <div className="acciones">
            <a className="btn btn--primary" href={waHref()} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
            <Link className="btn btn--secondary" href={RUTA.contacto}>Contacto</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
