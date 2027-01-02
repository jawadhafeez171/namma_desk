import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Check, Clock, FileText, Info, ListChecks, Scale, ShieldAlert, Truck } from 'lucide-react';
import { services, servicePrice, money, seo, shareImage, type Service } from '@/lib/services';
import { documentsOf, extraOf, groupOf, optionsOf, related, shortName } from '@/lib/catalogue';
import { ContactButtons, whatsappHref, WhatsAppIcon } from '@/components/contact';
import { ServiceList } from '@/components/service-row';
import { Accordion, Breadcrumbs, Place } from '@/components/ui';
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=services.find(s=>s.slug===slug);return s?{title:seo[slug].title,description:seo[slug].description,alternates:{canonical:`/services/${slug}/`},openGraph:{title:seo[slug].title,description:seo[slug].description,url:`/services/${slug}/`,images:[shareImage]}}:{};}

/** The charges for a service, split the way customers ask about them. Only our fee is a fixed price. */
function charges(service: Service): [string, string][] {
 const group = groupOf(service);
 return [
  ...(service.inclusive ? [['Government charges', 'Included in the price'], ['Delivery', 'Included in the price']] as [string, string][] : [
  ['Government charges', group === 'Applications' ? 'Official application fee, paid separately' : group === 'Agreements' ? 'Stamp duty and registration, if they apply' : group === 'Affidavits' ? 'Stamp paper and notary charges, if they apply' : 'Official fee, if any, paid separately'],
  ['Delivery', group === 'Applications' ? 'Only if you need documents picked up or dropped off' : 'Charged by area, quoted for your address']] as [string, string][]),
  ['Other expenses', 'Only if agreed with you first'],
 ];
}

/** Splits an option's price text around the amount: "From ₹6,500" gives ["From", "₹6,500", ""]. */
function splitPrice(price?: string): [string, string, string] {
 const m = price?.match(/^(.*?)(₹[\d,]+)(.*)$/);
 return m ? [m[1].trim(), m[2], m[3].trim()] : ['', '', ''];
}

/** The three steps, as a title and a line of detail each. */
function steps(service: Service): [string, string][] {
 const certificate = groupOf(service) === 'Certificates';
 if (groupOf(service) === 'Applications') return [
  ['Call or WhatsApp us', 'Tell us what you’re applying for. We confirm the checklist, the steps and every charge, and you decide whether to go ahead.'],
  ['Review your documents with us', 'We check your documents against the official checklist before anything is submitted.'],
  ['Get help with your application', 'We help you fill in and submit the application, as far as the official rules allow, and tell you what happens next.'],
 ];
 return certificate ? [
  ['Call or WhatsApp us', 'Tell us what the certificate is for. We confirm the checklist, the steps and every charge, and you decide whether to go ahead.'],
  ['Review your documents with us', 'We check your documents against the checklist before anything is submitted.'],
  ['Get help with your application', 'We guide your application as far as the official rules allow, and deliver the printed certificate once it’s issued.'],
 ] : [
  ['Call or WhatsApp us', 'Tell us what the document is for. We confirm the details, the formalities and every charge, and you decide whether to go ahead.'],
  ['Confirm the details with us', 'We go through the names, terms and wording the document needs.'],
  ['Get it prepared and delivered', 'We prepare the document, arrange the formalities it needs and deliver it to your door.'],
 ];
}

function faqs(service: Service): [string, string][] {
 const certificate = groupOf(service) === 'Certificates' || groupOf(service) === 'Applications';
 const fee = service.price === null ? servicePrice(service) : money(service.price);
 return [
  service.price === null ? [`Is your fee a government fee?`, `No. Our fee is KagazFast’s private fee for our help, and we quote it for your case. Court fees, any official charges and delivery are separate. You’ll know the full total before any work begins.`] : service.inclusive ? [`Is the price the total?`, `Yes. KagazFast’s price for each request is the total, including official fees and delivery to your door. You’ll know the price before any work begins.`] : [`Is the ${fee} a government fee?`, `No. ${fee} is KagazFast’s private fee for our help. ${certificate ? 'Any official fee is separate' : 'Stamp duty, notary or registration charges, where they apply, are separate'}, and so is delivery. You’ll know the full total before any work begins.`],
  certificate
   ? ['Can you guarantee approval or a date?', 'No. The issuing office decides eligibility, verification, approval and how long it takes. We help you prepare properly and keep you informed.']
   : ['Do I need to be present for signing?', 'Often, yes. Signing, identity checks and notary steps may need you in person, and delivery can’t replace them. We tell you upfront what applies to you.'],
  ['Will you ask for my passwords or OTPs?', 'Never. Share only the documents your application needs, and only once we’ve agreed the work. This website doesn’t collect any documents.'],
 ];
}

