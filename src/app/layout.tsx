import type { Metadata, Viewport } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";
import { DESCRIPCION_PORTADA, TITULO_PORTADA } from "@/config/seo";
import { SITE, jsonLd, schemaNegocio } from "@/lib/seo";
import { PRELOADER_SCRIPT } from "@/components/Preloader";
import { Preloader } from "@/components/Preloader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFlotante } from "@/components/WhatsAppFlotante";
import { AvisoCookies } from "@/components/AvisoCookies";
import { AvisoCarrito } from "@/components/AvisoCarrito";
import { CarritoProvider } from "@/lib/carrito";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Radio_Canada_Big({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-rc-big",
  display: "swap",
});
const body = Radio_Canada({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-rc",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITULO_PORTADA,
    template: "%s | JSMILE Online",
  },
  description: DESCRIPCION_PORTADA,
  applicationName: "JSMILE Online",
  openGraph: { type: "website", locale: "es_ES", siteName: "JSMILE Online" },
};

export const viewport: Viewport = {
  themeColor: "#021634",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schemaNegocio())} />
      </head>
      <body>
        <CarritoProvider>
        <Preloader />
        <a href="#contenido" className="saltar">Saltar al contenido</a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        <WhatsAppFlotante />
        <AvisoCarrito />
        <AvisoCookies />
        </CarritoProvider>
        <Analytics />
      </body>
    </html>
  );
}
