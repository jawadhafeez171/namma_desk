'use client';
import { useDeferredValue, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, GraduationCap, House, Search, Users, X, type LucideIcon } from 'lucide-react';
import { services } from '@/lib/services';
import { groupOf, groups, extraOf, popular, purposes, search, type Group, type Purpose } from '@/lib/catalogue';
import { whatsappHref, WhatsAppIcon } from './contact';
import { ServiceCard } from './service-card';
import { useLang } from './lang';

type Filter = 'All' | Group | Purpose;
const purposeIcons: Record<Purpose, LucideIcon> = { Education: GraduationCap, Employment: BriefcaseBusiness, Housing: House, Family: Users };
const suggestions = ['Rent agreement', 'Income', 'Caste', 'ಜನನ'];

/**
 * Search and filters over the whole catalogue. On the homepage the first six popular services show until the visitor
 * searches or filters; the services page shows everything. Results are instant: the catalogue is local.
 */
export function Directory({ home = false }: { home?: boolean }) {
 const lang = useLang();
 const kn = lang === 'kn';
 const [query, setQuery] = useState('');
 const [filter, setFilter] = useState<Filter>('All');
 const deferred = useDeferredValue(query);
 const inputRef = useRef<HTMLInputElement>(null);
 const resultsRef = useRef<HTMLDivElement>(null);

 const matches = search(deferred).filter(s => filter === 'All' || groupOf(s) === filter || extraOf(s).purposes.includes(filter as Purpose));
 const narrowed = Boolean(deferred.trim()) || filter !== 'All';
 const shown = home && !narrowed ? popular.map(slug => services.find(s => s.slug === slug)!) : matches;
 const reset = () => { setQuery(''); setFilter('All'); inputRef.current?.focus(); };
 // The search button closes the phone keyboard and brings the results into view; results already update as you type.
 const go = () => { inputRef.current?.blur(); resultsRef.current?.scrollIntoView({ block: 'start' }); };

 const heading = !narrowed ? (home ? (kn ? 'ಜನಪ್ರಿಯ ಸೇವೆಗಳು' : 'Popular services') : (kn ? 'ಎಲ್ಲಾ ಸೇವೆಗಳು' : 'All services'))
  : !matches.length ? (kn ? 'ಯಾವುದೇ ಸೇವೆ ಸಿಗಲಿಲ್ಲ' : 'No services found') : kn ? `${matches.length} ಸೇವೆಗಳು` : `${matches.length} service${matches.length === 1 ? '' : 's'} found`;
 const chip = (id: Filter, label: string, kannada: string, Icon?: LucideIcon) =>
  <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{Icon && <Icon size={16} aria-hidden="true"/>}<span lang={kn ? 'kn' : undefined}>{kn ? kannada : label}</span></button>;

 return <div className="directory">
  <div className="search" role="search">
   <label className="sr-only" htmlFor={home ? 'home-search' : 'service-search'}>Search services in English or Kannada</label>
   <input ref={inputRef} id={home ? 'home-search' : 'service-search'} type="search" value={query} enterKeyHint="search" autoComplete="off"
    onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') go(); }}
    placeholder={kn ? 'ನಿಮಗೆ ಯಾವ ದಾಖಲೆ ಬೇಕು?' : 'Which document do you need?'}/>
   {query && <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setQuery(''); inputRef.current?.focus(); }}><X size={18} aria-hidden="true"/></button>}
   <button type="button" className="search-go" onClick={go}><Search size={18} aria-hidden="true"/><span className="sr-only">Search</span></button>
  </div>

  <div className="chips" role="group" aria-label="Filter services">
   {chip('All', 'All services', 'ಎಲ್ಲಾ ಸೇವೆಗಳು')}
   {groups.map(g => chip(g.id, g.id, g.kn))}
   <span className="chip-divider" aria-hidden="true"/>
   {purposes.map(p => chip(p.id, p.id, p.kn, purposeIcons[p.id]))}
  </div>

  <div className="results" ref={resultsRef}>
   <div className="results-head">
    <h2 aria-live="polite" lang={kn ? 'kn' : undefined}>{heading}</h2>
    {home && !narrowed && <Link prefetch={false} href="/services/" className="link-arrow">{kn ? <span lang="kn">ಎಲ್ಲಾ ನೋಡಿ</span> : 'See all'}<ArrowRight size={16} aria-hidden="true"/></Link>}
   </div>
   {shown.length > 0 ? <div className={home && !narrowed ? "cards cards-popular" : "cards"} key={`${filter}-${narrowed}`}>{shown.map(s => <ServiceCard key={s.slug} service={s} lang={lang}/>)}</div>
    : <div className="empty">
     <Search size={22} aria-hidden="true"/>
     <h3>No match for “{deferred.trim() || filter}”</h3>
     <p>Try a simpler word, or tap one of these. Not listed? Message us: we’ll tell you whether we can help.</p>
     <div className="empty-suggestions">{suggestions.map(s => <button key={s} type="button" className="chip" onClick={() => { setFilter('All'); setQuery(s); }}>{s}</button>)}</div>
     <div className="empty-actions">
      <button type="button" className="btn btn-outline" onClick={reset}>Show all services</button>
      {whatsappHref() && <a className="btn btn-wa" href={whatsappHref()!} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18}/>Ask on WhatsApp</a>}
     </div>
    </div>}
   {home && !narrowed && <Link prefetch={false} href="/services/" className="btn btn-outline btn-block explore">{kn ? <span lang="kn">ಎಲ್ಲಾ {services.length} ಸೇವೆಗಳನ್ನು ನೋಡಿ</span> : `Explore all ${services.length} services`}<ArrowRight size={18} aria-hidden="true"/></Link>}
   <p className="fineprint">Prices are NammaDesk’s service fee. Government charges and delivery are separate, and you’ll know the full total before any work begins.</p>
  </div>
 </div>;
}
