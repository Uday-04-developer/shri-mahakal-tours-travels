# SEO

Local SEO for Shri Mahakal Tours & Travels (Sehore). This site can be technically strong and locally relevant. It cannot be guaranteed to rank #1 for “taxi in Bhopal” or similar queries.

Website SEO and Google Business Profile are separate. Local pack rankings depend mainly on relevance, distance, and prominence.

## What the codebase now does

- Unique routes for services, Sehore/Bhopal/Indore/Ujjain, core destinations, and core routes
- Per-page titles, descriptions, canonicals (when `VITE_SITE_URL` is set), Open Graph, and Twitter tags
- JSON-LD: TravelAgency / LocalBusiness, WebSite, BreadcrumbList, FAQPage
- `robots.txt` + build-time `sitemap.xml`
- Crawlable footer and in-content internal links
- Homepage H1 and intro copy aimed at Sehore taxi/cab intent without stuffing

## Missing business information (do not invent)

- [ ] Live website origin (`VITE_SITE_URL`, including `https://` if the site is on HTTPS)
- [ ] Exact Google Business Profile name as verified
- [ ] Accurate geo coordinates (footer map pin is approximate — not used in schema)
- [ ] Office opening hours
- [ ] Additional official profiles beyond Instagram
- [ ] Whether to publish AggregateRating in schema (only if it matches the live Google profile)
- [ ] Exact fares, distances, and drive times (pages intentionally omit these)
- [ ] Brand OG image / logo file for social sharing
- [ ] Confirm email `mahakaltourandtravels4@gmail.com` is monitored
- [ ] Confirm public phone `9039312210` vs WhatsApp `+91 97134 54546`

## Google Search Console (outside the codebase)

1. Verify the domain in Search Console
2. Set `VITE_SITE_URL` and redeploy so sitemap locs are absolute
3. Submit `https://YOUR-DOMAIN/sitemap.xml`
4. Inspect the homepage and request indexing
5. Request indexing for `/locations/sehore`, `/services`, and `/contact`
6. Monitor coverage, queries, impressions, and clicks
7. Fix any discovered crawl/indexing issues

Code cannot request indexing for you.

## Google Business Profile (business owner)

1. Verify the profile if it is not already verified
2. Business name must match the real legal/trading name — do not keyword-stuff the name
3. Primary category: typically Taxi service (confirm in GBP)
4. Add service categories that you actually offer
5. Address: Opposite Sehore Bus Stand, Sehore, Madhya Pradesh 466001
6. Service area: Sehore and the cities you genuinely cover
7. Phone, website, hours, photos, and services — keep them accurate
8. Description: Sehore taxi/cab, local + outstation, pilgrimage, family travel — no fake “No.1” claims
9. Ask genuine customers for reviews. Do not buy, fake, or gate reviews
10. Existing Google reviews on the site are testimonials only; do not rewrite them into claims customers did not make

GBP is usually more important than the website for “taxi near me” / local pack results.

## 3-month content roadmap

### Month 1

- Technical SEO (this release)
- Homepage + Sehore location page + core service pages
- Google Business Profile accuracy
- Search Console + sitemap
- Structured data review in Rich Results Test

### Month 2

- Keep Bhopal, Indore, Ujjain, and the four route pages updated with real operational notes
- Add FAQs that come from actual customer questions
- Improve internal links from the homepage destination strip where a real page exists

### Month 3

- Add a destination or route page only when the business actually runs it and you can write useful copy (Ayodhya, Varanasi, Kedarnath, Pachmarhi, etc.)
- Local travel guides that answer real questions
- Do not publish pages just to increase page count

## Remaining technical TODOs

- [ ] Set `VITE_SITE_URL` before launch
- [x] Cloudflare Pages SPA fallback is in `public/_redirects` (`/* /index.html 200`). Keep `vercel.json` as the current Vercel rewrite until that host is retired.
- Staff URLs under `/staff` stay out of the sitemap, use `noindex`, and are disallowed in `robots.txt`. Do not add a Staff link to the navbar or footer.
- [ ] Consider prerender/SSR later if Search Console shows weak JavaScript rendering
- [ ] Add a dedicated Open Graph image
- [ ] Replace remaining Unsplash/placeholder images and their alt text
- [ ] Soft-404s: unknown URLs currently rewrite to `index.html` (SPA). Prerender or server 404s would be stronger
- [ ] Do not add AggregateRating JSON-LD unless it matches the live profile

## What not to do

- Do not create dozens of thin city doorway pages
- Do not duplicate the same paragraph with a city name swapped
- Do not promise #1 on Google
- Do not fake offices, reviews, ratings, hours, or coordinates
