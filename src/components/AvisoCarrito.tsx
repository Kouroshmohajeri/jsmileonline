"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useCarrito } from "@/lib/carrito";

/** Aviso breve al añadir una oferta, como en una tienda online. */
export function AvisoCarrito() {
  const { aviso, cerrarAviso } = useCarrito();
  const ruta = usePathname();

  useEffect(() => {
    if (!aviso) return;
    const t = window.setTimeout(cerrarAviso, 3200);
    return () => window.clearTimeout(t);
  }, [aviso, cerrarAviso]);

  // En el propio carrito no hace falta el aviso
  useEffect(() => {
    if (ruta?.startsWith("/carrito")) cerrarAviso();
  }, [ruta, cerrarAviso]);

  if (!aviso || ruta?.startsWith("/carrito")) return null;
  return (
    <div className="aviso-carrito" role="status" key={aviso.id}>
      <svg className="aviso-carrito__check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
      <p className="aviso-carrito__texto">
        <span className="aviso-carrito__titulo">Añadido al carrito</span>
        <span className="aviso-carrito__nombre">{aviso.item.compania}: {aviso.item.nombre}</span>
      </p>
      <Link href="/carrito" className="aviso-carrito__ver" onClick={cerrarAviso}>
        Ver carrito
      </Link>
    </div>
  );
}
