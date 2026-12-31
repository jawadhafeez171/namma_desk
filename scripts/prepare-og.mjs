// Builds the link-preview image shown when a page is shared on WhatsApp, Telegram, Facebook, X and the like.
// Run with `node scripts/prepare-og.mjs` to render every design into work/og/ for comparison,
// or `node scripts/prepare-og.mjs a` (or b, c) to write that design to src/app/opengraph-image.jpg.
// Lettering is set in Plus Jakarta Sans and turned into outlines, so no font needs to be installed.
// Needs opentype.js: `npm i --no-save opentype.js@1`.
import sharp from 'sharp';
import opentype from 'opentype.js';
import { mkdirSync } from 'node:fs';

const W = 1200, H = 630;
const C = { ink: '#171717', red: '#d92d20', teal: '#087f78', mint: '#eff8f6', white: '#ffffff', text2: '#4a4a4a' };
const fonts = 'assets/brand/previous/kagazfast-svg';
const bold = opentype.loadSync(`${fonts}/jakarta-800.ttf`);
const semi = opentype.loadSync(`${fonts}/jakarta-600.ttf`);

/** Text as outline paths. parts: [[text, colour], ...]. Returns { svg, width }. */
function text(font, parts, x, baseline, size, track = 0) {
 let svg = '', cx = x;
 for (const [str, fill] of parts) {
  let d = '';
  for (const ch of str) { const g = font.charToGlyph(ch); d += g.getPath(cx, baseline, size).toPathData(2); cx += g.advanceWidth / font.unitsPerEm * size + track; }
  svg += `<path d="${d}" fill="${fill}"/>`;
 }
 return { svg, width: cx - x - track };
}
const measure = (font, str, size, track = 0) => text(font, [[str, '#000']], 0, 0, size, track).width;
const svgLayer = body => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);
const pill = (font, label, x, y, size, fill, ink, padX = 22, h = 52) => {
 const w = measure(font, label, size) + padX * 2;
 return { svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>` + text(font, [[label, ink]], x + padX, y + h / 2 + size * 0.36, size).svg, width: w };
};
const logo = async height => {
 const mark = await sharp('assets/brand/kagazfast-mark-480.png').resize({ height }).toBuffer();
 const word = await sharp('assets/brand/kagazfast-wordmark-240.png').resize({ height: Math.round(height * 0.8) }).toBuffer();
 const mw = (await sharp(mark).metadata()).width;
 return { mark, word, mw };
};

const designs = {
 // A: the doorstep photo, with the headline on its plain wall.
 async a() {
  const photo = await sharp('assets/generated/hero/doorstep-wide.png').resize(W, H, { fit: 'cover', position: 'right' }).toBuffer();
  const { mark, word, mw } = await logo(58);
  const fade = `<defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".94"/><stop offset=".42" stop-color="#fff" stop-opacity=".8"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#f)"/>`;
  const h1 = text(bold, [['Paperwork', C.ink]], 64, 268, 92, -3.5).svg + text(bold, [['made ', C.ink], ['simple.', C.red]], 64, 366, 92, -3.5).svg;
  const sub = text(semi, [['Certificates, affidavits and rental', C.ink]], 66, 432, 30).svg + text(semi, [['agreements in Bengaluru', C.ink]], 66, 472, 30).svg;
  const url = pill(semi, 'www.kagazfast.com', 64, 520, 26, C.teal, C.white, 24, 56).svg;
  return sharp(photo).composite([{ input: svgLayer(fade + h1 + sub + url) }, { input: mark, left: 64, top: 64 }, { input: word, left: 64 + mw + 12, top: 64 + 7 }]);
 },
 // B: brand card on mint, with the services as wrapped pills and the folder illustration.
 async b() {
  const { mark, word, mw } = await logo(52);
  const folder = await sharp('public/images/folder.webp').resize({ width: 300 }).toBuffer();
  const h1 = text(bold, [['Paperwork ', C.ink], ['made simple.', C.red]], 64, 212, 64, -2.5).svg;
  const services = ['Rental & lease agreements', 'Notarised affidavits', 'Birth certificates', 'Death certificates', 'Income certificates', 'Caste & OBC certificates', 'Marriage certificates', 'EWS certificates', 'Domicile certificates', 'Residence certificates', 'Minority certificates', 'Non-creamy layer', 'Family tree', 'Surviving family members', '+ more'];
  let x = 64, y = 244, pills = '';
  for (const label of services) {
   const more = label.startsWith('+');
   const w = measure(semi, label, 20) + 30;
   if (x + w > 840) { x = 64; y += 50; }
   const p = pill(semi, label, x, y, 20, more ? C.teal : C.white, more ? C.white : C.teal, 15, 40); pills += p.svg; x += p.width + 9;
  }
  const foot = text(semi, [['From ₹600', C.ink], ['  ·  Doorstep delivery in Bengaluru  ·  ', C.text2], ['kagazfast.com', C.teal]], 64, 566, 26).svg;
  const card = `<rect width="${W}" height="${H}" fill="${C.mint}"/><circle cx="1015" cy="300" r="205" fill="#ffffff" opacity=".7"/>`;
  return sharp({ create: { width: W, height: H, channels: 3, background: C.mint } }).composite([{ input: svgLayer(card + h1 + pills + foot) }, { input: folder, left: 865, top: 165 }, { input: mark, left: 64, top: 64 }, { input: word, left: 64 + mw + 12, top: 64 + 6 }]);
 },
 // C: bold charcoal, with a large paper plane flying out of the frame.
 async c() {
  const plane = await sharp("assets/brand/kagazfast-mark-480.png").resize({ height: 340 }).toBuffer();
  const { mark, word, mw } = await logo(46);
  const badge = `<rect x="56" y="52" width="${mw + 12 + Math.round(46 * 0.8 * 1199 / 240) + 36}" height="74" rx="37" fill="#fff"/>`;
  const h1 = text(bold, [['Paperwork', C.white]], 64, 286, 100, -4).svg + text(bold, [['made ', C.white], ['simple.', C.red]], 64, 392, 100, -4).svg;
  const sub = text(semi, [['Certificates · Affidavits · Rental agreements', '#d4d4d4']], 66, 458, 28).svg;
  const foot = text(semi, [['Bengaluru  ·  ', '#a3a3a3'], ['www.kagazfast.com', '#5fd0c4']], 66, 556, 26).svg;
  const glow = `<circle cx="965" cy="318" r="250" fill="${C.mint}"/>`;
  return sharp({ create: { width: W, height: H, channels: 3, background: C.ink } }).composite([{ input: svgLayer(glow + badge + h1 + sub + foot) }, { input: plane, left: 752, top: 150 }, { input: mark, left: 74, top: 66 }, { input: word, left: 74 + mw + 10, top: 66 + 5 }]);
 },
};

const pick = process.argv[2];
if (pick) {
 if (!designs[pick]) throw new Error(`Unknown design "${pick}". Choose one of: ${Object.keys(designs).join(', ')}`);
 const info = await (await designs[pick]()).jpeg({ quality: 84, mozjpeg: true }).toFile('src/app/opengraph-image.jpg');
 console.log(`src/app/opengraph-image.jpg (design ${pick}): ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
} else {
 mkdirSync('work/og', { recursive: true });
 for (const [name, build] of Object.entries(designs)) {
  const info = await (await build()).jpeg({ quality: 84, mozjpeg: true }).toFile(`work/og/option-${name}.jpg`);
  console.log(`work/og/option-${name}.jpg: ${Math.round(info.size / 1024)} KB`);
 }
}
