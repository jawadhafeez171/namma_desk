# KagazFast.com

Local Next.js App Router / TypeScript website (plain CSS in `src/app/globals.css`) for private documentation assistance in Bangalore. No backend, accounts, database, payment processing, forms or uploads.

## Run

`npm install` then `npm run dev`. Open http://127.0.0.1:3007.

`npm run lint`, `npm run typecheck`, `npm run build` validate the project. The build produces a static site in `out/`. Run `npm run preview` (or `npm start`) to serve that production build at http://127.0.0.1:3007.

With the preview running, `npm run test:e2e` checks routes, metadata, search, filters, mobile navigation, contact URLs, responsive overflow and automated WCAG AA rules. Tests use the installed Chrome browser; set `CHROME_PATH` if its location differs. Screenshots and reports go to `work/`.

## Content and configuration

- Confirmed services and prices: `src/lib/services.ts`.
- Homepage: `src/app/page.tsx`.
- Supporting pages: `src/app/[page]/page.tsx`.
- Service landing pages: `src/app/services/[slug]/page.tsx`.
- Visual system: `src/app/globals.css`. It is mobile first: base rules are the phone layout, with additions at 700px (tablet) and 1000px (desktop).
- Phone/WhatsApp are configured in `.env.local` using the user-approved +91 98866 58462. Copy `.env.example` for a new environment and supply approved values. Environment changes require a restart/rebuild.
- English copy with Kannada text, font fallback and searchable Kannada service keywords; full translated pages are not implemented.
- Links use `prefetch={false}`: pages are static files that load quickly on tap, and phones no longer download every linked page in the background. Keep it on new links.
- Inter and Plus Jakarta Sans are loaded with `next/font/google`: they are downloaded when the site is built and served from the site itself, so visitors never contact Google. Building therefore needs internet access.
- Noto Sans Kannada is the Kannada subset in `src/app/fonts/`, limited to Kannada characters and ₹. It comes first in the font stacks, so ₹ is drawn from it instead of downloading extended-Latin font files for one glyph.
- The logo is `public/brand/kagazfast-logo.svg` (lettering converted to outlines, so it needs no font). Its sources are in `assets/brand/`: `logo-header.svg`, `logo-full.svg` (with tagline), `mark.svg` and `icon.svg`; `assets/brand/source/build.cjs` rebuilds them. The browser-tab and home-screen icons (`src/app/icon.png`, `apple-icon.png`) are built from `assets/brand/icon.svg` by `scripts/prepare-images.mjs`.
- Text sizes are in `rem`, so they follow the visitor's browser text-size setting. All colours are variables in the `:root` block at the top of `globals.css`.
- The original supplied logo (`logo.png`, its palette variant and the old icon source) is kept in `assets/brand/previous/` and is no longer served.
- The directory includes 16 services. Rent agreements and affidavits are ₹600 plus delivery, and every certificate is ₹2,000. No invented coverage neighbourhoods, reviews, branch addresses or authorisations.

## Website images

The homepage uses generated illustrative photography, not photographs of actual staff or clients. Original images and their generation briefs are in `assets/generated/`. `node scripts/prepare-images.mjs` builds the served files: AVIF with WebP fallback at 480/720/1080px for phones (the hero is cropped to 16:10 for them) and 800/1200px for larger screens, plus the header logo as compressed PNGs at 400/600/800px. Browsers pick the smallest file that is sharp on their screen; a 3x phone downloads about 82 KB of images on the homepage. The earlier document illustration component remains as an unused alternative.

## Publication status

Local preview only. Default robots and page metadata block indexing while `NEXT_PUBLIC_LAUNCH_READY=false`. This is an indexing preference, not access control. Do not upload a draft publicly. Complete `LAUNCH-CHECKLIST.md` before deployment or setting the flag to true.
