import type { Metadata } from "next";
import { CONTACTO, direccionTexto, mailHref, mapaHref, telHref, waHref } from "@/config/contacto";
import { metadatos } from "@/lib/seo";
import { RUTA, SERVICIOS } from "@/data";
import { construirMensaje } from "@/lib/mensaje";
import { PanelLead } from "@/components/PanelLead";

export const metadata: Metadata = metadatos({
  titulo: "Contacto",
  descripcion: `Llámanos o escríbenos por WhatsApp al ${CONTACTO.telefonoVisible}. Tienda en ${CONTACTO.direccion.calle.split(",")[0]}, ${CONTACTO.direccion.codigoPostal} ${CONTACTO.direccion.ciudad}. ${CONTACTO.apertura.texto}.`,
  ruta: RUTA.contacto,
});

export default function Contacto() {
  return (
    <>
      <section className="cabeza" aria-labelledby="cabeza-titulo">
        <div className="container contacto-directo__rejilla">
          <h1 id="cabeza-titulo">Habla con nosotros</h1>
          <a className="contacto-directo__telefono figure" href={telHref}>{CONTACTO.telefonoVisible}</a>
          <ul className="contacto-directo__lista">
            <li>
              <a href={waHref(construirMensaje({ tipo: "general" }))} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONTACTO.telefonoVisible}
              </a>
            </li>
            <li><a href={mailHref(CONTACTO.emails.general)}>{CONTACTO.emails.general}</a></li>
            <li className="contacto-directo__idiomas">
              <a href={mapaHref} target="_blank" rel="noopener noreferrer">{direccionTexto}</a>
            </li>
            <li className="contacto-directo__idiomas">{CONTACTO.apertura.texto}</li>
            <li className="contacto-directo__idiomas">
              Te atendemos en{" "}
              {CONTACTO.idiomas.map((i, n) => (
                <span key={i.codigo}>
                  <bdi lang={i.codigo} dir={i.dir}>{i.nativo}</bdi>
                  {n < CONTACTO.idiomas.length - 1 ? ", " : ""}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </section>

      <PanelLead modo="servicio" servicios={SERVICIOS} titulo="Cuéntanos qué buscas" id="solicitar" />
    </>
  );
}
