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
 const shown = filter === 'Popular' ? popularServices : services.filter(s => groupOf(s) === filter || extraOf(s).purposes.includes(filter as Purpose));
 const chip = (id: Filter, label: string, kannada: string, Icon?: LucideIcon) =>
  <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>{Icon && <Icon size={16} aria-hidden="true"/>}<span lang={kn ? 'kn' : undefined}>{kn ? kannada : label}</span></button>;

 return <>
  <div className="chips popular-chips" role="group" aria-label="Filter services">
   {chip('Popular', 'Popular', 'ಜನಪ್ರಿಯ', Star)}
   {groups.map(g => chip(g.id, g.id, g.kn))}
   <span className="chip-divider" aria-hidden="true"/>
   {purposes.map(p => chip(p.id, p.id, p.kn, purposeIcons[p.id]))}
  </div>
  <p className="sr-only" aria-live="polite">{filter === 'Popular' ? '' : `${shown.length} services`}</p>
  <ServiceList key={filter} services={shown} lang={lang}/>
 </>;
}
