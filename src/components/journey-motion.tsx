'use client';
import { useEffect } from 'react';

/**
 * Plays the "How it works" flight once, when the section scrolls into view: the plane sets off from the first step,
 * the trail draws behind it, each step lights up as it passes, and it lands on the last one. The steps stay fully
 * visible without JavaScript and for anyone who prefers reduced motion; this only adds the play-through.
 */
export function JourneyMotion() {
 useEffect(() => {
  const journey = document.querySelector<HTMLElement>('.journey');
  if (!journey || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  journey.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
   if (entries.some(entry => entry.isIntersecting)) { journey.classList.add('play'); observer.disconnect(); }
  }, { threshold: 0.45 });
  observer.observe(journey);
  return () => observer.disconnect();
 }, []);
 return null;
}
