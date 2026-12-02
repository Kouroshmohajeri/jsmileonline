"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CLAVE = "js-cookies";
export type Consentimiento = "aceptadas" | "rechazadas";

/** Lee el consentimiento guardado (para activar analítica en el futuro). */
export function leerConsentimiento(): Consentimiento | null {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === "aceptadas" || v === "rechazadas" ? v : null;
  } catch {
    return null;
  }
}

export function AvisoCookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(leerConsentimiento() === null);
  }, []);

  const guardar = (v: Consentimiento) => {
    try {
      localStorage.setItem(CLAVE, v);
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookies" role="region" aria-label="Aviso de cookies">
      <p>
        Solo usamos las cookies técnicas necesarias para que la web funcione.{" "}
        <Link href="/cookies">Más información</Link>
      </p>
      <div className="cookies__botones">
        <button type="button" className="btn btn--primary" onClick={() => guardar("aceptadas")}>
          Aceptar
        </button>
        <button type="button" className="btn btn--secondary" onClick={() => guardar("rechazadas")}>
          Rechazar
        </button>
      </div>
    </div>
  );
}
