import Link from "next/link";
import { RUTA, companiasOrdenadas, type Servicio } from "@/data";
import { LogoMarca } from "./LogoMarca";
import { IconoFlecha } from "./Iconos";

/** Índice de compañías: todas con su logo, primero las prioritarias (orden de data/*.ts). */
export function IndiceCompanias({ servicio }: { servicio: Servicio }) {
  return (
    <div className="indice">
      <ul className="indice__principales">
        {companiasOrdenadas(servicio).map((c) => (
          <li key={c.slug}>
            <Link href={RUTA.compania(servicio.slug, c.slug)} className="indice__enlace">
              <span className="indice__marca">
                <LogoMarca slug={c.slug} nombre={c.nombre} />
              </span>
              <span className="indice__pie">
                <span className="indice__nombre">{c.nombre}</span>
                <span className="indice__accion">
                  {c.ofertas.length > 0 ? `Ver ${c.ofertas.length === 1 ? "la oferta" : `${c.ofertas.length} ofertas`}` : "Ver ofertas"}
                  <IconoFlecha className="indice__flecha" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
