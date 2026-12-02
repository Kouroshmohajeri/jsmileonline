import type { Metadata } from "next";
import Link from "next/link";
import { RUTA, SERVICIOS } from "@/data";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false, follow: true } };

export default function NoEncontrada() {
  return (
    <section className="error404 field" aria-labelledby="e404-titulo">
      <div className="container error404__rejilla">
        <p className="error404__cifra figure" aria-hidden="true">404</p>
        <div className="error404__texto">
          <h1 id="e404-titulo">Esta página no existe</h1>
          <p className="lead">Puede que la oferta haya cambiado de sitio. Elige por dónde seguir:</p>
          <ul className="error404__enlaces">
            {SERVICIOS.map((s) => (
              <li key={s.slug}><Link href={RUTA.servicio(s.slug)}>{s.nombre}</Link></li>
            ))}
            <li><Link href={RUTA.estudio}>Estudio gratuito</Link></li>
          </ul>
          <Link className="btn btn--field" href="/">Volver al inicio</Link>
        </div>
      </div>
    </section>
  );
}
