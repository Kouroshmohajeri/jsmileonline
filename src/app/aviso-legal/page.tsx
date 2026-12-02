import type { Metadata } from "next";
import { metadatos } from "@/lib/seo";
import Link from "next/link";
import { CONTACTO } from "@/config/contacto";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = metadatos({ titulo: "Aviso legal", descripcion: "Aviso legal de JSMILE Online: datos de JUST SMILE 23 SL, condiciones de uso, responsabilidad y propiedad intelectual.", ruta: "/aviso-legal", indexar: false });

/* Datos del titular en src/config/contacto.ts → legal. Revisa el texto con tu asesor legal. */
export default function AvisoLegal() {
  const L = CONTACTO.legal;
  const web = CONTACTO.web.replace("https://", "");
  return (
    <PaginaLegal titulo="Aviso legal">
      <h2>Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), se informa de que esta web, {web}, es titularidad de:
      </p>
      <ul className="legal__datos">
        <li><strong>Razón social:</strong> {L.titular}</li>
        <li><strong>Nombre comercial:</strong> {L.nombreComercial}</li>
        <li><strong>CIF:</strong> {L.nif}</li>
        <li><strong>Domicilio social:</strong> {L.domicilio}</li>
        <li><strong>Establecimiento:</strong> {L.establecimiento}</li>
        <li><strong>Teléfono:</strong> (+{CONTACTO.prefijo}) {CONTACTO.telefonoVisible}</li>
        <li><strong>Correo electrónico:</strong> <a href={`mailto:${L.email}`}>{L.email}</a></li>
      </ul>

      <h2>Objeto y condiciones de uso</h2>
      <p>
        Este aviso regula el uso de la web. Quien la visita adquiere la condición de usuario y acepta estas condiciones.
        {` ${L.nombreComercial}`} puede modificar en cualquier momento la información y los contenidos de la web, y las
        modificaciones serán válidas desde su publicación.
      </p>
      <p>
        La web informa sobre servicios de fibra, móvil, alarmas y energía de distintas compañías y facilita el contacto con
        nuestro equipo comercial. Los precios y promociones mostrados son orientativos y se confirman antes de cualquier
        contratación.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        {L.nombreComercial} no se hace responsable de la información que haya sido manipulada o introducida por terceros,
        ni de los contenidos de las webs a las que se enlace desde esta. Tampoco responde de interrupciones del servicio
        debidas a errores técnicos o a causas de fuerza mayor ajenas a su control.
      </p>

      <h2>Protección de datos personales</h2>
      <p>
        {L.nombreComercial} trata los datos personales de acuerdo con la normativa vigente de protección de datos. Puedes
        consultar quién es el responsable, qué datos tratamos, con qué finalidad y cómo ejercer tus derechos en la{" "}
        <Link href="/privacidad">Política de privacidad</Link>.
      </p>

      <h2>Propiedad intelectual e industrial</h2>
      <p>
        El diseño, los textos, los gráficos y el resto de contenidos de la web pertenecen a {L.titular} o se usan con
        autorización de sus titulares. No se permite su reproducción, distribución o uso sin autorización previa por escrito.
        Las marcas y logotipos de las compañías comercializadas pertenecen a sus respectivos titulares.
      </p>

      <h2>Ley aplicable y jurisdicción</h2>
      <p>
        Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y
        tribunales de {L.jurisdiccion}, salvo que la ley establezca otro fuero.
      </p>
    </PaginaLegal>
  );
}
