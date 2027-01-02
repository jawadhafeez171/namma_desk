'use client';
import { useDeferredValue, useId, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Search } from 'lucide-react';
import { servicePrice } from '@/lib/services';
import { search, shortName } from '@/lib/catalogue';
import { whatsappHref } from './contact';
import { useLang } from './lang';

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

 // No form: Enter or the search button opens the full results on the services page.
 const open = () => { const q = query.trim(); if (q) router.push(`/services/?q=${encodeURIComponent(q)}`); };

 return <div className="hero-search" role="search">
  <label htmlFor={`${id}-q`} className="sr-only">{kn ? 'ಸೇವೆಯನ್ನು ಹುಡುಕಿ' : 'Search services'}</label>
  <div className="search hero-search-box">
   <input id={`${id}-q`} type="search" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') open(); }} autoComplete="off" enterKeyHint="search"
    placeholder={kn ? 'ನಿಮಗೆ ಯಾವ ದಾಖಲೆ ಬೇಕು?' : 'Which document do you need?'} aria-describedby={`${id}-status`}/>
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
