import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ClipboardList, Clock, FileText, ListChecks, Scale, ShieldAlert, Truck } from 'lucide-react';
import { services, servicePrice, seo, type Service } from '@/lib/services';
import { documentsOf, extraOf, groupOf, optionsOf, related } from '@/lib/catalogue';
import { ContactButtons } from '@/components/contact';
import { ServiceIcon } from '@/components/service-icon';
import { ServiceCard } from '@/components/service-card';
import { Accordion, Breadcrumbs } from '@/components/ui';
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=services.find(s=>s.slug===slug);return s?{title:seo[slug].title,description:seo[slug].description,alternates:{canonical:`/services/${slug}/`},openGraph:{title:seo[slug].title,description:seo[slug].description,url:`/services/${slug}/`}}:{};}

/** The charges for a service, split the way customers ask about them. Only our fee is a fixed price. */
function charges(service: Service): [string, string][] {
 const group = groupOf(service);
 return [
  ['Government charges', group === 'Agreements' ? 'Stamp duty and registration, if they apply' : group === 'Affidavits' ? 'Stamp paper and notary charges, if they apply' : 'Official fee, if any, paid separately'],
  ['Delivery', 'Charged by area, quoted for your address'],
  ['Other expenses', 'Only if agreed with you first'],
 ];
}

function steps(service: Service) {
 const certificate = groupOf(service) === 'Certificates';
 return [
  'Call or WhatsApp us and tell us what the document is for.',
  'We confirm the checklist, the steps and every charge. You decide whether to go ahead.',
  certificate ? 'We check your documents and guide your application, as far as the official rules allow.' : 'We prepare the document and arrange the formalities it needs.',
  certificate ? 'Once it’s issued, we deliver the printed certificate to your door.' : 'We deliver the finished document to your door.',
 ];
}

function faqs(service: Service): [string, string][] {
 const certificate = groupOf(service) === 'Certificates';
 return [
  [`Is the ${servicePrice(service)} a government fee?`, `No. ${servicePrice(service)} is KagazFast’s private fee for our help. ${certificate ? 'Any official fee is separate' : 'Stamp duty, notary or registration charges, where they apply, are separate'}, and so is delivery. You’ll know the full total before any work begins.`],
  certificate
   ? ['Can you guarantee approval or a date?', 'No. The issuing office decides eligibility, verification, approval and how long it takes. We help you prepare properly and keep you informed.']
   : ['Do I need to be present for signing?', 'Often, yes. Signing, identity checks and notary steps may need you in person, and delivery can’t replace them. We tell you upfront what applies to you.'],
  ['Will you ask for my passwords or OTPs?', 'Never. Share only the documents your application needs, and only once we’ve agreed the work. This website doesn’t collect any documents.'],
 ];
}

