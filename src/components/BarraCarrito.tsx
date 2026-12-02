"use client";

import { useEffect, useId, useState } from "react";
import { waHref } from "@/config/contacto";
import { totalCarrito, useCarrito } from "@/lib/carrito";
import { formatoEuros, mensajeCarrito } from "@/lib/mensaje";
import { IconoChat } from "./Iconos";

/** Barra fija con la selección de ofertas; la envía entera por WhatsApp. */
export function BarraCarrito() {
  const { items, quitar, vaciar } = useCarrito();
  const [abierta, setAbierta] = useState(false);
  const uid = useId();

  useEffect(() => {
    if (items.length === 0) setAbierta(false);
  }, [items.length]);

  if (items.length === 0) return null;

  const total = totalCarrito(items);
  const n = items.length;

  return (
    <div className="carrito" role="region" aria-label="Tu selección de ofertas">
      {abierta && (
        <div className="carrito__lista" id={`${uid}-lista`}>
          <ul>
            {items.map((x) => (
              <li key={x.id} className="carrito__item">
                <div className="carrito__item-texto">
                  <span className="carrito__compania">{x.compania}</span>
                  <span className="carrito__nombre">{x.nombre}</span>
                </div>
                <span className="carrito__precio">{x.precio !== null ? formatoEuros(x.precio) : "Consultar"}</span>
                <button type="button" className="carrito__quitar" onClick={() => quitar(x.id)} aria-label={`Quitar ${x.nombre}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="carrito__vaciar" onClick={vaciar}>
            Vaciar selección
          </button>
        </div>
      )}

      <div className="carrito__barra">
        <button
          type="button"
          className="carrito__resumen"
          aria-expanded={abierta}
          aria-controls={`${uid}-lista`}
          onClick={() => setAbierta((v) => !v)}
        >
          <span className="carrito__contador">{n}</span>
          <span className="carrito__textos">
            <span className="carrito__titulo">{n === 1 ? "1 oferta elegida" : `${n} ofertas elegidas`}</span>
            {total > 0 && <span className="carrito__total">{formatoEuros(total)} al mes</span>}
          </span>
          <svg className="carrito__chevron" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>
        <a className="carrito__enviar" href={waHref(mensajeCarrito(items))} target="_blank" rel="noopener noreferrer">
          <IconoChat className="btn__icono" />
          <span>Enviar por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
