import Link from "next/link";
import type { Compania, Servicio } from "@/data";
import { formatoEuros } from "@/lib/mensaje";

/**
 * Bloque de texto propio de cada ficha de compañía: resumen de sus ofertas y cómo se contrata con JSMILE.
 * Da a cada página contenido útil y distinto para los buscadores.
 */
export function ComoFunciona({ servicio, compania }: { servicio: Servicio; compania: Compania }) {
  const precios = compania.ofertas.filter((o) => o.precioMensual !== null).map((o) => o.precioMensual as number);
  const factura = compania.ofertas.some((o) => o.pideFactura);
  const n = compania.ofertas.length;
  const tipo = servicio.nombre.toLowerCase();

  const resumen =
    n === 0
      ? `Todavía no hemos publicado las tarifas de ${compania.nombre}. Escríbenos y te enviamos las vigentes para tu caso.`
      : precios.length
        ? `Tenemos ${n} ${n === 1 ? "oferta" : "ofertas"} de ${tipo} de ${compania.nombre}, desde ${formatoEuros(Math.min(...precios))} al mes${
            precios.length > 1 ? ` y hasta ${formatoEuros(Math.max(...precios))}` : ""
          }.`
        : factura
          ? `Comparamos los planes de ${compania.nombre} con tu factura actual para decirte cuál te conviene y cuánto ahorrarías.`
          : `Te preparamos la oferta de ${compania.nombre} según tu casa o tu negocio.`;

  const pasos = [
    {
      titulo: "Elige",
      texto: `Pulsa Añadir en las ofertas de ${compania.nombre} que te interesen. Puedes combinarlas con ofertas de otras compañías en el mismo carrito.`,
    },
    {
      titulo: "Envíanos el pedido",
      texto: factura
        ? "Desde el carrito nos llega todo por WhatsApp. Adjunta tu última factura y te preparamos la comparativa."
        : "Desde el carrito nos llega todo por WhatsApp, sin formularios largos. No pagas nada en este paso.",
    },
    {
      titulo: "Te lo confirmamos",
      texto:
        servicio.slug === "fibra-movil"
          ? "Comprobamos la cobertura en tu dirección y te explicamos precio y condiciones antes de contratar."
          : "Te explicamos precio, condiciones y permanencia antes de contratar, en tu idioma.",
    },
  ];

  return (
    <section className="seccion seccion--pegada como" aria-labelledby="como-titulo">
      <div className="container como__rejilla">
        <div className="como__intro">
          <h2 id="como-titulo">Cómo contratar {compania.nombre} con JSMILE</h2>
          <p className="lead">{resumen}</p>
          <p className="como__otros">
            ¿Comparas con otras compañías? <Link href={`/${servicio.slug}`}>Ver todas las ofertas de {tipo}</Link>
          </p>
        </div>
        <ol className="como__pasos">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="como__paso">
              <span className="como__numero" aria-hidden="true">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
