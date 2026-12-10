'use client';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { services } from '@/lib/services';
import { callHref, whatsappHref, WhatsAppIcon } from './contact';
import { useLang } from './lang';

// Phones and tablets: Call and WhatsApp stay one tap away at the bottom of every page, inside the safe area.
// On a service page the WhatsApp message names that service. Desktop has both actions in the header instead.
export function ContactBar() {
 const pathname = usePathname();
 const lang = useLang();
 const service = services.find(s => pathname.startsWith(`/services/${s.slug}`));
 const wa = whatsappHref(service);
 if (!wa && !callHref) return null;
 const kn = lang === 'kn';
 return <aside className="contact-bar" aria-label={service ? `Contact NammaDesk about ${service.name.toLowerCase()}` : 'Contact NammaDesk'}>
  {callHref && <a className="btn btn-outline" href={callHref}><Phone size={18} aria-hidden="true"/><span lang={kn ? 'kn' : undefined}>{kn ? 'ಕರೆ ಮಾಡಿ' : 'Call us'}</span></a>}
  {wa && <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20}/><span lang={kn ? 'kn' : undefined}>{kn ? 'ವಾಟ್ಸಾಪ್' : 'WhatsApp'}</span></a>}
 </aside>;
}
