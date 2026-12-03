import { BuscadorOfertas } from "@/components/BuscadorOfertas";
import { indiceOfertas } from "@/lib/buscador";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jsonLd, metadatos, schemaMigas, schemaServicio } from "@/lib/seo";
import { formatoEuros } from "@/lib/mensaje";
import { RUTA, SERVICIOS, getCompania, getServicio, preciosPrincipales } from "@/data";
import { ListaOfertas } from "@/components/ListaOfertas";
import { PanelLead } from "@/components/PanelLead";
import { ComoFunciona } from "@/components/ComoFunciona";
import { LogoMarca } from "@/components/LogoMarca";

type Params = { params: Promise<{ servicio: string; compania: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICIOS.flatMap((s) => s.companias.map((c) => ({ servicio: s.slug, compania: c.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await params;
  const s = getServicio(p.servicio);
  const c = getCompania(p.servicio, p.compania);
  if (!s || !c) return {};
  const ruta = RUTA.compania(s.slug, c.slug);
  const conPrecio = preciosPrincipales(c);
  const desde = conPrecio.length ? ` desde ${formatoEuros(Math.min(...conPrecio))} al mes` : "";
  return metadatos({
    titulo: `${c.nombre}: ofertas de ${s.nombre.toLowerCase()}`,
    descripcion: `Ofertas de ${s.nombre.toLowerCase()} de ${c.nombre}${desde}. Elige, añádelas al carrito y te atendemos por WhatsApp.`,
    ruta,
    // Sin ofertas publicadas la página es muy corta: no la indexamos hasta tenerlas
    indexar: c.ofertas.length > 0,
    imagen: false,
  });
}

export default async function PaginaCompania({ params }: Params) {
  const p = await params;
  const servicio = getServicio(p.servicio);
  const compania = getCompania(p.servicio, p.compania);
  if (!servicio || !compania) notFound();

  const ruta = RUTA.compania(servicio.slug, compania.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          schemaMigas([
            { nombre: "Inicio", ruta: "/" },
            { nombre: servicio.nombre, ruta: RUTA.servicio(servicio.slug) },
            { nombre: compania.nombre, ruta },
          ]),
          schemaServicio(servicio, compania, ruta),
        ])}
      />
      <section className="cabeza" aria-labelledby="cabeza-titulo">
        <div className="container ficha__rejilla">
          <div className="ficha__texto">
            <p className="miga">
              <Link href={RUTA.servicio(servicio.slug)}>{servicio.nombre}</Link>
            </p>
            <h1 id="cabeza-titulo">
              {servicio.nombre} con {compania.nombre}
            </h1>
            <p className="lead">
              {compania.resumen ? `${compania.resumen}. ` : ""}
              {servicio.slug === "fibra-movil"
                ? "Mira sus ofertas y te confirmamos la cobertura en tu dirección."
                : servicio.slug === "alarmas"
                  ? "Mira sus alarmas y te preparamos un presupuesto sin compromiso."
                  : "Mira sus tarifas y te explicamos las condiciones antes de contratar."}
            </p>
            <div className="acciones">
              <a className="btn btn--primary" href="#ofertas">Ver ofertas</a>
              <a className="btn btn--secondary" href="#solicitar">{servicio.cta}</a>
            </div>
          </div>
          <div className="cabeza__marca">
            <LogoMarca slug={compania.slug} nombre={`Logotipo de ${compania.nombre}`} />
          </div>
        </div>
      </section>

      <BuscadorOfertas indice={indiceOfertas(servicio.slug)} titulo={`Busca en ${servicio.nombre.toLowerCase()}`} />

      <section className="seccion seccion--pegada" id="ofertas" aria-labelledby="ofertas-titulo">
        <div className="container">
          <h2 id="ofertas-titulo">Ofertas de {compania.nombre}</h2>
          <ListaOfertas servicio={servicio} compania={compania} />
        </div>
      </section>

      <ComoFunciona servicio={servicio} compania={compania} />

      <PanelLead
        modo="servicio"
        servicios={[servicio]}
        companiaFija={compania.slug}
        titulo={`${servicio.cta} con ${compania.nombre}`}
        entradilla={
          servicio.slug === "fibra-movil"
            ? "Elige qué necesitas y te comprobamos la cobertura por WhatsApp."
            : servicio.slug === "alarmas"
              ? "Te preparamos un presupuesto sin compromiso."
              : "Te explicamos la tarifa y las condiciones antes de contratar."
        }
        id="solicitar"
      />
    </>
  );
}
