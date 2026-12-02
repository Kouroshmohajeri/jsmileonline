import type { Lead } from "./mensaje";

/**
 * Envía el lead a /api/leads sin bloquear la navegación a WhatsApp
 * (keepalive permite que la petición termine aunque se abra otra pestaña).
 */
export function enviarLead(lead: Lead, canal: "whatsapp" | "formulario" | "flotante", consentimiento: boolean) {
  try {
    return fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        canal,
        consentimiento,
        pagina: typeof window !== "undefined" ? window.location.pathname : undefined,
      }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    return Promise.resolve(undefined);
  }
}
