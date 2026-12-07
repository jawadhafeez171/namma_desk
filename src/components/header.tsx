'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Brand } from './ui';
import { phone, phoneDisplay } from '@/lib/services';

const closeDetails = (root: HTMLElement | null) => root?.querySelectorAll('details[open]').forEach(detail => detail.removeAttribute('open'));

export function Header() {
 const [open, setOpen] = useState(false);
 const pathname = usePathname();
 const headerRef = useRef<HTMLElement>(null);
 const toggleRef = useRef<HTMLButtonElement>(null);
 const navRef = useRef<HTMLElement>(null);
 const close = () => setOpen(false);

 // While the phone menu is open: focus its first item, stop the page behind from scrolling,
 // and close it on Escape, on a tap outside it, or when the screen grows to the desktop layout.
 useEffect(() => {
  if (!open) return;
  const desktop = window.matchMedia('(min-width: 1000px)');
  navRef.current?.querySelector<HTMLElement>('summary, a')?.focus();
  const scrollLock = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
  const onPointer = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) setOpen(false); };
  const onResize = () => { if (desktop.matches) setOpen(false); };
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onPointer);
  desktop.addEventListener('change', onResize);
  return () => {
   document.documentElement.style.overflow = scrollLock;
   document.removeEventListener('keydown', onKey);
   document.removeEventListener('pointerdown', onPointer);
   desktop.removeEventListener('change', onResize);
  };
 }, [open]);

 return <header className="header" ref={headerRef}><div className="container nav-row"><Brand tagline/>
  {phone && <a className="header-phone" href={`tel:${phone}`}><Phone size={17} aria-hidden/><span className="sr-only">Call </span>{phoneDisplay}</a>}
  <button ref={toggleRef} className="menu-toggle" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  <nav ref={navRef} id="main-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'}
   onClick={event => { if ((event.target as HTMLElement).closest('a')) closeDetails(event.currentTarget); }}
   onKeyDown={event => { const details = event.currentTarget.querySelector('details[open]'); if (event.key === 'Escape' && details && !open) { closeDetails(event.currentTarget); details.querySelector('summary')?.focus(); } }}>
   <details className="services-menu"><summary>Services <ChevronDown size={14}/></summary><div className="mega-menu">
    <div><span className="menu-group">Certificates</span><Link prefetch={false} href="/services/income-certificate/" onClick={close}>Income certificate help</Link><Link prefetch={false} href="/services/obc-certificate/" onClick={close}>OBC certificate help</Link><Link prefetch={false} href="/services/birth-certificate/" onClick={close}>Birth certificate help</Link><Link prefetch={false} href="/services/caste-certificate/" onClick={close}>Caste certificate help</Link><Link prefetch={false} href="/services/" onClick={close}>Browse all certificates</Link></div>
    <div><span className="menu-group">Documentation</span><Link prefetch={false} href="/services/notarised-affidavit/" onClick={close}>Notarised affidavit</Link><Link prefetch={false} href="/services/rental-agreement/" onClick={close}>Rental agreement</Link></div>
    <Link prefetch={false} className="all-link" href="/services/" onClick={close}>Explore all services</Link>
   </div></details>
   {[['/pricing/', 'Pricing'], ['/areas/', 'Areas we serve'], ['/guides/', 'Guides'], ['/about/', 'About']].map(([href, label]) => <Link prefetch={false} key={href} href={href} aria-current={pathname.replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined} onClick={close}>{label}</Link>)}
   {phone && <a className="header-phone" href={`tel:${phone}`}><Phone size={17} aria-hidden/><span className="sr-only">Call </span>{phoneDisplay}</a>}
   <Link prefetch={false} className="button nav-contact" href="/contact/" onClick={close}>Contact us</Link>
  </nav></div></header>;
}
