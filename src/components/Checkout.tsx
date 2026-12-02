"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { waHref } from "@/config/contacto";
import { RUTA } from "@/data";
import { totalCarrito, useCarrito } from "@/lib/carrito";
import { formatoEuros, mensajeCarrito } from "@/lib/mensaje";
import { IconoWhatsApp } from "./Iconos";
import { LogoMarca } from "./LogoMarca";

/** Página de "pago": no se paga nada, solo se envía el pedido por WhatsApp. */
export function Checkout() {
  const { items, quitar, vaciar } = useCarrito();
  const [nombre, setNombre] = useState("");
  const uid = useId();
  const total = totalCarrito(items);
  const mensaje = mensajeCarrito(items, nombre);

  return (
    <section className="checkout" aria-labelledby="checkout-titulo">
      <div className="container">
        <p className="miga"><Link href="/">Seguir mirando ofertas</Link></p>
        <h1 id="checkout-titulo">Tu carrito</h1>

        {items.length === 0 ? (
          <div className="checkout__vacio">
            <p className="lead">Todavía no has añadido ninguna oferta.</p>
            <div className="acciones">
              <Link className="btn btn--primary" href={RUTA.servicio("fibra-movil")}>Ver fibra y móvil</Link>
              <Link className="btn btn--secondary" href={RUTA.servicio("luz-gas")}>Luz y gas</Link>
              <Link className="btn btn--secondary" href={RUTA.servicio("alarmas")}>Alarmas</Link>
            </div>
          </div>
        ) : (
          <div className="checkout__rejilla">
            <ul className="checkout__lista">
              {items.map((x) => (
                <li key={x.id} className="checkout__item">
                  <span className="checkout__logo">
                    <LogoMarca slug={x.companiaSlug} nombre={x.compania} />
                  </span>
                  <span className="checkout__texto">
                    <span className="checkout__servicio">{x.compania}, {x.servicio.toLowerCase()}</span>
                    <span className="checkout__nombre">{x.nombre}</span>
                  </span>
                  <span className="checkout__precio">
                    {x.precio !== null ? (
                      <>
                        {formatoEuros(x.precio)}
                        <span className="checkout__mes">al mes</span>
                      </>
                    ) : (
                      <span className="checkout__consultar">{x.pideFactura ? "Con tu factura" : "A consultar"}</span>
                    )}
                  </span>
                  <button type="button" className="checkout__quitar" onClick={() => quitar(x.id)} aria-label={`Quitar ${x.nombre}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <aside className="checkout__resumen" aria-label="Resumen del pedido">
              <p className="checkout__etiqueta">{items.length === 1 ? "1 oferta" : `${items.length} ofertas`}</p>
              {total > 0 && (
                <p className="checkout__total">
                  {formatoEuros(total)}
                  <span>al mes</span>
                </p>
              )}
              <div className="entrada-clara">
                <label htmlFor={`${uid}-nombre`}>¿Cómo te llamas? (opcional)</label>
                <input id={`${uid}-nombre`} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" placeholder="Tu nombre" />
              </div>
              <a
                className="checkout__enviar"
                href={waHref(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconoWhatsApp className="checkout__enviar-icono" />
                Enviar pedido por WhatsApp
              </a>
              <p className="checkout__nota">
                No pagas nada ahora. Te contestamos por WhatsApp para confirmar la cobertura y las condiciones antes de contratar.
              </p>
              <button type="button" className="checkout__vaciar" onClick={vaciar}>Vaciar carrito</button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
