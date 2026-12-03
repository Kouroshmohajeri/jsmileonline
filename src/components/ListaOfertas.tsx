import { waHref } from "@/config/contacto";
import type { Compania, Oferta, Servicio } from "@/data";
import { plataformasDe } from "@/data/plataformas";
import { construirMensaje, formatoEuros } from "@/lib/mensaje";
import { BotonCarrito } from "./BotonCarrito";
import { IconoChat } from "./Iconos";

function TarjetaOferta({ o, servicio, compania }: { o: Oferta; servicio: Servicio; compania: Compania }) {
  // Fibra y móvil se muestran en grande; el resto (TV, Incluye...) como líneas de texto
  const esCifra = (e: string) => /^(Fibra|Móvil|Detectores|Permanencia)/.test(e);
  const specs = o.detalles.filter((d) => esCifra(d.etiqueta));
  const textos = o.detalles.filter((d) => !esCifra(d.etiqueta));
  const plataformas = plataformasDe([o.nombre, o.condiciones, ...(o.etiquetas ?? []), ...o.detalles.map((d) => d.valor)]);

  return (
    <li className="oferta" id={`oferta-${o.id}`}>
      {o.etiquetas && o.etiquetas.length > 0 && (
        <ul className="oferta__etiquetas" aria-label="Destacados">
          {o.etiquetas.map((e) => (
            <li key={e} className={e === "Nueva" ? "oferta__etiqueta oferta__etiqueta--nueva" : "oferta__etiqueta"}>
              {e}
            </li>
          ))}
        </ul>
      )}

      {plataformas.length > 0 && (
        <ul className="oferta__plataformas" aria-label="Plataformas incluidas">
          {plataformas.map((p) => (
            <li key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/plataformas/${p.id}.svg`} alt={p.nombre} width={Math.round(22 * p.ratio)} height={22} loading="lazy" />
            </li>
          ))}
        </ul>
      )}

      {/* Sin cifras grandes (planes, fútbol...): el nombre de la oferta es el titular de la tarjeta */}
      <h4 className={specs.length ? "solo-lectores" : "oferta__titulo"}>{o.nombre}</h4>
      {specs.length > 0 && (
      <dl className="oferta__specs">
        {specs.map((d, i) => (
          <div key={`${d.etiqueta}-${i}`} className="oferta__spec">
            <dt>{d.etiqueta}</dt>
            <dd>{d.valor}</dd>
          </div>
        ))}
      </dl>
      )}

      {textos.map((d, i) => (
        <p key={`${d.etiqueta}-${i}`} className="oferta__tv">
          <span className="oferta__tv-etiqueta">{d.etiqueta}</span>
          {d.valor}
        </p>
      ))}

      {o.promocion && <p className="oferta__promo">{o.promocion}</p>}
      {o.condiciones && <p className="oferta__condiciones">{o.condiciones}</p>}

      <div className="oferta__pie">
        <p className="oferta__precio">
          {o.precioMensual !== null ? (
            <>
              <span className="oferta__importe">{formatoEuros(o.precioMensual)}</span>
              <span className="oferta__mes">al mes{o.precioNota ? `, ${o.precioNota}` : ""}</span>
            </>
          ) : (
            <a
              className="oferta__consulta"
              href={waHref(
                construirMensaje({
                  tipo: servicio.slug,
                  compania: compania.nombre,
                  companiaSlug: compania.slug,
                  oferta: o.nombre,
                  servicio: servicio.nombre,
                  productoId: o.id,
                  pideFactura: o.pideFactura,
                }),
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoChat className="btn__icono" />
              {o.pideFactura ? "Envía tu factura" : "Contáctanos"}
            </a>
          )}
        </p>
        <BotonCarrito
          item={{
            id: o.id,
            nombre: o.nombre,
            compania: compania.nombre,
            companiaSlug: compania.slug,
            servicio: servicio.nombre,
            precio: o.precioMensual,
            pideFactura: o.pideFactura,
          }}
        />
      </div>
    </li>
  );
}

export function ListaOfertas({ servicio, compania }: { servicio: Servicio; compania: Compania }) {
  if (compania.ofertas.length === 0) {
    const mensaje = construirMensaje({
      tipo: servicio.slug,
      compania: compania.nombre,
      companiaSlug: compania.slug,
      producto: servicio.productos[0]?.nombre,
      productoId: servicio.productos[0]?.id,
    });
    return (
      <div className="ofertas-vacio">
        <p className="lead">
          Pídenos las tarifas vigentes de {compania.nombre} y te las enviamos al momento por WhatsApp.
        </p>
        <a className="btn btn--primary" href={waHref(mensaje)} target="_blank" rel="noopener noreferrer">
          <IconoChat className="btn__icono" />
          {servicio.cta}
        </a>
      </div>
    );
  }

  const grupos = (compania.grupos ?? [{ id: "_todas", titulo: "" }])
    .map((g) => ({ ...g, ofertas: compania.ofertas.filter((o) => (compania.grupos ? o.grupo === g.id : true)) }))
    .filter((g) => g.ofertas.length > 0);

  return (
    <div className="ofertas-bloque">
      <div className="ofertas-intro">
        {compania.vigencia && <p className="ofertas-vigencia">{compania.vigencia}</p>}
        <p className="ofertas-ayuda">
          Pulsa <strong>Añadir</strong> en las ofertas que te interesen y envíanos tu selección por WhatsApp.
        </p>
      </div>

      {grupos.length > 1 && (
        <nav className="ofertas-nav" aria-label="Tipos de oferta">
          <ul>
            {grupos.map((g) => (
              <li key={g.id}>
                <a href={`#grupo-${g.id}`}>{g.corto ?? g.titulo}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {grupos.map((g) => {
        const anchas = g.ofertas.some((o) => o.detalles.length > 1 || o.precioMensual === null);
        return (
          <section key={g.id} id={`grupo-${g.id}`} className="ofertas-grupo" aria-labelledby={g.titulo ? `titulo-${g.id}` : undefined}>
            {g.titulo && (
              <div className="ofertas-grupo__cabeza">
                <h3 id={`titulo-${g.id}`}>{g.titulo}</h3>
                {g.nota && <p className="ofertas-grupo__nota">{g.nota}</p>}
              </div>
            )}
            <ul className={anchas ? "ofertas" : "ofertas ofertas--compactas"}>
              {g.ofertas.map((o) => (
                <TarjetaOferta key={o.id} o={o} servicio={servicio} compania={compania} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
