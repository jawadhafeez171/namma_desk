// Builds the website's responsive images from the originals in assets/.
// Run with `node scripts/prepare-images.mjs` after replacing an original.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const report = (target, info) => console.log(`${target}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);

await mkdir('public/images', { recursive: true });

// Homepage hero: a doorstep handover. Phones and tablets get the close framing; desktop gets the wide one,
// whose plain wall on the left carries the headline. WebP only: every browser the site supports reads it.
async function webp(source, name, widths) {
 for (const width of widths) {
  const target = `public/images/${name}-${width}.webp`;
  report(target, await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 76, effort: 6 }).toFile(target));
 }
}
await webp('assets/generated/hero/doorstep.png', 'doorstep', [480, 768, 1080]);
await webp('assets/generated/hero/doorstep-wide.png', 'doorstep-wide', [1280, 1817]);

// Illustrations cut from the design mockups in assets/design/mockups/.

// The folder and clipboard illustrations sit on mint in the mockups. Turn that mint into transparency ("colour to alpha"),
// so they blend into the site's own mint panels, and trim to the drawing.
async function illustration(source, region, name, width) {
 const { data, info } = await sharp(source).extract(region).removeAlpha().raw().toBuffer({ resolveWithObject: true });
 const bg = [data[0], data[1], data[2]]; // top-left corner of the region is plain mint
 const out = Buffer.alloc(info.width * info.height * 4);
 let box = [info.width, info.height, 0, 0];
 for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
  const i = (y * info.width + x) * 3, o = (y * info.width + x) * 4;
  let a = 0;
  for (let c = 0; c < 3; c++) { const v = data[i + c], b = bg[c]; a = Math.max(a, v > b ? (v - b) / (255 - b || 1) : (b - v) / (b || 1)); }
  a = Math.min(1, a < 0.03 ? 0 : a);
  if (!a) continue;
  for (let c = 0; c < 3; c++) out[o + c] = Math.max(0, Math.min(255, Math.round(bg[c] + (data[i + c] - bg[c]) / a)));
  out[o + 3] = Math.round(a * 255);
  if (a > 0.1) box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)];
 }
 const pad = 4, left = Math.max(0, box[0] - pad), top = Math.max(0, box[1] - pad);
 const crop = { left, top, width: Math.min(info.width - left, box[2] - box[0] + 1 + pad * 2), height: Math.min(info.height - top, box[3] - box[1] + 1 + pad * 2) };
 const target = `public/images/${name}.webp`;
 report(target, await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).extract(crop).resize({ width, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(target));
}
await illustration('assets/design/mockups/2-services.png', { left: 585, top: 170, width: 330, height: 300 }, 'folder', 320);
await illustration('assets/design/mockups/3-service-page.png', { left: 480, top: 438, width: 425, height: 335 }, 'clipboard', 420);

// The logo and the browser icons are built by scripts/prepare-logo.mjs.
