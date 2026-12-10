'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { Languages } from 'lucide-react';

// English is what every page is built and indexed in. Choosing Kannada swaps the interface labels, headings and
// service names: client components read the choice through useLang(), and server-rendered text marked up with <T>
// (a data-kn attribute) is swapped in place after hydration, so React never sees a mismatch.
export type Lang = 'en' | 'kn';
const key = 'nammadesk-lang';
const listeners = new Set<() => void>();
const read = (): Lang => { try { return localStorage.getItem(key) === 'kn' ? 'kn' : 'en'; } catch { return 'en'; } };
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

export function setLang(lang: Lang) {
 try { localStorage.setItem(key, lang); } catch { /* private mode: the choice lasts for this page only */ }
 listeners.forEach(listener => listener());
}
export const useLang = () => useSyncExternalStore(subscribe, read, () => 'en' as Lang);

function apply(lang: Lang) {
 document.documentElement.dataset.lang = lang;
 document.querySelectorAll<HTMLElement>('[data-kn]').forEach(el => {
  if (el.dataset.en === undefined) el.dataset.en = el.textContent ?? '';
  const kannada = lang === 'kn';
  el.textContent = kannada ? el.dataset.kn! : el.dataset.en;
  if (kannada) el.lang = 'kn'; else el.removeAttribute('lang');
 });
}

export function LangToggle() {
 const lang = useLang();
 const pathname = usePathname();
 useEffect(() => { apply(lang); }, [lang, pathname]);
 const next: Lang = lang === 'en' ? 'kn' : 'en';
 // The button names the language it switches to, in that language, the way bilingual Indian sites do.
 return <button type="button" className="lang-toggle" onClick={() => setLang(next)} title={next === 'kn' ? 'Switch to Kannada' : 'Switch to English'}>
  <Languages size={16} aria-hidden="true"/>
  <span lang={next}>{next === 'kn' ? 'ಕನ್ನಡ' : 'English'}</span>
 </button>;
}
