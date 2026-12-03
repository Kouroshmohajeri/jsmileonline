import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_DEGRADADOS, LOGO_PARTES, LOGO_TINTA, LOGO_VIEWBOX } from "@/components/logo-paths";

export const OG_TAMANO = { width: 1200, height: 630 };

const FONDO = "#F6F9F9";
const TINTA = "#063E52";
const VERDE = "#0A7A4C";
const GRIS = "#476270";

/** Carga Radio Canada Big (la tipografía de la web) solo con las letras necesarias; si falla, usa la de serie. */
async function fuente(texto: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@700&text=${encodeURIComponent(texto)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Logotipo de una compañía a color, como data URI, si existe */
async function logoCompania(slug?: string): Promise<string | null> {
  if (!slug) return null;
  try {
    const png = await readFile(join(process.cwd(), "public", "logos", "marcas", `${slug}-color.png`));
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}

/** Imagen para compartir (WhatsApp, Facebook, X...) de 1200×630 */
export async function imagenOg({
  titulo,
  subtitulo,
  companiaSlug,
}: {
  titulo: string;
  subtitulo: string;
  companiaSlug?: string;
}) {
  const [datosFuente, logo] = await Promise.all([fuente(`${titulo}${subtitulo}jsmileonline.es`), logoCompania(companiaSlug)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: FONDO,
          color: TINTA,
          borderBottom: "14px solid #12B26F",
          fontFamily: datosFuente ? "Radio Canada Big" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="560" height="135" viewBox={LOGO_VIEWBOX}>
            <defs>
              {LOGO_DEGRADADOS.map((g) => (
                <linearGradient key={g.id} id={g.id} gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
                  {g.stops.map(([o, c]) => (
                    <stop key={o} offset={o} stopColor={c} />
                  ))}
                </linearGradient>
              ))}
            </defs>
            {LOGO_PARTES.map((p, i) => (
              <path key={i} fill={p.t ? LOGO_TINTA : p.f} fillRule="evenodd" d={p.d} />
            ))}
          </svg>
          {logo && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 300,
                height: 160,
                padding: 28,
                borderRadius: 24,
                background: "#FFFFFF",
                border: "2px solid #CFDFE0",
              }}
            >
              <img src={logo} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{titulo}</div>
          <div style={{ display: "flex", fontSize: 38, color: VERDE, lineHeight: 1.2 }}>{subtitulo}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: GRIS }}>jsmileonline.es</div>
      </div>
    ),
    {
      ...OG_TAMANO,
      ...(datosFuente ? { fonts: [{ name: "Radio Canada Big", data: datosFuente, weight: 700 as const, style: "normal" as const }] } : {}),
    },
  );
}