export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();
 const schema=[{'@context':'https://schema.org','@type':'Service',name:`${service.name} in Bangalore`,serviceType:service.name,description:seo[slug].description,url:`https://www.kagazfast.com/services/${service.slug}/`,areaServed:{'@type':'City',name:'Bangalore'},provider:{'@type':'Organization',name:'KagazFast.com',url:'https://www.kagazfast.com'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://www.kagazfast.com/'},{'@type':'ListItem',position:2,name:'Services',item:'https://www.kagazfast.com/services/'},{'@type':'ListItem',position:3,name:service.name,item:`https://www.kagazfast.com/services/${service.slug}/`}]}];
 const group=groupOf(service);
 const certificate=group==='Certificates';
 const options=optionsOf(service);
 const sectionTitle=(Icon:typeof Check,text:string)=><><span className="acc-icon" aria-hidden="true"><Icon size={18}/></span>{text}</>;

 return <div className="container service-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <Breadcrumbs items={[{href:'/',label:'Home'},{href:'/services/',label:'Services'},{label:service.name}]}/>
  <div className="service-layout">
   <div className="service-main">
    <header className="service-head">
     <div className="service-id"><ServiceIcon service={service} size="lg"/><span className="service-group">{group}</span></div>
     <h1>{service.name} <span className="h1-place">in Bangalore</span></h1>
     <p lang="kn" className="kn-name">{service.kannada}</p>
     <p className="service-desc">{service.description}</p>
    </header>

    <section className="price-card" aria-labelledby="price-title">
     <div className="price-top">
      <h2 id="price-title">KagazFast service fee</h2>
      <p className="price-amount tabular">{servicePrice(service)}</p>
     </div>
     <dl className="price-rows">{charges(service).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
     <p className="price-note"><Check size={16} aria-hidden="true"/>{options?<span>The fee depends on your request; see the options below. You’ll know the full total before any work begins.</span>:'You’ll know the full total before any work begins.'}</p>
    </section>

    {options&&<section className="options" aria-labelledby="options-title">
     <h2 id="options-title" className="section-title">Choose what you need</h2>
     <ul className="option-list">{options.map(o=><li key={o.name} className="option">
      <h3>{o.name}</h3>
      {o.route&&<p className="option-route"><Scale size={16} aria-hidden="true"/>{o.route}</p>}
      {o.price&&<p className="option-price tabular">{o.price}</p>}
      {typeof o.documents==='string'?<p className="option-docs"><strong>Documents to keep ready:</strong> {o.documents}</p>:<><p className="option-docs"><strong>Documents to keep ready:</strong></p><ul className="dot-list option-docs">{o.documents.map(d=><li key={d}>{d}</li>)}</ul></>}
     </li>)}</ul>
    </section>}

    <section aria-labelledby="details-title" className="service-details">
     <h2 id="details-title" className="sr-only">Service details</h2>
     <Accordion className="service-acc" items={[
      {key:'included',open:true,q:sectionTitle(ListChecks,'What’s included'),a:<ul className="check-list">{service.included.map(item=><li key={item}><Check size={18} aria-hidden="true"/>{item}</li>)}</ul>},
      ...(options?[]:[{key:'documents',q:sectionTitle(FileText,'Documents to keep ready'),a:<><ul className="dot-list">{documentsOf(service).map(d=><li key={d}>{d}</li>)}</ul><p className="muted">Requirements change and depend on your purpose. We confirm the current checklist for your case before you gather anything.</p></>}]),
      {key:'eligibility',q:sectionTitle(ShieldAlert,certificate?'Eligibility and important notes':'Important notes'),a:<><p>{service.note}</p>{certificate&&<p>The issuing office decides eligibility. We help you check the requirements before you apply.</p>}</>},
      {key:'process',q:sectionTitle(ClipboardList,'How the process works'),a:<ol className="num-list">{steps(service).map(s=><li key={s}>{s}</li>)}</ol>},
      {key:'time',q:sectionTitle(Clock,'Processing time'),a:<p>{certificate?'The issuing office sets the processing time, so we don’t promise dates. We keep you updated as your application moves.':'It depends on stamp paper, signing and any notary or registration steps. We tell you what to expect when we confirm your requirements.'}</p>},
      {key:'delivery',q:sectionTitle(Truck,'Delivery'),a:<p>We deliver the finished document to your door in Bengaluru. Delivery is charged by area and confirmed before you go ahead. Signing or notary steps may still need you in person.</p>},
     ]}/>
    </section>

    <section className="service-faq" aria-labelledby="faq-title">
     <h2 id="faq-title" className="section-title">Frequently asked questions</h2>
     <Accordion items={faqs(service).map(([q,a])=>({key:q,q,a:<p>{a}</p>}))}/>
     <p className="policy-link"><Link prefetch={false} href="/service-policy/" className="link-arrow">Read our service policy</Link></p>
    </section>
   </div>

   <aside className="service-aside" aria-label="Contact KagazFast about this service">
    <div className="aside-card">
     <p className="aside-title">Need {extraOf(service).enquiry}?</p>
     <p className="aside-text">We’ll reply with the documents you need, the process and the total cost.</p>
     <ContactButtons service={service} number/>
    </div>
   </aside>
  </div>

  <section className="section related" aria-labelledby="related-title">
   <h2 id="related-title" className="section-title">Related services</h2>
   <div className="cards">{related(service).map(s=><ServiceCard key={s.slug} service={s}/>)}</div>
  </section>
 </div>;
}
