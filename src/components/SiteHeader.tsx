"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACTO, telHref } from "@/config/contacto";
import { RUTA } from "@/data";
import { useCarrito } from "@/lib/carrito";
import { IconoCarrito } from "./Iconos";
import { Logo } from "./Logo";

const ENLACES = [
  { href: RUTA.servicio("fibra-movil"), label: "Fibra y móvil", corto: "WiFi" },
  { href: RUTA.servicio("luz-gas"), label: "Luz y gas", corto: "Energía" },
  { href: RUTA.servicio("alarmas"), label: "Alarmas", corto: "Seguridad" },
  { href: RUTA.estudio, label: "Estudio gratuito", corto: "Estudio gratuito" },
  { href: RUTA.contacto, label: "Contacto", corto: "Contacto" },
];

function BotonCarritoCabecera() {
  const { items } = useCarrito();
  const n = items.length;
  return (
    <Link href="/carrito" className="cabecera__carrito" aria-label={n ? `Carrito, ${n} ${n === 1 ? "oferta" : "ofertas"}` : "Carrito vacío"}>
      <IconoCarrito className="cabecera__carrito-icono" />
      {n > 0 && (
        <span className="cabecera__contador" key={n} aria-hidden="true">
          {n}
        </span>
      )}
    </Link>
  );
}

export function SiteHeader() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();

  // Cierra el menú al cambiar de página
  useEffect(() => setAbierto(false), [ruta]);

  // Bloquea el scroll y permite cerrar con Escape mientras el menú está abierto
  useEffect(() => {
    if (!abierto) return;
    const html = document.documentElement;
    html.classList.add("menu-abierto");
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", tecla);
    return () => {
      html.classList.remove("menu-abierto");
      window.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <header className={`cabecera${abierto ? " cabecera--abierta" : ""}`}>
      <div className="container cabecera__fila">
        <Link href="/" className="cabecera__marca" aria-label="JSMILE Online, inicio" onClick={cerrar}>
          <Logo className="cabecera__logo" id="hd" titulo="JSMILE Online" />
        </Link>

        <nav aria-label="Principal" className="cabecera__nav">
          <ul>
            {ENLACES.map((e) => (
              <li key={e.href}>
                <Link href={e.href} aria-current={ruta?.startsWith(e.href) ? "page" : undefined}>
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a className="cabecera__tel" href={telHref}>
          {CONTACTO.telefonoVisible}
        </a>

        <BotonCarritoCabecera />

        <button
          type="button"
          className="hamburguesa"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="hamburguesa__linea" />
          <span className="hamburguesa__linea" />
          <span className="hamburguesa__linea" />
        </button>
      </div>

      <div id="menu-movil" className="menu-movil" aria-hidden={!abierto} inert={!abierto}>
        <nav aria-label="Principal (móvil)" className="menu-movil__nav">
          <ul>
            <li style={{ "--i": 0 } as React.CSSProperties}>
              <Link href="/" onClick={cerrar}>Inicio</Link>
            </li>
            {ENLACES.map((e, i) => (
              <li key={e.href} style={{ "--i": i + 1 } as React.CSSProperties}>
                <Link href={e.href} onClick={cerrar}>
                  <span className="menu-movil__corto">{e.corto}</span>
                </Link>
              </li>
            ))}
            <li style={{ "--i": ENLACES.length + 1 } as React.CSSProperties}>
              <Link href="/carrito" onClick={cerrar}>Carrito</Link>
            </li>
          </ul>
        </nav>
        <a className="menu-movil__tel" href={telHref} onClick={cerrar} style={{ "--i": ENLACES.length + 2 } as React.CSSProperties}>
          Llamar al {CONTACTO.telefonoVisible}
        </a>
      </div>
    </header>
  );
}
