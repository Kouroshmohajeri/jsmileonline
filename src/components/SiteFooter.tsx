import Link from "next/link";
import { CONTACTO, mailHref, mapaHref, telHref, waHref } from "@/config/contacto";
import { RUTA, SERVICIOS } from "@/data";

export function SiteFooter() {
  return (
    <footer className="pie">
      <div className="container pie__rejilla">
        <div className="pie__marca">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="JSMILE, Less is more" className="pie__logo" width={180} height={86} loading="lazy" />
        </div>

        <nav aria-label="Servicios" className="pie__col">
          <p className="pie__titulo">Servicios</p>
          <ul>
            {SERVICIOS.map((s) => (
              <li key={s.slug}><Link href={RUTA.servicio(s.slug)}>{s.nombre}</Link></li>
            ))}
            <li><Link href={RUTA.estudio}>Estudio gratuito de facturas</Link></li>
          </ul>
        </nav>

        <div className="pie__col">
          <p className="pie__titulo">Contacto</p>
          <ul>
            <li><a href={waHref()} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACTO.telefonoVisible}</a></li>
            <li><a href={telHref}>Teléfono {CONTACTO.telefonoVisible}</a></li>
            <li><a href={mailHref(CONTACTO.emails.general)}>{CONTACTO.emails.general}</a></li>
            <li>
              <a href={mapaHref} target="_blank" rel="noopener noreferrer">
                {CONTACTO.direccion.calle}, {CONTACTO.direccion.codigoPostal} {CONTACTO.direccion.ciudad}
              </a>
            </li>
            <li>{CONTACTO.apertura.texto}</li>
          </ul>
        </div>

        <div className="pie__col">
          <p className="pie__titulo">Te atendemos en</p>
          <ul className="pie__idiomas">
            {CONTACTO.idiomas.map((i) => (
              <li key={i.codigo} lang={i.codigo} dir={i.dir}>{i.nativo}</li>
            ))}
          </ul>
        </div>

        <div className="pie__legal">
          <p>© {new Date().getFullYear()} {CONTACTO.marca}</p>
          <p className="pie__autor">Diseño y desarrollo web: WebGallery, Kourosh</p>
          <ul>
            <li><Link href="/quienes-somos">Quiénes somos</Link></li>
            <li><Link href="/aviso-legal">Aviso legal</Link></li>
            <li><Link href="/privacidad">Privacidad</Link></li>
            <li><Link href="/cookies">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
