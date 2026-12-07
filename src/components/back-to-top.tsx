'use client';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

// Appears once the visitor has scrolled about a screen and a half. The page's own smooth scrolling (switched off
// for reduced motion in globals.css) carries them back up; keyboard focus moves to the logo so it lands at the top too.
export function BackToTop() {
 const [shown, setShown] = useState(false);
 useEffect(() => {
  let frame = 0;
  const check = () => { frame = 0; setShown(window.scrollY > window.innerHeight * 1.5); };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
  check();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
 }, []);
 const toTop = () => {
  window.scrollTo({ top: 0 });
  document.querySelector<HTMLElement>('.header .brand')?.focus({ preventScroll: true });
 };
 return <button type="button" className={shown ? 'back-to-top shown' : 'back-to-top'} aria-label="Back to top" aria-hidden={!shown} tabIndex={shown ? 0 : -1} onClick={toTop}><ArrowUp size={18} aria-hidden="true"/></button>;
}
