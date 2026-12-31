import Link from 'next/link';
import { ChevronDown, ChevronRight, Info, MapPin } from 'lucide-react';
import { T } from './t';

export type Crumb = { href?: string; label: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
 return <nav className="crumbs" aria-label="Breadcrumb"><ol>
  {items.map((item, i) => <li key={item.label}>{i > 0 && <ChevronRight size={14} aria-hidden="true"/>}{item.href ? <Link prefetch={false} href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}
 </ol></nav>;
}

/** The teal "Bengaluru" location line used above page titles. */
export function Place() {
 return <p className="place"><MapPin size={18} aria-hidden="true"/><T en="Bengaluru" kn="ಬೆಂಗಳೂರು"/></p>;
}

/** A page's mint header panel: breadcrumbs, the title with a vermilion full stop, an optional intro and illustration. */
export function PageHeading({ title, crumbs, children, art, place = false }: { title: string; crumbs?: Crumb[]; children?: React.ReactNode; art?: React.ReactNode; place?: boolean }) {
 return <div className={`page-head${art ? ' has-art' : ''}`}>
  <div className="page-head-copy">
   <Breadcrumbs items={[{ href: '/', label: 'Home' }, ...(crumbs ?? []), { label: title }]}/>
   <h1>{title}<span className="dot" aria-hidden="true">.</span></h1>
   {place && <Place/>}
   {children && <p className="lead">{children}</p>}
  </div>
  {art}
 </div>;
}

export function Notice({ children }: { children: React.ReactNode }) {
 return <div className="notice"><Info size={18} aria-hidden="true"/><div>{children}</div></div>;
}

/** Native <details> accordions: their content is in the HTML for search engines and works without JavaScript. */
export function Accordion({ items, className = '' }: { items: { q: React.ReactNode; a: React.ReactNode; open?: boolean; key?: string; id?: string }[]; className?: string }) {
 return <div className={`accordion ${className}`}>{items.map((item, i) =>
  <details key={item.key ?? i} id={item.id} open={item.open}>
   <summary><span>{item.q}</span><ChevronDown size={20} aria-hidden="true"/></summary>
   <div className="accordion-body">{item.a}</div>
  </details>)}
 </div>;
}
