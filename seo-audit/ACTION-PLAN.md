# SEO action plan: JsmileOnline

## Quick wins (code changes, under 1 day)
| # | Action | Effort | Unblocks | How we'd know it failed |
|---|---|---|---|---|
| 1 | Remove the root `canonical: "/"`; add per-page canonicals and descriptions for legal pages | 15 min | Clean indexing | Search Console reports "Duplicate, Google chose different canonical" |
| 2 | Enrich `LocalBusiness` schema: address, geo, legalName, sameAs, opening hours, areaServed Barcelona | 30 min | #5, local pack | Rich Results Test shows missing fields |
| 3 | Add `BreadcrumbList` + `Service`/`Offer` schema to service and company pages | 1–2 h | Price-rich results | Rich Results Test errors |
| 4 | Show the shop address and one phone in the footer and Contacto page | 15 min | #2, #5 | Your business data still differs between the site and GBP |
| 5 | Add `og:url` and a 1200×630 share image per service | 1 h | Better WhatsApp/social previews | Preview still shows the cropped logo |
| 6 | Shorten the Estudio gratuito title (≤ 60 characters) | 5 min | | Truncated in Search Console snippets |
| 7 | Preloader only on the first visit per session (business decision) | 10 min | Faster perceived LCP | Field LCP > 2.5 s in CrUX after launch |

## Strategic (1–4 weeks)
| # | Action | Depends on | Leading indicator |
|---|---|---|---|
| A | Create and verify the Google Business Profile with the same business data as the site | Quick win #4 | GBP views and calls in the first 30 days |
| B | Write unique content for each company page (who it suits, coverage in Barcelona, how switching works, visible Q&A) | | Impressions per company URL in Search Console |
| C | "Quiénes somos" page: shop, team, how you work, photos | | Time on page; branded searches |
| D | Ask existing customers for Google reviews | A | Review count and average rating |
| E | Decide whether to `noindex` companies without offers (Lowi, Endesa, Gana Energía) until you have prices | B | Thin pages excluded from Search Console coverage |
| F | Catalan version of key pages | B, C | Impressions for Catalan queries |

## 30-day recheck (after launch)
- Search Console: indexed pages ≈ 21, no canonical conflicts.
- PageSpeed / CrUX: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on mobile.
- GBP: verified, and the business data matches the site exactly.
