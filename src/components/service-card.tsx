import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { servicePrice, type Service } from '@/lib/services';
import { shortName } from '@/lib/catalogue';
import { ServiceIcon } from './service-icon';
import { T } from './t';

/** A whole-card link: icon, name and our fee. `lang` is passed by client components; server ones leave it to <T>. */
export function ServiceCard({ service, lang }: { service: Service; lang?: 'en' | 'kn' }) {
 const name = shortName(service);
 return <Link prefetch={false} className="card" href={`/services/${service.slug}/`}>
  <span className="card-top"><ServiceIcon service={service}/><ChevronRight className="card-chevron" size={18} aria-hidden="true"/></span>
  <span className="card-name">{lang === undefined ? <T en={name} kn={service.kannada}/> : lang === 'kn' ? <span lang="kn">{service.kannada}</span> : name}</span>
  <span className="card-fee"><span className="sr-only">Our fee: </span>{servicePrice(service)}</span>
 </Link>;
}
