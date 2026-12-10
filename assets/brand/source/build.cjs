/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script, run on its own. */
// Logo builder (run: npm i --no-save opentype.js@1 && node assets/brand/source/build.cjs, then copy logo-header.svg to public/brand/nammadesk-logo.svg). Fonts: Plus Jakarta Sans, SIL Open Font License.
// Draft logo builder: turns the wordmark into outlines (Plus Jakarta Sans 800/600) and writes SVG lockups.
const opentype=require('opentype.js');const fs=require('fs');const path=require('path');
const OUT=path.join(__dirname,'..');
const bold=opentype.loadSync(path.join(__dirname,'jakarta-800.ttf'));
const semi=opentype.loadSync(path.join(__dirname,'jakarta-600.ttf'));
// Jacaranda palette: indigo ink, jacaranda purple, lavender fold, rain-tree green for .in.
const C={navy:'#142b49',blue:'#2457e6',gold:'#d6aa61',goldText:'#b8893d',muted:'#64748b',paper:'#ffffff'};
// Mark, drawn in a 48 x 56 box: a page with a folded gold corner and three blue lines of text.
const mark=(x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M12 4H26L42 20V46Q42 52 36 52H12Q6 52 6 46V10Q6 4 12 4Z" fill="${C.paper}" stroke="${C.navy}" stroke-width="4.5" stroke-linejoin="round"/>
 <path d="M24 4V15.5Q24 22 30.5 22H42L24 4Z" fill="${C.gold}"/>
 <path d="M26 4L42 20" stroke="${C.navy}" stroke-width="4.5" stroke-linecap="round"/>
 <path d="M13.5 28H34.5M13.5 36H34.5M13.5 44H25" stroke="${C.blue}" stroke-width="4.5" stroke-linecap="round"/>
</g>`;
// Set a run of differently coloured text as outlines; returns {svg, width}
function run(font,parts,x,baseline,size,track=0){let svg='',cx=x;
 for(const [text,fill] of parts){let d='';
  for(const ch of text){const g=font.charToGlyph(ch);d+=g.getPath(cx,baseline,size).toPathData(2);cx+=g.advanceWidth/font.unitsPerEm*size+track;}
  svg+=`<path d="${d}" fill="${fill}"/>`;}
 return {svg,width:cx-x-track};}
const word=[['Namma',C.navy],['Desk',C.blue],['.in',C.goldText]];
const write=(name,w,h,body,title)=>{fs.writeFileSync(path.join(OUT,name),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h}" role="img" aria-labelledby="t"><title id="t">${title}</title>${body}</svg>\n`);console.log(name,w.toFixed(1)+'x'+h,fs.statSync(path.join(OUT,name)).size+' bytes');};
// Header lockup: mark, a clear gap, then the wordmark centred on the mark.
{const size=38,cap=bold.tables.os2.sCapHeight/bold.unitsPerEm*size;const base=28+cap/2;
 const t=run(bold,word,62,base,size,-0.6);write('logo-header.svg',62+t.width+2,56,mark()+t.svg,'NammaDesk.in');}
// Full lockup with tagline, for the footer, link previews and print.
{const size=38;const t=run(bold,word,62,30,size,-0.6);const tag=run(semi,[['Your personal documentation desk',C.muted]],63,50,13.2,0.15);
 write('logo-full.svg',62+Math.max(t.width,tag.width+1)+2,56,mark()+t.svg+tag.svg,'NammaDesk.in, your personal documentation desk');}
// Mark alone, and the browser-tab icon (mark centred on a square).
write('mark.svg',48,56,mark(),'NammaDesk.in');
fs.writeFileSync(path.join(OUT,'icon.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${C.paper}"/>${mark(6.5,3.5,1.0)}</svg>\n`);console.log('icon.svg',fs.statSync(path.join(OUT,'icon.svg')).size+' bytes');
