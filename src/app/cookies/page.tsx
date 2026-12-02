import type { Metadata } from "next";
import { metadatos } from "@/lib/seo";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = metadatos({ titulo: "Política de cookies", descripcion: "Qué almacenamiento técnico usa la web de JSMILE Online y cómo gestionarlo.", ruta: "/cookies", indexar: false });

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies">
      <p>
        Esta web solo usa almacenamiento técnico necesario para funcionar: recordar tu elección sobre este aviso y no
        repetir la animación de entrada durante tu visita. No usamos cookies de analítica ni de publicidad.
      </p>
      <p>
        Si en el futuro añadimos herramientas de medición, te lo pediremos antes en el aviso de cookies y podrás
        rechazarlas.
      </p>
      <p>Puedes borrar estos datos en cualquier momento desde la configuración de tu navegador.</p>
    </PaginaLegal>
  );
}
