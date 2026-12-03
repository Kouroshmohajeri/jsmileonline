import { GuiaServicio } from "@/components/GuiaServicio";
import { BuscadorOfertas } from "@/components/BuscadorOfertas";
import { indiceOfertas } from "@/lib/buscador";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jsonLd, metadatos, schemaMigas } from "@/lib/seo";
import { RUTA, SERVICIOS, getServicio } from "@/data";
import { IndiceCompanias } from "@/components/IndiceCompanias";
import { PanelLead } from "@/components/PanelLead";
import { IconoFlecha } from "@/components/Iconos";

type Params = { params: Promise<{ servicio: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ servicio: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getServicio((await params).servicio);
  if (!s) return {};
  return metadatos({
    titulo: s.titular,
    descripcion: `${s.entradilla} Compañías: ${s.companias.map((c) => c.nombre).join(", ")}.`,
    ruta: RUTA.servicio(s.slug),
    imagen: false,
  });
}

export default async function PaginaServicio({ params }: Params) {
  const servicio = getServicio((await params).servicio);
  if (!servicio) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schemaMigas([{ nombre: "Inicio", ruta: "/" }, { nombre: servicio.nombre, ruta: RUTA.servicio(servicio.slug) }]))}
      />
      <section className="cabeza" aria-labelledby="cabeza-titulo">
        <div className="container cabeza__rejilla">
          <p className="miga"><Link href="/">Inicio</Link></p>
          <h1 id="cabeza-titulo">{servicio.titular}</h1>
          <p className="lead cabeza__entradilla">{servicio.entradilla}</p>
        </div>
      </section>

      <BuscadorOfertas
        indice={indiceOfertas(servicio.slug)}
        titulo={`Busca en ${servicio.nombre.toLowerCase()}`}
        placeholder={servicio.slug === "fibra-movil" ? "Busca: Netflix, 1 Gb, ilimitados, fútbol…" : servicio.slug === "alarmas" ? "Busca: casa, negocio, cámara, Verisure…" : "Busca: luz, luz y gas, Iberdrola…"}
      />

      <section className="seccion seccion--pegada" aria-label={`Compañías de ${servicio.nombre.toLowerCase()}`}>
        <div className="container">
          <IndiceCompanias servicio={servicio} />

          {servicio.slug === "luz-gas" && (
            <Link href={RUTA.estudio} className="lowcost">
              <span className="lowcost__nombre">Low cost</span>
              <span className="lowcost__titulo">Estudio gratuito de tu factura</span>
              <span className="lowcost__texto">
                ¿Pagas demasiado de luz o gas? Envíanos tu factura y buscamos una opción para que ahorres.
              </span>
              <span className="lowcost__accion">
                Quiero ahorrar <IconoFlecha className="enlace__icono" />
              </span>
            </Link>
          )}
        </div>
      </section>

      <GuiaServicio id="guia-titulo" titulo={servicio.guia.titulo} parrafos={servicio.guia.parrafos} />

      <PanelLead
        modo="servicio"
        servicios={[servicio]}
        titulo="¿No sabes cuál elegir?"
        entradilla="Dinos qué necesitas y te recomendamos la mejor opción para ti."
        id="solicitar"
      />
    </>
  );
}
