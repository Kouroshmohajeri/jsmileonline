# SEO audit: JsmileOnline (localhost:3002, pre-launch)

**Date:** 2 December 2026
**Scope:** 14 pages rendered in the browser, plus raw HTML, `robots.txt` and `sitemap.xml`, plus the Next.js source.
**Business type:** local service / lead generation (telecoms, energy and alarm reseller in Barcelona).

**Not covered:** the site isn't online yet, so there is no backlink, field Core Web Vitals (CrUX), Search Console or SERP data. The claude-seo Python runtime couldn't be set up in this workspace because it has no internet access, so these findings come from manual inspection, not the bundled scripts.

## SEO health score (estimate): 64 / 100

| Category | Weight | Score | Notes |
|---|---|---|---|
| Technical SEO | 22% | 80 | Server-rendered HTML, valid robots.txt and sitemap, real 404, security headers. Canonical inheritance bug. |
| Content quality | 23% | 55 | Thin company pages (110 to 200 words), no "about us", hidden H1 on the home page. |
| On-page SEO | 20% | 70 | Unique titles and descriptions on main pages. Legal pages reuse the home description. |
| Schema | 10% | 40 | One `LocalBusiness` with no address, no `Offer`, no `BreadcrumbList`. |
| Performance | 10% | 65 | Preloader delays first paint about 1.2 s on every load. Home HTML is 135 KB (logo SVG inlined 3 times). Not measured in the field. |
| AI search readiness | 10% | 55 | Clear offers and prices, but weak entity signals (name, address and phone differ between sites). |
| Images | 5% | 85 | Logos have accessible names. OG image is a square logo, not 1200×630. |

## What works well
- **Server-rendered:** every offer name and plan is in the HTML Google receives, with no JavaScript needed.
- **Crawl files:** `robots.txt` allows everything except `/api/` and points to a 21-URL sitemap.
- **404:** unknown URLs return a real 404 status with a custom page.
- **Titles and descriptions:** every service and company page has its own, with the brand suffix.
- **Language:** `lang="es"` is set and the viewport is correct.
- **Indexing control:** the cart, legal and 404 pages are `noindex`.

## Findings

### High
1. **Business name, address and phone are inconsistent across the web.** Google ties local results to consistent business data.
   - **Phone:** the site and schema use 681 800 455; the Aviso legal and jsmile.es use 681 877 677.
   - **Email:** adm@jsmile.es on the site; info@jsmile.es in the legal data.
   - **Name:** "JSMILE Online" here; "Just Smile" / "JUST SMILE 23 SL" in the legal data.
   - **Address:** shown only in the Aviso legal.
   *Fix:* choose one public phone and email, show the shop address (Plaça de la Creu 8, Local 4, Galeries Cal Ti, 08020 Barcelona) in the footer and Contacto page, and use exactly the same data on Google Business Profile.
2. **`LocalBusiness` schema is missing its local essentials.** It has no `address`, `geo`, `openingHoursSpecification`, `sameAs` (Instagram, GBP) or `parentOrganization`/`legalName`, and `areaServed` is the whole of Spain.
3. **Company pages are thin or duplicated.** Lowi, Endesa and Gana Energía have no offers (around 110 words, the same "Pídenos las tarifas" text). Segurma and Iberdrola are under 200 words. These pages compete with the operators' own sites, so each needs something unique: who it suits, coverage in Barcelona, how switching works with you, and real visible Q&A.
4. **No trust page.** A YMYL-adjacent business (contracts, bills) has no "Quiénes somos" page with the shop, team, years of activity and how you are paid. This affects E-E-A-T.

### Medium
5. **Every page inherits the home canonical.** The root layout sets `canonical: "/"`, so Aviso legal, Privacidad, Cookies, Carrito and the 404 all declare the home page as canonical. They're `noindex`, so the impact is limited, but it's wrong. Remove the root canonical and set it per page.
6. **Legal pages reuse the home meta description.**
7. **The H1 on the home page is visually hidden.** Accessible hidden text is fine, but the home page now has almost no visible copy (146 words). A short visible line under the four boxes (e.g. "Comparamos fibra, luz y alarmas en Barcelona y te lo tramitamos por WhatsApp") would give Google and users context.
8. **Prices aren't in structured data.** Add `Service` + `Offer` (`price`, `priceCurrency: EUR`, `unitText: MONTH`) on the O2, WiBe, Avatel and alarm pages, and `BreadcrumbList` on service and company pages.
9. **The preloader runs on every full page load.** It covers the page for about 1.2 s, which delays the first visual impression (LCP as users see it) on every landing from Google. Consider showing it only on the first visit of a session (that was the original behaviour).
10. **Social sharing.** `og:url` is missing, and the OG image is a square logo; WhatsApp and Facebook crop it badly. Create a 1200×630 image per service.
11. **Home HTML is 135 KB** because the logo SVG paths are inlined three times (preloader, header, footer). Use the `/brand/logo.svg` file for the header and footer.

### Low
12. **Sitemap:** no `<lastmod>`, and `changefreq`/`priority` are ignored by Google.
13. **Long title:** "Estudio gratuito de tu factura de luz, gas o fibra | JSMILE Online" is 66 characters and will be cut off.
14. **llms.txt:** optional; Google ignores it, but it's cheap to add.
15. **Languages:** you serve customers in 5 languages but the site is only in Spanish. A Catalan version could be a later local-SEO opportunity.

## Before launch (blocking)
- Set `NEXT_PUBLIC_SITE_URL=https://www.jsmileonline.es` in production. Canonicals, sitemap and OG URLs depend on it.
- Create and verify **Google Business Profile** and **Search Console**, then submit the sitemap.
