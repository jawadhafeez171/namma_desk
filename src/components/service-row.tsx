import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { servicePrice, type Service } from '@/lib/services';
import { shortName } from '@/lib/catalogue';
import { ServiceIcon } from './service-icon';
import { T } from './t';

/** One service as a full-width mint row: icon, name, our fee and a chevron. `lang` is passed by client components; server ones leave it to <T>. */
export function ServiceRow({ service, lang }: { service: Service; lang?: 'en' | 'kn' }) {
 const name = shortName(service);
 return <Link prefetch={false} className="svc" href={`/services/${service.slug}/`}>
  <ServiceIcon service={service}/>
  <span className="svc-text">
   <span className="svc-name">{lang === undefined ? <T en={name} kn={service.kannada}/> : lang === 'kn' ? <span lang="kn">{service.kannada}</span> : name}</span>
   <span className="svc-fee"><span className="sr-only">Our fee: </span>{servicePrice(service)}</span>
  </span>
  <ChevronRight className="svc-chevron" size={22} aria-hidden="true"/>
 </Link>;
}

/** A list of service rows. */
export function ServiceList({ services, lang }: { services: Service[]; lang?: 'en' | 'kn' }) {
 return <ul className="svc-list">{services.map(s => <li key={s.slug}><ServiceRow service={s} lang={lang}/></li>)}</ul>;
}
