/**
 * The homepage hero illustration: the KagazFast paper plane on a dashed flight trail. On phones it sits where the
 * services page shows its folder; on wider screens it shares the top row with the location line.
 */
const trail = 'M4 94 C 20 92, 30 80, 28 68 C 26 56, 10 58, 14 70 C 18 82, 44 78, 58 62';

export function HeroPlane() {
 return <div className="hero-plane" aria-hidden="true">
  <svg className="hero-plane-trail" viewBox="0 0 120 100" fill="none">
   <defs><mask id="trail-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="100"><path className="hero-plane-reveal" d={trail} stroke="#fff" strokeWidth="8" strokeLinecap="round" pathLength={1}/></mask></defs>
   <path d={trail} mask="url(#trail-draw)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 7"/>
  </svg>
  <img className="hero-plane-img" src="/images/plane.webp" width={302} height={240} alt="" decoding="async"/>
 </div>;
}
