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
- Plus Jakarta Sans (a variable font, used for all Latin text) is loaded with `next/font/google`: it is downloaded when the site is built and served from the site itself, so visitors never contact Google. Building therefore needs internet access.
- Noto Sans Kannada is the Kannada subset in `src/app/fonts/`, limited to Kannada characters and ₹. It comes first in the font stacks, so ₹ is drawn from it instead of downloading extended-Latin font files for one glyph.
- The logo source is `assets/brand/source/kagazfast-logo-source.png` (paper plane, lettering and tagline on white). `node scripts/prepare-logo.mjs` cuts out the plane and the lettering with transparent backgrounds as `public/brand/kagazfast-mark.webp` and `kagazfast-wordmark.webp`, which the header and footer show side by side, and builds the browser icons (`src/app/icon.png`, `apple-icon.png`, `favicon.ico`) from the plane.
- Text sizes are in `rem`, so they follow the visitor's browser text-size setting. All colours are variables in the `:root` block at the top of `globals.css`: charcoal #171717 for text, vermilion #D92D20 for main actions and brand accents, deep teal #087F78 for links and detail, soft mint #EFF8F6 for tinted surfaces, and white.
- Earlier logos (the NammaDesk originals and the first KagazFast SVG set with its builder) are kept in `assets/brand/previous/` and are no longer served.
- The directory includes 19 services, including passport (₹4,000) and Hajj (₹2,000) application assistance; the succession certificate price varies by case. Affidavits are ₹600 plus delivery; rental agreements start at ₹999 and lease agreements at ₹1,500. Most certificates are ₹2,000; birth certificate changes through a court order start at ₹6,500 and death certificate copies are ₹3,000 and other death certificate work ₹15,000, delivery included. No invented coverage neighbourhoods, reviews, branch addresses or authorisations.

## Website images

The layout follows the three mockups in `assets/design/mockups/` (home, services and a service page). The homepage hero is a generated doorstep-handover photo in two framings, kept in `assets/generated/hero/`: `doorstep.png` for phones and tablets and `doorstep-wide.png` for desktop, where the headline sits on its plain wall. The folder and clipboard illustrations are cut from the mockups. All are illustrative, not photographs of actual staff or clients. `node scripts/prepare-images.mjs` builds the served files: the hero as WebP at 480/768/1080px (close) and 1280/1817px (wide), and the two illustrations as WebP with their mint background made transparent. Older generated images and their briefs remain in `assets/generated/`.

## Publication status

Local preview only. Default robots and page metadata block indexing while `NEXT_PUBLIC_LAUNCH_READY=false`. This is an indexing preference, not access control. Do not upload a draft publicly. Complete `LAUNCH-CHECKLIST.md` before deployment or setting the flag to true.