export default async function ServicePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();
 const schema=[{'@context':'https://schema.org','@type':'Service',name:`${service.name} in Bangalore`,serviceType:service.name,description:seo[slug].description,url:`https://www.kagazfast.com/services/${service.slug}/`,areaServed:{'@type':'City',name:'Bangalore'},provider:{'@type':'Organization',name:'KagazFast.com',url:'https://www.kagazfast.com',email:'kagazfast@gmail.com'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://www.kagazfast.com/'},{'@type':'ListItem',position:2,name:'Services',item:'https://www.kagazfast.com/services/'},{'@type':'ListItem',position:3,name:service.name,item:`https://www.kagazfast.com/services/${service.slug}/`}]}];
 const group=groupOf(service);
 const application=group==='Applications';
 const certificate=group==='Certificates'||application;
 const options=optionsOf(service);
 const words=shortName(service).split(' ');
 const lastWord=words.pop();
 const headWords=words.join(' ');
 const sectionTitle=(Icon:typeof Check,text:string)=><><span className="acc-icon" aria-hidden="true"><Icon size={18}/></span>{text}</>;

 return <div className="container service-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <Breadcrumbs items={[{href:'/',label:'Home'},{href:'/services/',label:'Services'},{label:service.name}]}/>
  <div className="service-layout">
   <div className="service-main">
    <header className="service-head">
     <Place/>
     <h1>{headWords} <span className="h1-accent">{lastWord}</span></h1>
     <p lang="kn" className="kn-name">{service.kannada}</p>
     <p className="service-desc">{service.description}</p>
    </header>

    {options?<section className="choose" aria-labelledby="price-title">
     <div className="choose-head">
      <div><h2 id="price-title">Choose what you need</h2><p>Each request has its own fee and documents.</p></div>
      <Image className="choose-art" src="/images/clipboard.webp" alt="" width={410} height={335} loading="eager"/>
     </div>
     <ul className={`choose-grid${options.length>4?' many':''}`}>{options.map(o=>{
      const [before,amount,after]=splitPrice(o.price);
      const wa=whatsappHref(service,o.name);
      return <li key={o.name} className="choice">
       <h3>{o.name}</h3>
       {o.route&&<p className="option-route"><Scale size={16} aria-hidden="true"/>{o.route}</p>}
       <p className="choice-price">{amount?<>{before&&<span className="choice-pre">{before}</span>}<span className="choice-amount tabular">{amount}</span>{after&&<span className="choice-post">{after}</span>}</>:<span className="choice-pre">Fee confirmed for your case</span>}</p>
       {o.extra&&<p className="choice-extra">{o.extra}</p>}
       <div className="choice-docs">
        <p className="choice-docs-title"><FileText size={16} aria-hidden="true"/>Keep ready</p>
        <ul className="check-list">{(typeof o.documents==='string'?[o.documents]:o.documents).map(d=>{const [label,rest]=d.includes(': ')?[d.slice(0,d.indexOf(': ')),d.slice(d.indexOf(': ')+2)]:['',d];return <li key={d}><Check size={18} aria-hidden="true"/><span>{label&&<strong>{label}: </strong>}{rest}</span></li>;})}</ul>
       </div>
       {wa&&<a className="btn btn-wa choice-cta" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20}/>Ask about this</a>}
      </li>;})}</ul>
     <div className="price-card price-extra">
      <dl className="price-rows">{charges(service).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <p className="price-note"><Check size={16} aria-hidden="true"/>You’ll know the full total before any work begins.</p>
     </div>
    </section>
    :<section className="price-card" aria-labelledby="price-title">
     <div className="price-top">
      <div><h2 id="price-title">Assistance fee</h2><p className="price-amount tabular">{servicePrice(service)}</p></div>
      <Image className="price-art" src="/images/clipboard.webp" alt="" width={410} height={335} loading="eager"/>
     </div>
     <dl className="price-rows">{charges(service).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
     <p className="price-note"><Check size={16} aria-hidden="true"/>You’ll know the full total before any work begins.</p>
    </section>}

    <section className="service-steps" aria-labelledby="steps-title">
     <h2 id="steps-title" className="section-title">How it works</h2>
     <ol className="num-steps">{steps(service).map(([title,text],i)=><li key={title}><span className="num" aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </section>

    <div className="info-box"><Info size={24} aria-hidden="true"/><p>{certificate?'KagazFast is a private assistance service. The issuing authority decides approval.':'KagazFast is a private assistance service. Stamp duty, notary and registration steps still apply where needed.'}</p></div>
    {slug==='rental-agreement'&&<p className="guide-link"><Link prefetch={false} href="/guides/rent-agreement-bangalore/">Read our rent agreement guide: stamp duty, notary and registration in Bangalore</Link></p>}

    <section aria-labelledby="details-title" className="service-details">
     <h2 id="details-title" className="sr-only">Service details</h2>
     <Accordion className="service-acc" items={[
      {key:'included',open:true,q:sectionTitle(ListChecks,'What’s included'),a:<ul className="check-list">{service.included.map(item=><li key={item}><Check size={18} aria-hidden="true"/>{item}</li>)}</ul>},
      ...(options?[]:[{key:'documents',q:sectionTitle(FileText,'Documents to keep ready'),a:<><ul className="dot-list">{documentsOf(service).map(d=><li key={d}>{d}</li>)}</ul><p className="muted">Requirements change and depend on your purpose. We confirm the current checklist for your case before you gather anything.</p></>}]),
      {key:'eligibility',q:sectionTitle(ShieldAlert,certificate?'Eligibility and important notes':'Important notes'),a:<><p>{service.note}</p>{certificate&&<p>The issuing office decides eligibility. We help you check the requirements before you apply.</p>}</>},
      {key:'time',q:sectionTitle(Clock,'Processing time'),a:<p>{certificate?'The issuing office sets the processing time, so we don’t promise dates. We keep you updated as your application moves.':'It depends on stamp paper, signing and any notary or registration steps. We tell you what to expect when we confirm your requirements.'}</p>},
      {key:'delivery',q:sectionTitle(Truck,'Delivery'),a:application?<p>The issuing authority sends the result to you directly. If you need documents picked up or dropped off, we arrange it and confirm the charge first.</p>:<p>We deliver the finished document to your door in Bengaluru. {service.inclusive?'Delivery is included in the price.':'Delivery is charged by area and confirmed before you go ahead.'} Signing or notary steps may still need you in person.</p>},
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
   <ServiceList services={related(service)}/>
  </section>
 </div>;
}
