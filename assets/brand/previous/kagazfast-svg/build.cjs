/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run on its own. */
// Logo builder (run: npm i --no-save opentype.js@1 && node assets/brand/source/build.cjs, then copy logo-header.svg to public/brand/nammadesk-logo.svg). Fonts: Plus Jakarta Sans, SIL Open Font License.
// Draft logo builder: turns the wordmark into outlines (Plus Jakarta Sans 800/600) and writes SVG lockups.
const opentype=require('opentype.js');const fs=require('fs');const path=require('path');
const OUT=path.join(__dirname,'..');
const bold=opentype.loadSync(path.join(__dirname,'jakarta-800.ttf'));
const semi=opentype.loadSync(path.join(__dirname,'jakarta-600.ttf'));
// Navy ink, blue accent, gold fold and gold .com.
const C={navy:'#142b49',blue:'#2457e6',gold:'#d6aa61',goldText:'#b8893d',muted:'#64748b',paper:'#ffffff'};
// Mark, drawn in a 56 x 56 box: speed lines trailing a page with a folded gold corner and a blue double chevron.
// Options recolour it for the browser-tab icon, where it sits on a navy tile.
const MW=56;
const mark=(x=0,y=0,s=1,{page=C.paper,ink=C.navy,lines=C.blue}={})=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M2 21H12M5 30H12M8 39H12" stroke="${lines}" stroke-width="4.5" stroke-linecap="round"/>
 <path d="M24 4H36L52 20V46Q52 52 46 52H24Q18 52 18 46V10Q18 4 24 4Z" fill="${page}" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round"/>
 <path d="M34 4V15.5Q34 22 40.5 22H52L34 4Z" fill="${C.gold}"/>
 <path d="M36 4L52 20" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
 <path d="M25 29L31.5 36.5L25 44M34 29L40.5 36.5L34 44" fill="none" stroke="${C.blue}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</g>`;
// Set a run of differently coloured text as outlines; returns {svg, width}
function run(font,parts,x,baseline,size,track=0){let svg='',cx=x;
 for(const [text,fill] of parts){let d='';
  for(const ch of text){const g=font.charToGlyph(ch);d+=g.getPath(cx,baseline,size).toPathData(2);cx+=g.advanceWidth/font.unitsPerEm*size+track;}
  svg+=`<path d="${d}" fill="${fill}"/>`;}
 return {svg,width:cx-x-track};}
const word=[['Kagaz',C.navy],['Fast',C.blue],['.com',C.goldText]];
const write=(name,w,h,body,title)=>{fs.writeFileSync(path.join(OUT,name),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h}" role="img" aria-labelledby="t"><title id="t">${title}</title>${body}</svg>\n`);console.log(name,w.toFixed(1)+'x'+h,fs.statSync(path.join(OUT,name)).size+' bytes');};
// Header lockup: mark, a clear gap, then the wordmark centred on the mark.
{const size=38,cap=bold.tables.os2.sCapHeight/bold.unitsPerEm*size;const base=28+cap/2;
 const t=run(bold,word,MW+14,base,size,-0.6);write('logo-header.svg',MW+14+t.width+2,56,mark()+t.svg,'KagazFast.com');}
// Wordmark alone, cropped to its letters, for the header next to the separate mark.
{const size=38,cap=bold.tables.os2.sCapHeight/bold.unitsPerEm*size;const base=28+cap/2;let x=MW+14,b={x1:Infinity,y1:Infinity,x2:-Infinity,y2:-Infinity};
 for(const [text] of word)for(const ch of text){const g=bold.charToGlyph(ch);const bb=g.getPath(x,base,size).getBoundingBox();if(bb.x2>bb.x1){b.x1=Math.min(b.x1,bb.x1);b.y1=Math.min(b.y1,bb.y1);b.x2=Math.max(b.x2,bb.x2);b.y2=Math.max(b.y2,bb.y2);}x+=g.advanceWidth/bold.unitsPerEm*size-0.6;}
 const t=run(bold,word,MW+14,base,size,-0.6);// Pad the top as far as the descenders reach below the baseline, so the capitals sit centred when the image is centred.
 const d=Math.max(0,b.y2-base),top=Math.floor(Math.min(b.y1,base-cap-d)),bottom=Math.ceil(Math.max(b.y2,base+d));const vb=[Math.floor(b.x1),top,Math.ceil(b.x2-Math.floor(b.x1)),bottom-top];
 fs.writeFileSync(path.join(OUT,'wordmark.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${t.svg}</svg>\n`);console.log('wordmark.svg',vb.join(' '));}
// Full lockup with tagline, for the footer, link previews and print.
{const size=38;const t=run(bold,word,MW+14,30,size,-0.6);const tag=run(semi,[['Your personal documentation desk',C.muted]],MW+15,50,13.2,0.15);
 write('logo-full.svg',MW+14+Math.max(t.width,tag.width+1)+2,56,mark()+t.svg+tag.svg,'KagazFast.com, your personal documentation desk');}
// Mark alone, and the browser-tab icon (mark centred on a square).
write('mark.svg',MW,56,mark(),'KagazFast.com');
// The mark cropped to its ink, for the header, where it sits beside the separate wordmark.
fs.writeFileSync(path.join(OUT,'mark-tight.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 1.5 55 53">${mark()}</svg>\n`);
fs.writeFileSync(path.join(OUT,'icon.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${C.navy}"/>${mark(5,5.5,0.95,{ink:C.paper,lines:C.gold})}</svg>\n`);console.log('icon.svg',fs.statSync(path.join(OUT,'icon.svg')).size+' bytes');
