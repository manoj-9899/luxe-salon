# SEO System — Luxe Studio Salon

Complete local SEO implementation for Hyderabad / Jubilee Hills salon discovery.

## File Map

| File | Purpose |
|------|---------|
| `src/lib/seo/constants.ts` | Site URL, local area, business `@id` |
| `src/lib/seo/keywords.ts` | Local keyword sets per page type |
| `src/lib/seo/metadata.ts` | `buildPageMetadata()`, `rootMetadata` |
| `src/lib/seo/schemas.ts` | JSON-LD: LocalBusiness, Service, FAQ, Breadcrumb, WebSite |
| `src/lib/seo/og.tsx` | Dynamic OG image generator |
| `src/lib/seo/index.ts` | Public API exports |
| `src/app/sitemap.ts` | XML sitemap (39 URLs) |
| `src/app/robots.ts` | Crawl rules + sitemap reference |
| `src/app/og/route.tsx` | Dynamic OG images (`/og?title=...`) |
| `src/app/opengraph-image.tsx` | Default OG fallback |
| `src/components/seo/json-ld.tsx` | Renders structured data scripts |

## Metadata

Every page uses `buildPageMetadata()` with:

- Unique **title** & **description** (local keywords: Jubilee Hills, Hyderabad)
- **Canonical URL**
- **keywords** array
- **Open Graph** + **Twitter** cards
- **Dynamic OG image** per page via `/og` route
- **robots** directives (confirmation page: `noindex`)

## Structured Data (JSON-LD)

| Schema | Where |
|--------|-------|
| `WebSite` | Root layout |
| `BeautySalon` (LocalBusiness) | Root layout + Contact page |
| `BreadcrumbList` | All pages using `<Breadcrumbs />` |
| `Service` | Each `/services/[category]/[slug]` page |
| `FAQPage` | `/bridal` page |

## Dynamic OG Images

```
/og?title=Bridal%20Studio&subtitle=Jubilee%20Hills&tag=Bridal
```

Used automatically by `buildPageMetadata()` — each page passes custom `og` params.

## Local SEO Targets

Primary geo keywords:

- Jubilee Hills
- Hyderabad
- Telangana

Service-intent keywords per page (e.g. `bridal makeup Hyderabad`, `hair salon Jubilee Hills`).

## Post-Launch

1. Submit `https://luxe-studio.com/sitemap.xml` to Google Search Console
2. Verify Google Business Profile matches `localBusinessJsonLd` address/phone
3. Replace `siteConfig.url` with production domain before deploy
4. Update geo coordinates in `schemas.ts` if needed
