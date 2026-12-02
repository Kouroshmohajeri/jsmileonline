import { NextResponse } from "next/server";
import { referencia, type Lead } from "@/lib/mensaje";

/**
 * Recepción de leads.
 * Cada vez que un cliente pulsa WhatsApp o envía un formulario, la web manda aquí
 * los datos. Si existe LEAD_WEBHOOK_URL se reenvían (AveroChat, Google Sheets, CRM).
 */
const TIPOS = new Set(["fibra-movil", "alarmas", "luz-gas", "estudio", "general"]);
const CAMPOS = [
  "compania", "companiaSlug", "producto", "productoId", "oferta", "servicio", "suministro",
  "nombre", "telefono", "email", "horario", "idioma", "direccion",
] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON no válido" }, { status: 400 });
  }

  if (typeof body.tipo !== "string" || !TIPOS.has(body.tipo)) {
    return NextResponse.json({ ok: false, error: "Tipo de lead no válido" }, { status: 400 });
  }
  if (body.consentimiento !== true) {
    return NextResponse.json({ ok: false, error: "Falta el consentimiento" }, { status: 400 });
  }

  const lead: Lead = { tipo: body.tipo as Lead["tipo"] };
  for (const c of CAMPOS) {
    const v = body[c];
    if (typeof v === "string" && v.trim()) lead[c] = v.trim().slice(0, 300);
  }

  const registro = {
    ...lead,
    ref: referencia(lead),
    canal: typeof body.canal === "string" ? body.canal.slice(0, 20) : "web",
    pagina: typeof body.pagina === "string" ? body.pagina.slice(0, 200) : undefined,
    fecha: new Date().toISOString(),
  };

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: true, reenviado: false, ref: registro.ref });
  }

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify(registro),
    });
    return NextResponse.json({ ok: r.ok, reenviado: r.ok, ref: registro.ref }, { status: r.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false, reenviado: false, ref: registro.ref }, { status: 502 });
  }
}
