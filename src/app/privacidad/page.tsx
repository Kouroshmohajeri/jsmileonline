import type { Metadata } from "next";
import { metadatos } from "@/lib/seo";
import { CONTACTO } from "@/config/contacto";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = metadatos({ titulo: "Política de privacidad", descripcion: "Cómo trata JSMILE Online tus datos personales cuando nos escribes por WhatsApp o rellenas un formulario, y cómo ejercer tus derechos.", ruta: "/privacidad", indexar: false });

/* ⚠️ Texto base orientativo. Revísalo con tu asesor legal antes de publicar. */
export default function Privacidad() {
  const L = CONTACTO.legal;
  return (
    <PaginaLegal titulo="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <p>{L.titular} ({L.nombreComercial}), con CIF {L.nif} y domicilio en {L.domicilio}. Correo de contacto: {L.email}.</p>

      <h2>Qué datos tratamos</h2>
      <p>
        Los que nos facilitas en los formularios o por WhatsApp: nombre, teléfono, correo electrónico, dirección para
        comprobar cobertura, el servicio, la compañía y el producto que te interesan, tu horario preferido y, si nos la
        envías, tu factura.
      </p>

      <h2>Para qué los usamos</h2>
      <p>
        Para responder a tu solicitud, comprobar cobertura, preparar un estudio o presupuesto y gestionar la contratación
        con la compañía que elijas.
      </p>

      <h2>Base legal</h2>
      <p>Tu consentimiento, que das al marcar la casilla del formulario, y la aplicación de medidas precontractuales a petición tuya.</p>

      <h2>Cuánto tiempo los conservamos</h2>
      <p>Mientras gestionamos tu solicitud y, después, durante los plazos legales aplicables.</p>

      <h2>Con quién los compartimos</h2>
      <p>
        Con la compañía comercializadora que elijas, solo para tramitar la contratación, y con nuestros proveedores de
        mensajería y gestión de clientes (WhatsApp Business y nuestra herramienta de atención), que actúan como encargados
        del tratamiento.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes acceder, rectificar, suprimir, oponerte, limitar el tratamiento y pedir la portabilidad de tus datos
        escribiendo a {L.email}. También puedes reclamar ante la Agencia Española de Protección de Datos
        (aepd.es).
      </p>
    </PaginaLegal>
  );
}
