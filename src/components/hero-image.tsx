import Image from 'next/image';

// AVIF with WebP fallback. The phone layout shows it as a short banner, the desktop one as the hero's right column.
const set = (widths: number[], ext: string) => widths.map(w => `/images/rental-documents-${w}.${ext} ${w}w`).join(', ');
const sizes = '(min-width: 1024px) 560px, (min-width: 768px) 45vw, calc(100vw - 32px)';

export function HeroImage() {
 return <figure className="hero-media">
  <picture>
   <source type="image/avif" srcSet={set([480, 720, 1080], 'avif')} sizes={sizes}/>
   <source type="image/webp" srcSet={set([480, 720, 1080], 'webp')} sizes={sizes}/>
   <Image src="/images/rental-documents-720.webp" alt="Someone reviewing rental paperwork at home, beside house keys and a navy document folder" width={1080} height={608} loading="eager" fetchPriority="high" decoding="async"/>
  </picture>
 </figure>;
}
