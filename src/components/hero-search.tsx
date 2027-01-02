'use client';
import { useDeferredValue, useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Search } from 'lucide-react';
import { servicePrice } from '@/lib/services';
import { search, shortName } from '@/lib/catalogue';
import { whatsappHref } from './contact';
import { useLang } from './lang';

const hintsEn = ['Birth certificate', 'Death certificate', 'Passport', 'Succession certificate', 'Income certificate', 'ಜನನ ಪ್ರಮಾಣಪತ್ರ'];
const hintsKn = ['ಜನನ ಪ್ರಮಾಣಪತ್ರ', 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ', 'ಪಾಸ್‌ಪೋರ್ಟ್', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'Birth certificate'];

/**
 * Types example searches into the placeholder, one after another, so visitors see what they can look for.
 * Returns null (the plain placeholder) until it starts, while paused, and for visitors who prefer reduced motion.
 * Kannada is split into whole characters so a vowel sign is never shown without its letter.
 */
function useTypedHint(words: string[], running: boolean): string | null {
 const [hint, setHint] = useState<string | null>(null);
 useEffect(() => {
  if (!running || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const split = (w: string) => typeof Intl.Segmenter === 'function' ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(w), s => s.segment) : Array.from(w);
  let word = 0, shown = 0, deleting = false, timer: number;
  const tick = () => {
   const chars = split(words[word]);
   if (!deleting) { shown++; if (shown >= chars.length) deleting = true; }
   else { shown--; if (shown <= 0) { deleting = false; word = (word + 1) % words.length; } }
   setHint(`${chars.slice(0, shown).join('')}|`);
   const wait = !deleting && shown === 0 ? 350 : deleting && shown === chars.length ? 1600 : deleting ? 35 : 80;
   timer = window.setTimeout(tick, wait);
  };
  timer = window.setTimeout(tick, 1200);
  return () => { window.clearTimeout(timer); setHint(null); };
 }, [words, running]);
 return hint;
}

/**
 * The homepage search: matches appear under the box as you type, in English or Kannada, and Enter opens the
 * full results on the services page. It uses the same local catalogue search as the services page.
 */
export function HeroSearch() {
 const kn = useLang() === 'kn';
 const [query, setQuery] = useState('');
 const deferred = useDeferredValue(query).trim();
 const id = useId();
 const matches = deferred ? search(deferred).slice(0, 5) : [];
 const wa = whatsappHref();
 const router = useRouter();
 const [focused, setFocused] = useState(false);
 const hint = useTypedHint(kn ? hintsKn : hintsEn, !focused && !query);

 // No form: Enter or the search button opens the full results on the services page.
 const open = () => { const q = query.trim(); if (q) router.push(`/services/?q=${encodeURIComponent(q)}`); };

 return <div className="hero-search" role="search">
  <label htmlFor={`${id}-q`} className="sr-only">{kn ? 'ಸೇವೆಯನ್ನು ಹುಡುಕಿ' : 'Search services'}</label>
  <div className="search hero-search-box">
   <input id={`${id}-q`} type="search" value={query} onChange={e => setQuery(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onKeyDown={e => { if (e.key === 'Enter') open(); }} autoComplete="off" enterKeyHint="search"
    placeholder={hint ?? (kn ? 'ನಿಮಗೆ ಯಾವ ದಾಖಲೆ ಬೇಕು?' : 'Which document do you need?')} aria-describedby={`${id}-status`}/>
   <button type="button" className="search-go" onClick={open} aria-label={kn ? 'ಹುಡುಕಿ' : 'Search'}><Search size={20} aria-hidden="true"/></button>
  </div>
  <p id={`${id}-status`} className="sr-only" aria-live="polite">{deferred ? (kn ? `${matches.length} ಫಲಿತಾಂಶಗಳು` : `${matches.length} matching services`) : ''}</p>
  {deferred && <div className="hero-results">
   {matches.length
    ? <ul>{matches.map(s => <li key={s.slug}><Link prefetch={false} href={`/services/${s.slug}/`}>
       <span className="hero-result-name">{kn ? s.kannada : shortName(s)}</span>
       <span className="hero-result-fee tabular">{servicePrice(s)}</span>
       <ChevronRight size={18} aria-hidden="true"/>
      </Link></li>)}</ul>
    : <p className="hero-results-empty">{kn ? 'ಹೊಂದುವ ಸೇವೆ ಸಿಗಲಿಲ್ಲ.' : 'No matching service.'} {wa && <a href={wa} target="_blank" rel="noopener noreferrer">{kn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ' : 'Ask us on WhatsApp'}</a>}</p>}
  </div>}
 </div>;
}
