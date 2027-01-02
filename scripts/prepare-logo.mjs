// Cuts the logo into its parts and builds the site's logo and icon files.
// Run with `node scripts/prepare-logo.mjs` after replacing assets/brand/source/kagazfast-logo-source.png.
//
// The source is the full lockup on white: a paper-plane mark, the "KagazFast" lettering and a tagline.
// The header shows the mark and the lettering side by side, so each is cut out on its own,
// its white background turned transparent, and saved as WebP. The mark also becomes the favicon.
import sharp from 'sharp';
import { rmSync, writeFileSync } from 'node:fs';

const source = 'assets/brand/source/kagazfast-logo-source.png';
const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const at = (x, y) => (y * W + x) * 3;
const isInk = (x, y) => { const i = at(x, y); return Math.min(data[i], data[i + 1], data[i + 2]) < 200; };

// Label connected shapes of ink (letters, the plane's pieces), 8-way.
const label = new Int32Array(W * H).fill(-1);
const shapes = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
 if (label[y * W + x] !== -1 || !isInk(x, y)) continue;
 const id = shapes.length, box = { x0: x, y0: y, x1: x, y1: y };
 const stack = [[x, y]]; label[y * W + x] = id;
 while (stack.length) {
  const [cx, cy] = stack.pop();
  box.x0 = Math.min(box.x0, cx); box.x1 = Math.max(box.x1, cx); box.y0 = Math.min(box.y0, cy); box.y1 = Math.max(box.y1, cy);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
   const nx = cx + dx, ny = cy + dy;
   if (nx < 0 || ny < 0 || nx >= W || ny >= H || label[ny * W + nx] !== -1 || !isInk(nx, ny)) continue;
   label[ny * W + nx] = id; stack.push([nx, ny]);
  }
 }
 shapes.push(box);
}

// The plane sits left of the widest empty column gap; the lettering is everything right of it that starts above the tagline.
const columns = Array.from({ length: W }, (_, x) => { for (let y = 0; y < H; y++) if (isInk(x, y)) return true; return false; });
const first = columns.indexOf(true), last = columns.lastIndexOf(true);
let gapStart = -1, best = 0;
for (let x = first, run = 0; x <= last; x++) { run = columns[x] ? 0 : run + 1; if (run > best) { best = run; gapStart = x - run + 1; } }
const split = gapStart + best / 2;
const text = shapes.filter(s => s.x0 > split);
const capTop = Math.min(...text.map(s => s.y0));
const capHeight = Math.max(...text.filter(s => s.y0 < capTop + 20).map(s => s.y1)) - capTop; // tallest letter starting at the top line
const isPlane = s => s.x1 < split;
const isWord = s => s.x0 > split && s.y0 < capTop + capHeight * 0.6; // tagline letters start below the lettering's x-height

// Pixels near an edge are partly ink, so turn white into transparency ("colour to alpha"), within the chosen shapes only.
// Antialiased fringe pixels are not ink, so take every pixel within 2px of a chosen shape.
function cut(keep, pad = 6) {
 const ids = new Set(shapes.flatMap((s, i) => keep(s) ? [i] : []));
 const boxes = [...ids].map(i => shapes[i]);
 const x0 = Math.max(0, Math.min(...boxes.map(b => b.x0)) - pad), y0 = Math.max(0, Math.min(...boxes.map(b => b.y0)) - pad);
 const x1 = Math.min(W - 1, Math.max(...boxes.map(b => b.x1)) + pad), y1 = Math.min(H - 1, Math.max(...boxes.map(b => b.y1)) + pad);
 const w = x1 - x0 + 1, h = y1 - y0 + 1, out = Buffer.alloc(w * h * 4);
 const near = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && ids.has(label[ny * W + nx])) return true; } return false; };
 for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const sx = x0 + x, sy = y0 + y, o = (y * w + x) * 4;
  if (!near(sx, sy)) continue;
  const i = at(sx, sy), r = data[i], g = data[i + 1], b = data[i + 2];
  const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
  if (a < 0.04) continue;
  out[o] = Math.round(255 - (255 - r) / a); out[o + 1] = Math.round(255 - (255 - g) / a); out[o + 2] = Math.round(255 - (255 - b) / a); out[o + 3] = Math.round(a * 255);
 }
 return sharp(out, { raw: { width: w, height: h, channels: 4 } });
}

const report = (target, i) => console.log(`${target}: ${i.width}x${i.height}, ${(i.size / 1024).toFixed(1)} KB`);
const mark = await cut(isPlane).png().toBuffer();
const word = await cut(isWord).png().toBuffer();

// Header and footer images, sized for 3x screens at the largest size the CSS shows them.
report('public/brand/kagazfast-mark.webp', await sharp(mark).resize({ height: 120 }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile('public/brand/kagazfast-mark.webp'));
// A larger plane for the homepage hero illustration, sharp on high-density phone screens.
report('public/images/plane.webp', await sharp(mark).resize({ height: 240 }).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile('public/images/plane.webp'));
report('public/brand/kagazfast-wordmark.webp', await sharp(word).resize({ height: 96 }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile('public/brand/kagazfast-wordmark.webp'));

// Large transparent copies for the link-preview images built by scripts/prepare-og.mjs.
report('assets/brand/kagazfast-mark-480.png', await sharp(mark).resize({ height: 480 }).png().toFile('assets/brand/kagazfast-mark-480.png'));
report('assets/brand/kagazfast-wordmark-240.png', await sharp(word).resize({ height: 240 }).png().toFile('assets/brand/kagazfast-wordmark-240.png'));

// Favicons: the mark centred on a white square, rounded for browser tabs and square for iOS, which rounds it itself.
async function tile(size, radius) {
 const inner = Math.round(size * 0.76);
 const plane = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
 const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#ffffff"/></svg>`);
 return sharp(bg).composite([{ input: plane, gravity: 'center' }]).png();
}
report('src/app/icon.png', await (await tile(96, 20)).toFile('src/app/icon.png'));
report('src/app/apple-icon.png', await (await tile(180, 0)).toFile('src/app/apple-icon.png'));
// favicon.ico for browsers, bookmarks and Windows: 16, 32 and 48px for tabs and shortcuts, 256px for high-DPI desktops.
// Small sizes fill more of the tile so the plane stays legible at 16px.
async function icoTile(size) {
 const inner = Math.round(size * (size <= 32 ? 0.9 : 0.8));
 const plane = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
 const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * 0.18)}" fill="#ffffff"/></svg>`);
 return sharp(bg).composite([{ input: plane, gravity: 'center' }]).png({ compressionLevel: 9 }).toBuffer();
}
const icoSizes = [16, 32, 48, 256];
const pngs = await Promise.all(icoSizes.map(icoTile));
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let offset = head.length;
pngs.forEach((png, i) => {
 const e = 6 + 16 * i, size = icoSizes[i] % 256; // 0 means 256 in an ICO directory entry
 head.writeUInt8(size, e); head.writeUInt8(size, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
 head.writeUInt32LE(png.length, e + 8); head.writeUInt32LE(offset, e + 12); offset += png.length;
});
writeFileSync('src/app/favicon.ico', Buffer.concat([head, ...pngs]));
console.log('src/app/favicon.ico', offset, 'bytes,', icoSizes.join('/') + 'px');
// The old vector icon would win over the PNGs in browsers that prefer SVG.
rmSync('src/app/icon.svg', { force: true });
