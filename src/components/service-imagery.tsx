import Image from 'next/image';

// AVIF with WebP fallback. srcSet widths let each screen pick a sharp-enough file for its density without over-downloading.
const set = (name: string, widths: number[], ext: string) => widths.map(w => `/images/${name}-${w}.${ext} ${w}w`).join(', ');

export function RentalPhoto() {
 const sizes = '(min-width: 1000px) 540px, (min-width: 700px) calc(100vw - 64px), calc(100vw - 36px)';
 return <figure className="rental-photo">
  <picture>
   <source type="image/avif" srcSet={set('rental-documents', [480, 720, 1080], 'avif')} sizes={sizes}/>
   <source type="image/webp" srcSet={set('rental-documents', [480, 720, 1080], 'webp')} sizes={sizes}/>
   <Image src="/images/rental-documents-720.webp" alt="Illustrative close-up of someone reviewing paperwork beside house keys and a navy document folder" width={1080} height={608} loading="lazy" decoding="async"/>
  </picture>
  <figcaption>Paperwork for your next move. <span>Illustrative image</span></figcaption>
 </figure>;
}
