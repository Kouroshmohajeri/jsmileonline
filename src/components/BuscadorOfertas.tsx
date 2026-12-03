"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import type { ResultadoBusqueda } from "@/lib/buscador";
import { buscar } from "@/lib/busqueda";
import { formatoEuros } from "@/lib/mensaje";
import { BotonCarrito } from "./BotonCarrito";

interface Props {
  indice: ResultadoBusqueda[];
  /** Texto de ayuda dentro de la caja */
  placeholder?: string;
  titulo?: string;
}

/** Buscador de ofertas siempre abierto. Nunca muestra una lista vacía: si no hay coincidencias, enseña las más parecidas. */
export function BuscadorOfertas({ indice, placeholder = "Busca: Netflix, 1 Gb, fútbol, alarma…", titulo = "Busca una oferta" }: Props) {
  const [consulta, setConsulta] = useState("");
  const id = useId();
  const { modo, resultados } = useMemo(() => buscar(consulta, indice), [consulta, indice]);
  const escrito = consulta.trim();
  const variosServicios = new Set(indice.map((r) => r.servicioSlug)).size > 1;

  return (
    <section className="buscador" aria-labelledby={`${id}-t`}>
      <div className="container">
        <form className="buscador__caja" role="search" onSubmit={(e) => e.preventDefault()}>
          <label id={`${id}-t`} htmlFor={`${id}-q`} className="buscador__titulo">
            {titulo}
          </label>
          <div className="buscador__campo">
            <svg className="buscador__icono" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              id={`${id}-q`}
              type="search"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder={placeholder}
              autoComplete="off"
              aria-controls={`${id}-r`}
            />
            {consulta && (
              <button type="button" className="buscador__borrar" onClick={() => setConsulta("")} aria-label="Borrar la búsqueda">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            )}
          </div>
        </form>

        {escrito && (
          <div id={`${id}-r`} className="buscador__resultados">
            <p className="buscador__estado" aria-live="polite">
              {modo === "baratas"
                ? "Las ofertas más baratas:"
                : modo === "exacto"
                ? `${resultados.length === 1 ? "1 oferta" : `${resultados.length} ofertas`} para «${escrito}»`
                : modo === "parecido"
                  ? `No hay ofertas exactas para «${escrito}». Estas se parecen:`
                  : `No encontramos «${escrito}», pero estas ofertas te pueden interesar:`}
            </p>
            <ul className="buscador__lista">
              {resultados.map((r) => (
                <li key={r.id} className="buscador__item">
                  <Link href={r.ruta} className="buscador__enlace">
                    <span className="buscador__compania">
                      {r.compania}
                      {variosServicios ? ` · ${r.servicio}` : ""}
                    </span>
                    <span className="buscador__nombre">{r.nombre}</span>
                  </Link>
                  <span className="buscador__precio">
                    {r.precio !== null ? (
                      <>
                        <strong>{formatoEuros(r.precio)}</strong> al mes
                      </>
                    ) : r.pideFactura ? (
                      "Envía tu factura"
                    ) : (
                      "Consúltanos"
                    )}
                  </span>
                  <BotonCarrito
                    item={{
                      id: r.id,
                      nombre: r.nombre,
                      compania: r.compania,
                      companiaSlug: r.companiaSlug,
                      servicio: r.servicio,
                      precio: r.precio,
                      pideFactura: r.pideFactura,
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
