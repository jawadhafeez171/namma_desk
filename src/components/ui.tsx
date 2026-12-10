import Link from 'next/link';
import { ChevronDown, ChevronRight, Info } from 'lucide-react';

export type Crumb = { href?: string; label: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
 return <nav className="crumbs" aria-label="Breadcrumb"><ol>
  {items.map((item, i) => <li key={item.label}>{i > 0 && <ChevronRight size={14} aria-hidden="true"/>}{item.href ? <Link prefetch={false} href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}
 </ol></nav>;
}

export function PageHeading({ title, crumbs, children }: { title: string; crumbs?: Crumb[]; children?: React.ReactNode }) {
 return <div className="page-head">
  <Breadcrumbs items={[{ href: '/', label: 'Home' }, ...(crumbs ?? []), { label: title }]}/>
  <h1>{title}</h1>
  {children && <p className="lead">{children}</p>}
 </div>;
}

export function Notice({ children }: { children: React.ReactNode }) {
 return <div className="notice"><Info size={18} aria-hidden="true"/><div>{children}</div></div>;
}

/** Native <details> accordions: their content is in the HTML for search engines and works without JavaScript. */
export function Accordion({ items, className = '' }: { items: { q: React.ReactNode; a: React.ReactNode; open?: boolean; key?: string }[]; className?: string }) {
 return <div className={`accordion ${className}`}>{items.map((item, i) =>
  <details key={item.key ?? i} open={item.open}>
   <summary><span>{item.q}</span><ChevronDown size={20} aria-hidden="true"/></summary>
   <div className="accordion-body">{item.a}</div>
  </details>)}
 </div>;
}
