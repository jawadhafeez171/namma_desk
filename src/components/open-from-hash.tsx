'use client';
import { useEffect } from 'react';
/** Opens the <details> a link points at (e.g. /guides/#rental), so the linked topic arrives expanded. */
export function OpenFromHash() {
 useEffect(() => {
  const open = () => { const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); } };
  open(); addEventListener('hashchange', open); return () => removeEventListener('hashchange', open);
 }, []);
 return null;
}
