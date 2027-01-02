import Image from 'next/image';

/**
 * The homepage hero illustration: the KagazFast paper plane on a dashed flight trail that draws itself in.
 * Phones get a small one beside the headline; tablets a big one in the hero's right column; desktops a small one
 * perched on the corner of the price board.
 * Each copy needs its own mask id.
 */
const smallTrail = 'M4 94 C 20 92, 30 80, 28 68 C 26 56, 10 58, 14 70 C 18 82, 44 78, 58 62';
const bigTrail = 'M8 284 C 64 280, 112 256, 126 214 C 140 172, 100 150, 82 178 C 64 206, 110 236, 160 212 C 198 194, 212 146, 232 118';

function Trail({ id, d, box, width }: { id: string; d: string; box: string; width: number }) {
 const [, , w, h] = box.split(' ');
 return <svg className="hero-plane-trail" viewBox={box} fill="none">
  <defs><mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}><path className="hero-plane-reveal" d={d} stroke="#fff" strokeWidth={width * 4} strokeLinecap="round" pathLength={1}/></mask></defs>
  <path d={d} mask={`url(#${id})`} stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeDasharray={`1 ${width * 3.2}`}/>
 </svg>;
}

const plane = <Image className="hero-plane-img" src="/images/plane.webp" width={302} height={240} alt="" loading="eager"/>;

export function HeroPlane({ id = 'trail-draw', className = '' }: { id?: string; className?: string }) {
 return <div className={`hero-plane ${className}`.trim()} aria-hidden="true"><Trail id={id} d={smallTrail} box="0 0 120 100" width={2.2}/>{plane}</div>;
}

export function HeroPlaneBig() {
 return <div className="hero-plane-big" aria-hidden="true"><span className="hero-plane-glow"/><Trail id="trail-draw-big" d={bigTrail} box="0 0 360 300" width={3.2}/>{plane}</div>;
}
