// Builds the website's responsive images from the originals in assets/.
// Run with `node scripts/prepare-images.mjs` after replacing an original.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const report = (target, info) => console.log(`${target}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);

async function photo(source, name, widths, crop) {
 for (const width of widths) {
  for (const [ext, encode] of [['avif', img => img.avif({ quality: 50, effort: 6 })], ['webp', img => img.webp({ quality: 78 })]]) {
   let img = sharp(source);
   if (crop) img = img.extract(crop);
   const target = `public/images/${name}-${width}.${ext}`;
   report(target, await encode(img.resize({ width, withoutEnlargement: true })).toFile(target));
  }
 }
}

await mkdir('public/images', { recursive: true });

// Rental photo is already 16:9, the shape it is shown at on phones.
await photo('assets/generated/rental-documents.png', 'rental-documents', [480, 720, 1080]);

// Browser-tab and home-screen icons, from the logo's document mark on a white rounded square.
// The header and footer use public/brand/nammadesk-logo.svg directly, so the logo needs no build step.
const icon = 'assets/brand/icon.svg';
report('src/app/icon.png', await sharp(icon, { density: 300 }).resize(96, 96).png({ palette: true, quality: 90, effort: 10 }).toFile('src/app/icon.png'));
report('src/app/apple-icon.png', await sharp(icon, { density: 300 }).resize(180, 180).flatten({ background: '#ffffff' }).png({ palette: true, quality: 90, effort: 10 }).toFile('src/app/apple-icon.png'));
