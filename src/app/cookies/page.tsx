import type { Metadata } from "next";
import { metadatos } from "@/lib/seo";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = metadatos({ titulo: "Política de cookies", descripcion: "Qué almacenamiento técnico usa la web de JSMILE Online y cómo gestionarlo.", ruta: "/cookies", indexar: false });

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies">
      <p>
        Esta web solo usa almacenamiento técnico necesario para funcionar: recordar tu elección sobre este aviso, guardar
        tu carrito y no repetir la animación de entrada durante tu visita. No usamos cookies de publicidad.
      </p>
      <p>
        Para saber cuántas personas nos visitan, qué páginas ven y desde qué país llegan usamos Vercel Web Analytics.
        No instala cookies ni guarda datos que te identifiquen: solo cuenta visitas de forma agregada y anónima.
      </p>
      <p>Puedes borrar estos datos en cualquier momento desde la configuración de tu navegador.</p>
    </PaginaLegal>
  );
}
