import Image from 'next/image';

// WebP at a few widths. Phones and tablets show the close framing of the doorstep handover under or beside the hero text;
// desktop swaps in the wide framing as the hero background, its plain wall carrying the headline.
const set = (name: string, widths: number[]) => widths.map(w => `/images/${name}-${w}.webp ${w}w`).join(', ');

export function HeroImage() {
 return <figure className="hero-media">
  <picture>
   <source media="(min-width: 1024px)" type="image/webp" srcSet={set('doorstep-wide', [1280, 1817])} sizes="100vw"/>
   <source type="image/webp" srcSet={set('doorstep', [480, 768, 1080])} sizes="(min-width: 768px) 45vw, 100vw"/>
   <Image src="/images/doorstep-768.webp" alt="A KagazFast courier handing a document envelope to a smiling customer at her front door" width={1080} height={608} loading="eager" fetchPriority="high" decoding="async"/>
  </picture>
 </figure>;
}
