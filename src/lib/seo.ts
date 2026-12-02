import type { Metadata } from "next";
import { CONTACTO } from "@/config/contacto";
import type { Compania, Servicio } from "@/data/tipos";

export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? CONTACTO.web).replace(/\/$/, "");
export const NEGOCIO_ID = `${SITE}/#negocio`;

/** Metadatos de una página: título, descripción, canonical y Open Graph con su URL. */
export function metadatos({
  titulo,
  tituloAbsoluto,
  descripcion,
  ruta,
  indexar = true,
  imagen = true,
}: {
  /** Título corto; se le añade " | JSMILE Online" */
  titulo?: string;
  /** Título completo, sin añadir nada (portada) */
  tituloAbsoluto?: string;
  descripcion: string;
  ruta: string;
  indexar?: boolean;
  /** false en rutas con su propio opengraph-image (si no, esta lo taparía) */
  imagen?: boolean;
}): Metadata {
  const img = "/opengraph-image";
  const ogTitulo = tituloAbsoluto ?? (titulo ? `${titulo} | JSMILE Online` : undefined);
  return {
    ...(tituloAbsoluto ? { title: { absolute: tituloAbsoluto } } : titulo ? { title: titulo } : {}),
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: "JSMILE Online",
      url: ruta,
      ...(ogTitulo ? { title: ogTitulo } : {}),
      description: descripcion,
      // Imagen por defecto; las rutas con su propio opengraph-image la sustituyen
      ...(imagen ? { images: [{ url: img, width: 1200, height: 630, alt: "JSMILE Online" }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(ogTitulo ? { title: ogTitulo } : {}),
      description: descripcion,
      ...(imagen ? { images: [img] } : {}),
    },
    ...(indexar ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Datos del negocio para Google (LocalBusiness + WebSite). */
export function schemaNegocio() {
  const d = CONTACTO.direccion;
  return [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": NEGOCIO_ID,
      name: "JSMILE Online",
      alternateName: CONTACTO.legal.nombreComercial,
      legalName: CONTACTO.legal.titular,
      taxID: CONTACTO.legal.nif,
      url: SITE,
      logo: `${SITE}/brand/logo.png`,
      image: `${SITE}/brand/logo-square-1024.png`,
      description:
        "Asesoramiento y contratación de fibra y móvil, alarmas, luz y gas de las principales compañías. Atención por WhatsApp en español, catalán, inglés, farsi y árabe.",
      telephone: `+${CONTACTO.prefijo}${CONTACTO.telefono}`,
      email: CONTACTO.emails.general,
      address: {
        "@type": "PostalAddress",
        streetAddress: d.calle,
        postalCode: d.codigoPostal,
        addressLocality: d.ciudad,
        addressRegion: d.provincia,
        addressCountry: d.pais,
      },
      areaServed: [
        { "@type": "City", name: "Barcelona" },
        { "@type": "Country", name: "España" },
      ],
      knowsLanguage: CONTACTO.idiomas.map((i) => i.codigo),
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: CONTACTO.apertura.dias.map((d) => `https://schema.org/${{ Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" }[d]}`),
        opens: CONTACTO.apertura.abre,
        closes: CONTACTO.apertura.cierra,
      },
      sameAs: CONTACTO.perfiles,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}/#web`,
      name: "JSMILE Online",
      url: SITE,
      inLanguage: "es-ES",
      publisher: { "@id": NEGOCIO_ID },
    },
  ];
}

/** Migas de pan para Google */
export function schemaMigas(items: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.nombre,
      item: `${SITE}${x.ruta === "/" ? "" : x.ruta}`,
    })),
  };
}

/** Servicio de una compañía con sus ofertas con precio (Service + Offer) */
export function schemaServicio(servicio: Servicio, compania: Compania, ruta: string) {
  const conPrecio = compania.ofertas.filter((o) => o.precioMensual !== null);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${servicio.nombre} con ${compania.nombre}`,
    serviceType: servicio.nombre,
    brand: { "@type": "Brand", name: compania.nombre },
    provider: { "@id": NEGOCIO_ID },
    areaServed: { "@type": "Country", name: "España" },
    url: `${SITE}${ruta}`,
    ...(conPrecio.length
      ? {
          offers: conPrecio.map((o) => ({
            "@type": "Offer",
            name: o.nombre,
            price: o.precioMensual,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: o.precioMensual,
              priceCurrency: "EUR",
              unitText: "MONTH",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
            availability: "https://schema.org/InStock",
            url: `${SITE}${ruta}#ofertas`,
          })),
        }
      : {}),
  };
}

/** Inserta JSON-LD en la página */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
