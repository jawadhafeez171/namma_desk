# Validation — 5 December 2026

## Lint

`npm run lint` passed without warnings or errors. The initial anonymous-export configuration warning was corrected.

## TypeScript

`npm run typecheck` passed. The final production build also completed its TypeScript check successfully.

## Production build

`npm run build` passed with Next.js 16.5.0. All pages are statically generated into `out/`. No server application or database is required in production.

## Responsive layouts

Playwright checked the homepage, directory, income service, pricing and contact pages at 320, 390, 768, 1024 and 1440px: all 25 combinations passed the horizontal-overflow check. Full-page 390px and 1440px homepage screenshots were visually inspected. A 320px contact-panel overflow was fixed and verified. The mobile service page price and contact panel are visible within the tested initial 390×844px screen.

## Interactions and routes

- All 15 public content routes returned 200, had one primary heading, NammaDesk titles and noindex metadata.
- Local page links resolved to the intended catalogue of routes.
- English and Kannada search, category filters, no-result messaging and reset passed.
- Mobile menu, service navigation and FAQ expansion passed.
- Call and WhatsApp targets matched the supplied +91 98866 58462. No calls or messages were sent during testing.
- Unknown paths returned 404; robots disallowed indexing and the sitemap contained service URLs.
- No browser runtime errors were recorded in the route checks; no forms or upload inputs were present.

## Accessibility

Automated axe WCAG 2 A/AA and WCAG 2.1 AA checks passed for the homepage, directory, income service, pricing and contact pages after correcting small-label and table-header contrast. Automated checks do not establish complete accessibility compliance. Focus styles, reduced-motion support, skip navigation, labelled search, native disclosure controls and semantic landmarks are included.

## Test execution

The initial run passed route, search, mobile interaction and crawler checks. Responsive overflow and accessibility failures were corrected; their targeted reruns passed. All six test cases have passed across the initial and targeted runs. Test source is in `tests/site.spec.ts`; reports and screenshots are under `work/` (ignored).

## Remaining release limitations

Local implementation only; not publicly deployed. Legal policies and operational claims require the review recorded in `LAUNCH-CHECKLIST.md`. Kannada phrases and search are present, not a fully translated site. Fonts are self-hosted through `next/font` (no third-party requests).

## Clear messaging and mobile-first refinement

Updated the homepage to name document assistance and Bangalore directly, shortened service descriptions, made the price-related action explicit, and removed decorative hero content on phones. Enlarged mobile search and touch targets. Production build (including TypeScript) and lint passed. Mobile navigation/contact/FAQ, all 25 responsive page-width combinations and the five-page automated accessibility check passed again. The revised mobile homepage screenshot was visually inspected.

## Compact mobile layout and supplied logo — 6 December 2026

The phone layout now uses compact cards, a shorter header and hero, and persistent 50px contact actions. Tests passed for reaching service prices, 44px minimum primary controls at 320px and 390px, mobile navigation, responsive overflow and automated accessibility. The supplied logo replaced the temporary branding, and the user then requested a navy/royal-blue/gold variant. The original file remains unchanged; the palette variant is served from `public/brand/nammadesk-logo-palette.png`. Final build including TypeScript passed. Lint passed after the layout/logo integration. Browser checks confirmed the palette image loads at 390px and 1440px. Preview remains available on port 3007.

## Expanded certificates and generated imagery — 6 December 2026

The catalogue now contains 16 services and the website has 27 content routes. Twelve new certificate enquiry pages use null prices and explicit quote labels; the four approved prices are unchanged. Search/filter/reset, all new routes and quote/contact behaviour, responsive overflow and accessibility checks passed. The long civil-contractor page's contact panel ended at approximately 666px on a 390×844px viewport.

Two illustrative images were generated and added to the homepage. The desktop hero image is approximately 95 KB; rental image variants are approximately 27 KB (phone) and 73 KB (desktop). Browser network checks verified that a 390px phone requests only the 600px rental image, not the large hero photograph; 1440px desktop requests both desktop variants. Photos have descriptive accessible labels and visible illustrative-image captions. Final production build/TypeScript, lint, responsive overflow and automated accessibility checks passed after image integration. Original generated images and prompts are saved under `assets/generated/`.

## Mobile-first rebuild and warmer copy — 6 December 2026

The stylesheet was rewritten mobile first (phone base, 700px and 1000px additions) with a warmer cream palette alongside navy, gold and royal blue. Homepage, service-page and button copy now uses plain, conversational language; claims of "transparent" or "upfront" pricing were replaced with "cost agreed before we start", because 12 services are quote-only. Service pages show the included list beside the price on desktop and below it on phones. The preview server now serves Next.js prefetch files, removing the nine 404s per page. Lint, build and all eight Playwright tests passed.
