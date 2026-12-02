"use client";

import { useCarrito, type ItemCarrito } from "@/lib/carrito";

/** Botón de la tarjeta de oferta: añade o quita la oferta de la selección. */
export function BotonCarrito({ item }: { item: ItemCarrito }) {
  const { tiene, alternar } = useCarrito();
  const dentro = tiene(item.id);
  return (
    <button
      type="button"
      className="oferta__boton"
      aria-pressed={dentro}
      aria-label={dentro ? `Quitar ${item.nombre} de tu selección` : `Añadir ${item.nombre} a tu selección`}
      onClick={() => alternar(item)}
    >
      <svg className="oferta__boton-icono" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dentro ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M12 5v14M5 12h14" />}
      </svg>
      <span>{dentro ? "Añadida" : "Añadir"}</span>
    </button>
  );
}
