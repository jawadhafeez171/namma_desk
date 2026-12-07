import Link from 'next/link';
import Image from 'next/image';
import { BadgeIndianRupee, FileCheck2, FilePenLine, House, Phone, MapPin, Check, ArrowRight, type LucideIcon } from 'lucide-react';
import { phone, phoneDisplay, whatsapp, servicePrice, type Service } from '@/lib/services';

// The logo is a vector file with its lettering converted to outlines, so one file is sharp at every size and needs no web font.
export function Brand({tagline=false}:{tagline?:boolean}) {
  if (!tagline) return <Link prefetch={false} href="/" className="brand" aria-label="NammaDesk home"><Image className="brand-image" src="/brand/nammadesk-logo.svg" alt="NammaDesk.in" width={342} height={56} loading="eager"/></Link>;
  return <Link prefetch={false} href="/" className="brand brand-lockup" aria-label="NammaDesk home">
    <Image className="brand-icon" src="/brand/nammadesk-icon.svg" alt="" width={41} height={53} loading="eager"/>
    <Image className="brand-wordmark" src="/brand/nammadesk-wordmark.svg" alt="NammaDesk.in" width={275} height={30} loading="eager"/>
    <span className="brand-tagline">Your personal documentation desk</span>
  </Link>;
}
// WhatsApp's logo (glyph from Simple Icons, CC0), used as WhatsApp's brand guidelines allow for message-us links.
function WhatsAppIcon({size=20}:{size?:number}) { return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>; }
export function ContactActions({service='paperwork',compact=false}: {service?:string;compact?:boolean}) {
 const message = encodeURIComponent(`Hi NammaDesk, I need help with ${service} in Bangalore. Could you tell me what’s needed and the total cost?`);
 return <div className={`contact-actions ${compact?'compact':''}`}>
 {whatsapp ? <a className="button whatsapp" href={`https://wa.me/${whatsapp.replace('+','')}?text=${message}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={19}/><span className="wa-label">{compact?'WhatsApp':'Message us on WhatsApp'}</span></a> : <span className="button unavailable">WhatsApp coming soon</span>}
 {phone ? <a className="button secondary call" href={`tel:${phone}`}><Phone size={18} aria-hidden="true"/><span className="call-label">Call us</span><span className="call-number"><span className="sr-only">Call </span>{phoneDisplay}</span></a> : <span className="button unavailable">Phone coming soon</span>}
 </div>;
}
const icons: Record<Service['icon'],LucideIcon> = { income:BadgeIndianRupee,obc:FileCheck2,affidavit:FilePenLine,rental:House };
export function ServiceIcon({service}:{service:Service}) { const Icon=icons[service.icon]; return <span className={`service-icon ${service.icon}`}><Icon size={25} strokeWidth={1.6}/></span>; }
export function ServiceCard({service}:{service:Service}) { return <Link prefetch={false} className="service-card" href={`/services/${service.slug}/`}><div className="card-top"><ServiceIcon service={service}/><span className="category-label">{service.category}</span></div><h3>{service.name}</h3><p>{service.description}</p><div className="card-price"><strong className={service.price===null?'quote-price':undefined}>{servicePrice(service)}</strong><span>{service.extra}</span></div><span className="card-link">See what’s included <ArrowRight size={18} aria-hidden="true"/></span></Link>; }
export function Eyebrow({children}:{children:React.ReactNode}) {return <p className="eyebrow">{children}</p>;}
export function PageHeading({title,children}:{title:string;children?:React.ReactNode}) {return <div className="page-heading"><h1>{title}</h1>{children&&<p className="intro">{children}</p>}</div>;}
export function LocationTag() {return <span className="location-tag"><MapPin size={14}/> Bangalore only</span>;}
export function Tick({children}:{children:React.ReactNode}) {return <span className="tick"><Check size={16}/>{children}</span>;}
