'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Phone } from 'lucide-react';
import { services } from '@/lib/services';
import { callHref, whatsappHref, WhatsAppIcon } from './contact';
import { useLang } from './lang';

// Phones and tablets: a floating charcoal bar at the bottom of every page, inside the safe area, with Services,
// a raised vermilion Call button in the middle, and WhatsApp. On a service page the WhatsApp message names that service.
// Desktop has these actions in the header instead.
export function ContactBar() {
 const pathname = usePathname();
 const lang = useLang();
 const service = services.find(s => pathname.startsWith(`/services/${s.slug}`));
 const wa = whatsappHref(service);
 const kn = lang === 'kn';
 const label = (en: string, kannada: string) => <span lang={kn ? 'kn' : undefined}>{kn ? kannada : en}</span>;
 return <aside className="contact-bar" aria-label={service ? `Contact KagazFast about ${service.name.toLowerCase()}` : 'Contact KagazFast'}>
  <Link prefetch={false} className="bar-item" href="/services/" aria-current={pathname === '/services/' ? 'page' : undefined}><LayoutGrid aria-hidden="true"/>{label('Services', 'ಸೇವೆಗಳು')}</Link>
  {callHref && <a className="bar-item bar-call" href={callHref}><span className="bar-call-btn"><Phone aria-hidden="true"/></span>{label('Call', 'ಕರೆ')}</a>}
  {wa && <a className="bar-item bar-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={24}/>{label('WhatsApp', 'ವಾಟ್ಸಾಪ್')}</a>}
 </aside>;
}
