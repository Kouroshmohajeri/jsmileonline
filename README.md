# JsmileOnline

Landing comercial de **JSMILE Online** (www.jsmileonline.es) en Next.js 16 (App Router), en español.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:3002
npm run build && npm start
```

Antes de publicar, define `NEXT_PUBLIC_SITE_URL=https://www.jsmileonline.es` (canonical, sitemap y datos para Google).

Copia `.env.example` a `.env.local` si quieres reenviar los leads a un webhook (AveroChat, Google Sheets o CRM).

## Qué se edita y dónde

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, WhatsApp, email, dirección, horario de apertura, idiomas, datos legales | `src/config/contacto.ts` |
| Texto inicial de los mensajes de WhatsApp y las referencias para AveroChat | `src/config/mensajes.ts` |
| Compañías y ofertas de fibra y móvil | `src/data/fibra-movil.ts` |
| Compañías y ofertas de alarmas | `src/data/alarmas.ts` |
| Compañías y ofertas de luz y gas | `src/data/luz-gas.ts` |
| Colores y tipografía | `src/app/tokens.css` |

- **Añadir una oferta:** dentro de `ofertas: []` de la compañía (hay un ejemplo comentado en WiBe). Si `precioMensual` es `null` se muestra «Consúltanos».
- **Añadir una compañía:** copia un bloque `{ slug, nombre, prioritaria, ofertas: [] }`. Su página se crea sola en `/servicio/slug`.
- **Logos de compañías:** guarda el archivo en `public/logos/` y añade `logo: "/logos/wibe.svg"` a la compañía. Sin logo se muestra el nombre en grande.
- **Antes de publicar:** rellena `legal` en `src/config/contacto.ts` y revisa los textos de `/privacidad`, `/aviso-legal` y `/cookies`.

## Mensajes de WhatsApp (para los flujos de AveroChat)

Cada botón abre WhatsApp con un mensaje según lo que eligió el cliente, terminado en una referencia fija:

```
Hola JSMILE, me interesa fibra y móvil con WiBe.
Me llamo Ana García.
Dirección para comprobar cobertura: C/ Mayor 1, Madrid.
Horario preferido: por la tarde.

Ref: JS-FIB-WIBE-FIBRA-MOVIL
```

Formato de la referencia: `JS-<SERVICIO>-<COMPAÑÍA>-<PRODUCTO>`
- Servicio: `FIB` fibra y móvil · `ALA` alarmas · `ENE` luz y gas · `EST` estudio gratuito · `GEN` general
- Compañía: el `slug` en mayúsculas (`WIBE`, `O2`, `3D-SEGURIDAD`, `GANA-ENERGIA`…) o `SIN-COMPANIA`
- Producto: id del producto u oferta (`FIBRA`, `MOVIL`, `FIBRA-MOVIL`, `HOGAR`, `NEGOCIO`, `LUZ`, `GAS`, `LUZ-GAS`)

Cuando el cliente deja datos (con consentimiento), además se envían por `POST /api/leads` y, si existe `LEAD_WEBHOOK_URL`, se reenvían ahí en JSON con `ref`, `canal`, `pagina` y `fecha`.

## Recursos de marca (`public/brand/`)

- `logo.svg` / `logo.png` (2048 px): logotipo a color, fondo transparente
- `logo-white.svg` / `logo-white.png`: versión para fondos oscuros
- `logo-square.svg` / `logo-square-1024.png`: logotipo sobre cuadrado blanco (redes, Open Graph)
- `src/app/icon.png` (512), `apple-icon.png` (180) y `favicon.ico` (el original)

## Páginas

`/` · `/fibra-movil` · `/alarmas` · `/luz-gas` · `/<servicio>/<compañía>` · `/estudio-gratuito` · `/contacto` · `/quienes-somos` · `/carrito` (pedido por WhatsApp) · `/privacidad` · `/aviso-legal` · `/cookies` · 404 personalizada · `sitemap.xml` · `robots.txt` · imágenes para compartir (`opengraph-image`)


## SEO

Informes de auditoría en `seo-audit/`. Títulos, canonical y datos estructurados en `src/lib/seo.ts` y `src/config/seo.ts`.

---

Diseño y desarrollo web: WebGallery, Kourosh
