'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { callHref, ContactButtons, whatsappHref, WhatsAppIcon } from './contact';
import { LangToggle } from './lang';
import { T } from './t';

export const navLinks = [
 { href: '/services/', en: 'Services', kn: 'ಸೇವೆಗಳು' },
 { href: '/pricing/', en: 'Pricing', kn: 'ದರಗಳು' },
 { href: '/areas/', en: 'Areas', kn: 'ಪ್ರದೇಶಗಳು' },
 { href: '/guides/', en: 'Guides', kn: 'ಮಾರ್ಗದರ್ಶಿಗಳು' },
 { href: '/about/', en: 'About', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
 { href: '/contact/', en: 'Contact', kn: 'ಸಂಪರ್ಕ' },
];

export function Header() {
 const [open, setOpen] = useState(false);
 const pathname = usePathname();
 const toggleRef = useRef<HTMLButtonElement>(null);
 const sheetRef = useRef<HTMLDivElement>(null);
 const close = () => setOpen(false);
 const wa = whatsappHref();

 // While the menu is open: focus its first link, keep the page behind still, and close on Escape or on reaching desktop width.
 useEffect(() => {
  if (!open) return;
  const desktop = window.matchMedia('(min-width: 1024px)');
  sheetRef.current?.querySelector<HTMLElement>('a')?.focus();
  const before = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
  const onResize = () => { if (desktop.matches) setOpen(false); };
  document.addEventListener('keydown', onKey);
  desktop.addEventListener('change', onResize);
  return () => { document.documentElement.style.overflow = before; document.removeEventListener('keydown', onKey); desktop.removeEventListener('change', onResize); };
 }, [open]);

 const current = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href)) ? 'page' : undefined;

 return <header className="header">
  <div className="container header-row">
   <div className="brand-block">
    <Link prefetch={false} href="/" className="brand" aria-label="NammaDesk home" onClick={close}>
     <Image className="brand-icon" src="/brand/nammadesk-icon.svg" alt="" width={41} height={53} loading="eager"/>
     <Image className="brand-wordmark" src="/brand/nammadesk-wordmark.svg" alt="" width={275} height={30} loading="eager"/>
    </Link>
    <span className="brand-place"><MapPin size={12} strokeWidth={2.4} aria-hidden="true"/><T en="Serving Bengaluru" kn="ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸೇವೆ"/></span>
   </div>
   <nav className="desktop-nav" aria-label="Main">
    {navLinks.slice(0, 5).map(link => <Link prefetch={false} key={link.href} href={link.href} aria-current={current(link.href)}><T en={link.en} kn={link.kn}/></Link>)}
   </nav>
   <div className="header-actions">
    <LangToggle/>
    {callHref && <a className="btn btn-outline btn-sm desktop-only" href={callHref}><Phone size={16} aria-hidden="true"/><T en="Call us" kn="ಕರೆ ಮಾಡಿ"/></a>}
    {wa && <a className="btn btn-wa btn-sm desktop-only" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18}/>WhatsApp</a>}
    <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-sheet" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
   </div>
  </div>
  {/* Kept in the page and hidden, so its labels switch language with the rest of the page. */}
  <div ref={sheetRef} id="menu-sheet" className="menu-sheet" hidden={!open}>
   <nav aria-label="Menu" className="container">
    <ul className="sheet-links">
     {navLinks.map(link => <li key={link.href}><Link prefetch={false} href={link.href} aria-current={current(link.href)} onClick={close}><T en={link.en} kn={link.kn}/><ChevronRight size={18} aria-hidden="true"/></Link></li>)}
    </ul>
    <div className="sheet-contact">
     <p><T en="Talk to us about your document" kn="ನಿಮ್ಮ ದಾಖಲೆಯ ಬಗ್ಗೆ ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ"/></p>
     <ContactButtons/>
    </div>
   </nav>
  </div>
 </header>;
}
