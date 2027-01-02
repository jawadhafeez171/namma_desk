'use client';
import { useDeferredValue, useRef, useState, useSyncExternalStore } from 'react';
import { BriefcaseBusiness, GraduationCap, House, Search, Users, X, type LucideIcon } from 'lucide-react';
import { services } from '@/lib/services';
import { groupOf, groups, extraOf, purposes, search, type Group, type Purpose } from '@/lib/catalogue';
import { whatsappHref, WhatsAppIcon } from './contact';
import { ServiceList } from './service-row';
import { useLang } from './lang';

type Filter = 'All' | Group | Purpose;
const noSubscribe = () => () => {};
const purposeIcons: Record<Purpose, LucideIcon> = { Education: GraduationCap, Employment: BriefcaseBusiness, Housing: House, Family: Users };
const suggestions = ['Rent agreement', 'Income', 'Caste', 'ಜನನ'];

/**
 * Search and filters over the whole catalogue, for the services page. With no search or filter the catalogue shows
 * in two groups, certificates and legal documents; otherwise one list of matches. Results are instant: the catalogue is local.
 */
export function Directory() {
 const lang = useLang();
 const kn = lang === 'kn';
 // A search started on the homepage arrives as ?q=… and opens here with its results, until the visitor types.
 const fromUrl = useSyncExternalStore(noSubscribe, () => new URLSearchParams(location.search).get('q') ?? '', () => '');
 const [typed, setQuery] = useState<string | null>(null);
 const query = typed ?? fromUrl;
 const [filter, setFilter] = useState<Filter>('All');
 const deferred = useDeferredValue(query);
 const inputRef = useRef<HTMLInputElement>(null);
 const resultsRef = useRef<HTMLDivElement>(null);

 const matches = search(deferred).filter(s => filter === 'All' || groupOf(s) === filter || extraOf(s).purposes.includes(filter as Purpose));
 const narrowed = Boolean(deferred.trim()) || filter !== 'All';
 const reset = () => { setQuery(''); setFilter('All'); inputRef.current?.focus(); };
 // The search button closes the phone keyboard and brings the results into view; results already update as you type.
 const go = () => { inputRef.current?.blur(); resultsRef.current?.scrollIntoView({ block: 'start' }); };

 const sections = [
  { id: 'certificates', en: 'Certificates', kannada: 'ಪ್ರಮಾಣಪತ್ರಗಳು', items: services.filter(s => groupOf(s) === 'Certificates') },
  { id: 'legal', en: 'Legal documents', kannada: 'ಕಾನೂನು ದಾಖಲೆಗಳು', items: services.filter(s => groupOf(s) === 'Agreements' || groupOf(s) === 'Affidavits') },
  { id: 'applications', en: 'Applications', kannada: 'ಅರ್ಜಿಗಳು', items: services.filter(s => groupOf(s) === 'Applications') },
 ];
 const heading = !matches.length ? (kn ? 'ಯಾವುದೇ ಸೇವೆ ಸಿಗಲಿಲ್ಲ' : 'No services found') : kn ? `${matches.length} ಸೇವೆಗಳು` : `${matches.length} service${matches.length === 1 ? '' : 's'} found`;
 const chip = (id: Filter, label: string, kannada: string, Icon?: LucideIcon) =>
  <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{Icon && <Icon size={16} aria-hidden="true"/>}<span lang={kn ? 'kn' : undefined}>{kn ? kannada : label}</span></button>;

 return <div className="directory">
  <div className="search" role="search">
   <label className="sr-only" htmlFor="service-search">Search services in English or Kannada</label>
   <input ref={inputRef} id="service-search" type="search" value={query} enterKeyHint="search" autoComplete="off"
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
   {!narrowed ? sections.map(section => <section key={section.id} className="svc-group" aria-labelledby={`group-${section.id}`}>
     <h2 id={`group-${section.id}`} lang={kn ? 'kn' : undefined}>{kn ? section.kannada : section.en}</h2>
     <ServiceList services={section.items} lang={lang}/>
    </section>)
    : <>
     <h2 className="results-title" aria-live="polite" lang={kn ? 'kn' : undefined}>{heading}</h2>
     {matches.length > 0 ? <ServiceList key={`${filter}-${deferred}`} services={matches} lang={lang}/>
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
    </>}
   <p className="fineprint">Prices are KagazFast’s service fee. Unless a price says otherwise, government charges and delivery are separate. You’ll know the full total before any work begins.</p>
  </div>
 </div>;
}
