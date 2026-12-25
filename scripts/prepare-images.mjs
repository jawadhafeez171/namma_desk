// Builds the website's responsive images from the originals in assets/.
// Run with `node scripts/prepare-images.mjs` after replacing an original.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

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

// Browser-tab and home-screen icons: the logo's mark on a navy tile.
// The header and footer use public/brand/kagazfast-*.svg directly, so the logo needs no build step.
const icon = 'assets/brand/icon.svg';
copyFileSync(icon, 'src/app/icon.svg');
report('src/app/icon.png', await sharp(icon, { density: 300 }).resize(96, 96).png({ palette: true, quality: 90, effort: 10 }).toFile('src/app/icon.png'));
// iOS rounds the corners itself, so the home-screen icon fills the square.
const square = Buffer.from(readFileSync(icon, 'utf8').replace('rx="14"', 'rx="0"'));
report('src/app/apple-icon.png', await sharp(square, { density: 300 }).resize(180, 180).png({ palette: true, quality: 90, effort: 10 }).toFile('src/app/apple-icon.png'));
// favicon.ico for browsers and tools that ask for it by name: one 32px PNG inside an ICO wrapper.
const png = await sharp(icon, { density: 300 }).resize(32, 32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('src/app/favicon.ico', Buffer.concat([head, png]));
console.log('src/app/favicon.ico', 22 + png.length, 'bytes');
