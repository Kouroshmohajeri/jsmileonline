"use client";

import { useId, useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";
import { CONTACTO, telHref, waHref } from "@/config/contacto";
import { SUMINISTROS, companiasOrdenadas, type Servicio, type ServicioSlug } from "@/data";
import { capitalizar, construirMensaje, type Lead } from "@/lib/mensaje";
import { enviarLead } from "@/lib/enviar-lead";
import { IconoChat, IconoTelefono } from "./Iconos";

type Props =
  | {
      modo: "servicio";
      servicios: Servicio[];
      servicioInicial?: ServicioSlug;
      /** slug de la compañía cuando el panel está en la ficha de una compañía */
      companiaFija?: string;
      productoInicial?: string;
      titulo: string;
      entradilla?: string;
      id?: string;
    }
  | { modo: "estudio"; titulo: string; entradilla?: string; id?: string };

const IGUAL = "";

export function PanelLead(props: Props) {
  const uid = useId();
  const servicios = props.modo === "servicio" ? props.servicios : [];
  const [servicioSlug, setServicioSlug] = useState<ServicioSlug | undefined>(
    props.modo === "servicio" ? props.servicioInicial ?? servicios[0]?.slug : undefined,
  );
  const servicio = servicios.find((s) => s.slug === servicioSlug);

  const [productoId, setProductoId] = useState<string>(
    (props.modo === "servicio" && props.productoInicial) || servicio?.productos[0]?.id || "",
  );
  const [companiaSlug, setCompaniaSlug] = useState<string>(
    props.modo === "servicio" ? props.companiaFija ?? IGUAL : IGUAL,
  );
  const [suministro, setSuministro] = useState<string>(SUMINISTROS[0]);
  // Solo pedimos el nombre: el teléfono ya llega con el propio WhatsApp
  const [datos, setDatos] = useState({ nombre: "" });
  const [consentimiento, setConsentimiento] = useState(false);
  const [error, setError] = useState("");

  const cambiarServicio = (s: ServicioSlug) => {
    setServicioSlug(s);
    const nuevo = servicios.find((x) => x.slug === s);
    setProductoId(nuevo?.productos[0]?.id ?? "");
    setCompaniaSlug(IGUAL);
  };

  const producto = servicio?.productos.find((p) => p.id === productoId);
  const compania = servicio?.companias.find((c) => c.slug === companiaSlug);

  const lead: Lead = useMemo(
    () =>
      props.modo === "estudio"
        ? { tipo: "estudio", suministro, ...datos }
        : {
            tipo: servicio?.slug ?? "general",
            producto: producto?.nombre,
            productoId: producto?.id,
            compania: compania?.nombre,
            companiaSlug: compania?.slug,
            ...datos,
          },
    [props.modo, suministro, datos, servicio, producto, compania],
  );
  const mensaje = construirMensaje(lead);
  const hayDatos = datos.nombre.trim().length > 0;

  const validar = (): string => {
    if (hayDatos && !consentimiento) return "Para guardar tus datos necesitamos que aceptes la política de privacidad.";
    return "";
  };

  const alEnviar = (e: MouseEvent<HTMLAnchorElement>) => {
    const fallo = validar();
    setError(fallo);
    if (fallo) {
      e.preventDefault();
      return;
    }
    if (hayDatos) void enviarLead(lead, "whatsapp", consentimiento);
  };

  const campo = (k: keyof typeof datos) => ({
    id: `${uid}-${k}`,
    name: k,
    value: datos[k],
    onChange: (ev: { target: { value: string } }) => setDatos((d) => ({ ...d, [k]: ev.target.value })),
  });

  return (
    <section className="field panel" id={props.id} aria-labelledby={`${uid}-titulo`}>
      <div className="container panel__rejilla">
        <form className="panel__form" onSubmit={(e) => e.preventDefault()} noValidate>
          <h2 id={`${uid}-titulo`}>{props.titulo}</h2>
          {props.entradilla && <p className="lead panel__entradilla">{props.entradilla}</p>}

          {props.modo === "servicio" && servicios.length > 1 && (
            <fieldset className="opciones">
              <legend>¿Qué quieres mejorar?</legend>
              <div className="opciones__lista">
                {servicios.map((s) => (
                  <label key={s.slug} className="opcion">
                    <input type="radio" name={`${uid}-servicio`} checked={s.slug === servicioSlug} onChange={() => cambiarServicio(s.slug)} />
                    <span>{s.nombre}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {servicio && (
            <fieldset className="opciones">
              <legend>{servicio.preguntaProducto}</legend>
              <div className="opciones__lista">
                {servicio.productos.map((p) => (
                  <label key={p.id} className="opcion">
                    <input type="radio" name={`${uid}-producto`} checked={p.id === productoId} onChange={() => setProductoId(p.id)} />
                    <span>{p.etiqueta ?? capitalizar(p.nombre)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {servicio && props.modo === "servicio" && !props.companiaFija && (
            <fieldset className="opciones opciones--compactas">
              <legend>Compañía</legend>
              <div className="opciones__lista">
                {companiasOrdenadas(servicio).map((c) => (
                  <label key={c.slug} className="opcion">
                    <input type="radio" name={`${uid}-compania`} checked={c.slug === companiaSlug} onChange={() => setCompaniaSlug(c.slug)} />
                    <span>{c.nombre}</span>
                  </label>
                ))}
                <label className="opcion">
                  <input type="radio" name={`${uid}-compania`} checked={companiaSlug === IGUAL} onChange={() => setCompaniaSlug(IGUAL)} />
                  <span>Recomendadme vosotros</span>
                </label>
              </div>
            </fieldset>
          )}

          {props.modo === "estudio" && (
            <fieldset className="opciones">
              <legend>¿Qué factura quieres mejorar?</legend>
              <div className="opciones__lista">
                {SUMINISTROS.map((s) => (
                  <label key={s} className="opcion">
                    <input type="radio" name={`${uid}-suministro`} checked={s === suministro} onChange={() => setSuministro(s)} />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="entrada entrada--nombre">
            <label htmlFor={`${uid}-nombre`}>¿Cómo te llamas?</label>
            <input {...campo("nombre")} autoComplete="name" placeholder="Tu nombre" />
          </div>

          <label className="consentimiento">
            <input type="checkbox" checked={consentimiento} onChange={(e) => setConsentimiento(e.target.checked)} />
            <span>
              Acepto la <Link href="/privacidad">política de privacidad</Link> y que JSMILE me conteste por WhatsApp.
            </span>
          </label>

          {error && (
            <p className="panel__error" role="alert">
              {error}
            </p>
          )}

          <div className="panel__acciones">
            <a className="btn btn--field" href={waHref(mensaje)} target="_blank" rel="noopener noreferrer" onClick={alEnviar}>
              <IconoChat className="btn__icono" />
              {props.modo === "estudio" ? "Quiero ahorrar" : "Enviar por WhatsApp"}
            </a>
            <a className="btn btn--secondary" href={telHref}>
              <IconoTelefono className="btn__icono" />
              Llamar al {CONTACTO.telefonoVisible}
            </a>
          </div>
        </form>

        <aside className="panel__vista" aria-label="Vista previa del mensaje">
          <p className="panel__etiqueta">Así nos llega tu mensaje</p>
          <p className="panel__mensaje">{mensaje}</p>
          {props.modo === "estudio" && (
            <p className="panel__nota">Después, adjunta en el chat una foto o el PDF de tu última factura.</p>
          )}
        </aside>
      </div>
    </section>
  );
}
