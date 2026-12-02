import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_J, LOGO_SWOOSH, LOGO_TAGLINE, LOGO_VIEWBOX, LOGO_WORD } from "@/components/logo-paths";

export const OG_TAMANO = { width: 1200, height: 630 };

const NAVY = "#021634";
const CIAN = "#00BAFE";
const BLANCO = "#F7F9FC";
const GRIS = "#B6C2DA";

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
          background: NAVY,
          color: BLANCO,
          fontFamily: datosFuente ? "Radio Canada Big" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="300" height="144" viewBox={LOGO_VIEWBOX}>
            <path fill={CIAN} fillRule="evenodd" d={LOGO_J} />
            <path fill={BLANCO} fillRule="evenodd" d={LOGO_WORD} />
            <path fill={BLANCO} fillRule="evenodd" d={LOGO_TAGLINE} />
            <path fill={CIAN} fillRule="evenodd" d={LOGO_SWOOSH} />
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
              }}
            >
              <img src={logo} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{titulo}</div>
          <div style={{ display: "flex", fontSize: 38, color: CIAN, lineHeight: 1.2 }}>{subtitulo}</div>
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
