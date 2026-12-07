import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { services, servicePrice, seo } from '@/lib/services';
import { ContactActions, Eyebrow, LocationTag, ServiceIcon, ServiceCard } from '@/components/ui';
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=services.find(s=>s.slug===slug);return s?{title:seo[slug].title,description:seo[slug].description,alternates:{canonical:`/services/${slug}/`},openGraph:{title:seo[slug].title,description:seo[slug].description,url:`/services/${slug}/`}}:{};}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();
 const schema=[{'@context':'https://schema.org','@type':'Service',name:`${service.name} in Bangalore`,serviceType:service.name,description:seo[slug].description,url:`https://nammadesk.in/services/${service.slug}/`,areaServed:{'@type':'City',name:'Bangalore'},provider:{'@type':'Organization',name:'NammaDesk.in',url:'https://nammadesk.in'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://nammadesk.in/'},{'@type':'ListItem',position:2,name:'Services',item:'https://nammadesk.in/services/'},{'@type':'ListItem',position:3,name:service.name,item:`https://nammadesk.in/services/${service.slug}/`}]}];
 const quote=service.price===null;
 const shortName=service.name.replace(/ help( for |$)/,'$1');
 const enquiryName=/^.[a-z]/.test(shortName)?shortName[0].toLowerCase()+shortName.slice(1):shortName;
 const feeNote=quote?'Every case is a little different, so we’ll quote once we understand yours. You’ll know our fee and any official charges before deciding.':service.category==='Certificates'?'This is our fee for helping you. It is not a government fee.':'Our standard fee. We’ll confirm any stamp duty, registration, notary or other charges with you first.';
 return <div className="container page-content"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <nav className="breadcrumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link><span>/</span><Link prefetch={false} href="/services/">Services</Link><span>/</span><span>{service.name}</span></nav>
 <div className="detail-grid">
  <div className="detail-intro"><div className="detail-tags"><ServiceIcon service={service}/><LocationTag/></div><h1>{service.name} <span className="h1-place">in Bangalore</span></h1><p lang="kn" className="kannada">{service.kannada}</p><p className="intro">{service.description}</p></div>
  <aside className="price-panel"><Eyebrow>Our fee</Eyebrow><div className="price-line"><strong className={quote?'big-price quote-price':'big-price'}>{servicePrice(service)}</strong>{!quote&&<span>{service.extra}</span>}</div>{quote&&<p className="price-extra">{service.extra}</p>}<p>{feeNote}</p><ContactActions service={enquiryName}/></aside>
  <div className="detail-included"><h2>What we’ll help with</h2><ul className="check-list">{service.included.map(item=><li key={item}><Check size={18} aria-hidden="true"/>{item}</li>)}</ul><div className="notice"><strong>Worth knowing: </strong>{service.note}</div></div>
 </div>
 <div className="detail-body">
  <h2>Before we start</h2><p>Tell us what the document is for and where you are in Bangalore. Every case is a little different, so we’ll go through the checklist, eligibility and steps for your situation together.</p><p>We will never ask for passwords or OTPs, and this website doesn’t collect any documents.</p>
  <h2>About the cost</h2><p>{quote?'There’s no fixed fee for this one yet. Ask us for an itemised quote, and agree to it before any work begins.':'The price above is our confirmed fee for this service.'} Official fees and any other charges are listed separately. Delivery is extra and depends on your location. Anything non-standard gets its own quote.</p>
  <h2>What happens next?</h2><p>Call or WhatsApp us. We’ll talk it through, confirm the work and every charge, and you decide whether to go ahead. We can’t promise how an authority will decide or how long it will take, but we’ll keep you in the loop.</p>
  <p><Link prefetch={false} className="text-link" href="/service-policy/">Read our service policy</Link></p>
 </div>
 <section className="section related"><h2>Other things we can help with</h2><div className="service-grid home-grid">{services.filter(s=>s.slug!==slug).slice(0,3).map(s=><ServiceCard key={s.slug} service={s}/>)}</div></section>
 {/* Phones: this page's own contact bar, so the WhatsApp message names the service. It sits over the site-wide bar. */}
 <aside className="mobile-contact service-contact" aria-label="Contact NammaDesk about this service"><ContactActions service={enquiryName} compact/></aside>
 </div>;
}
