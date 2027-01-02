'use client';
import { useState } from 'react';
import { BriefcaseBusiness, GraduationCap, House, Star, Users, type LucideIcon } from 'lucide-react';
import { services } from '@/lib/services';
import { extraOf, groupOf, groups, popular, purposes, type Group, type Purpose } from '@/lib/catalogue';
import { ServiceList } from './service-row';
import { useLang } from './lang';

type Filter = 'Popular' | Group | Purpose;
const purposeIcons: Record<Purpose, LucideIcon> = { Education: GraduationCap, Employment: BriefcaseBusiness, Housing: House, Family: Users };
const popularServices = popular.map(slug => services.find(s => s.slug === slug)!);

/** The homepage's popular services, with a horizontal filter bar that switches the list to every service of a type or purpose. */
export function PopularServices() {
 const lang = useLang();
 const kn = lang === 'kn';
 const [filter, setFilter] = useState<Filter>('Popular');
 const matching = (f: Filter) => f === 'Popular' ? popularServices : services.filter(s => groupOf(s) === f || extraOf(s).purposes.includes(f as Purpose));
 const shown = matching(filter);
 const labels: Record<string, string> = {};
 // Desktop shows each filter's count beside it (hidden on phones), and names the current filter above the list.
 const chip = (id: Filter, label: string, kannada: string, Icon?: LucideIcon) => {
  labels[id] = kn ? kannada : label;
  return <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{Icon && <Icon size={16} aria-hidden="true"/>}<span lang={kn ? 'kn' : undefined}>{kn ? kannada : label}</span><span className="chip-count tabular" aria-hidden="true">{matching(id).length}</span></button>;
 };

 return <>
  <div className="chips popular-chips" role="group" aria-label="Filter services">
   {chip('Popular', 'Popular', 'ಜನಪ್ರಿಯ', Star)}
   {groups.map(g => chip(g.id, g.id, g.kn))}
   <span className="chip-divider" aria-hidden="true"/>
   {purposes.map(p => chip(p.id, p.id, p.kn, purposeIcons[p.id]))}
  </div>
  <p className="popular-status" aria-live="polite"><span lang={kn ? 'kn' : undefined}>{labels[filter]}</span> · {kn ? `${shown.length} ಸೇವೆಗಳು` : `${shown.length} services`}</p>
  <ServiceList key={filter} services={shown} lang={lang}/>
 </>;
}
