import Image from 'next/image';

// WebP at a few widths. Tablets show the close framing of the doorstep handover beside the hero text, and phones skip it;
// from 1280px the wide framing replaces it as the hero background, its plain wall carrying the headline.
const set = (name: string, widths: number[]) => widths.map(w => `/images/${name}-${w}.webp ${w}w`).join(', ');

export function HeroImage() {
 return <figure className="hero-media">
  <picture>
   <source media="(min-width: 1280px)" type="image/webp" srcSet={set('doorstep-wide', [1280, 1817])} sizes="100vw"/>
   <source media="(min-width: 768px)" type="image/webp" srcSet={set('doorstep', [480, 768, 1080])} sizes="45vw"/>
   {/* Phones hide the hero photo (it appears further down the page), so they get a 1×1 placeholder and download nothing. */}
   <source media="(max-width: 767px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"/>
   <Image src="/images/doorstep-768.webp" alt="A KagazFast courier handing a document envelope to a smiling customer at her front door" width={1080} height={608} loading="eager" fetchPriority="high" decoding="async"/>
  </picture>
 </figure>;
}
