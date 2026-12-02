# JSMILE Online: live SEO audit (www.jsmileonline.es, 2 Dec 2026, 20:05)

First audit on the real domain, hosted on Vercel. Checked in the browser: 14 key pages, robots, sitemap, share images, 404, redirects and response headers.
PageSpeed Insights could not be run from here.

## Score: about 85/100

The site itself is in very good shape. What's missing is outside the code: Google doesn't know about the site yet.

## Live checks that pass

| Check | Result |
|---|---|
| HTTPS and HSTS | Yes, `strict-transport-security: max-age=63072000` |
| `jsmileonline.es` → `www.jsmileonline.es` | 301 redirect, path kept (/contacto → www/contacto) |
| `http://` → `https://` | Redirected |
| Canonical, sitemap, robots, business data | All use `https://www.jsmileonline.es`, so `NEXT_PUBLIC_SITE_URL` works |
| Sitemap | 19 URLs, all on www, noindex pages left out |
| robots.txt | Everything allowed except /api/, sitemap listed |
| 404 | Real 404 status |
| Titles, descriptions, H1 | One H1 per page; titles 24–57 characters, descriptions 69–153 |
| noindex | Endesa, cart and legal pages, as planned |
| Share images | Every page has one; company images return PNGs |
| Speed (your Mac, Madrid) | Served from Vercel Paris (cdg1), cache HIT, server response 31 ms, page loaded in 0.3 s |

## Findings

| # | Priority | Finding | Fix |
|---|---|---|---|
| 1 | High | Google hasn't indexed the site yet (a `site:jsmileonline.es` search finds nothing). Normal for a domain that went live today. | Add the domain to Google Search Console (Domain property, verified with a TXT record in GoDaddy), submit `https://www.jsmileonline.es/sitemap.xml` and request indexing of the home page |
| 2 | High | Vercel Web Analytics isn't on the live site yet: no tracking script, and the cookies page still has the old text. The analytics commit hasn't been deployed. | Run `npm install @vercel/analytics`, then commit and push `package.json`, `package-lock.json` and the code. Check the build succeeds in Vercel, then click Enable in the Analytics tab |
| 3 | High | No Google Business Profile yet | Create it with the same name, address, phone (681 800 455), hours (Mon–Sat 9:00–21:00) and the www site link |
| 4 | Medium | No reviews or links from other sites | Ask customers for reviews; link to jsmileonline.es from jsmile.es and your social profiles |
| 5 | Medium | Estudio gratuito is the thinnest page Google can index (about 120 words) | A short paragraph on what we compare and what the customer gets |
| 6 | Low | Bing isn't set up | Bing Webmaster Tools can import the site from Search Console in one click |

## 30-day recheck

- Search Console: 19 pages indexed, no "Duplicate" or "Crawled, currently not indexed" errors.
- Vercel Analytics shows visits, with Google among the referrers.
- PageSpeed Insights on mobile for `/` and `/fibra-movil/o2`: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- `site:jsmileonline.es` shows the home page and the service pages.
