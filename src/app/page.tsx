import Link from 'next/link';
import { ArrowRight, Info, LockKeyhole, MapPinned, ReceiptIndianRupee, Truck, UserRoundCheck, type LucideIcon } from 'lucide-react';
import { ContactButtons } from '@/components/contact';
import { PopularServices } from '@/components/popular-services';
import { Accordion, Place } from '@/components/ui';
import { services, servicePrice, money, phone, email } from '@/lib/services';
import { HeroSearch } from '@/components/hero-search';
import { HeroPlane, HeroPlaneBig } from '@/components/hero-plane';
import { T } from '@/components/t';
export const metadata={alternates:{canonical:'/'},openGraph:{url:'/'}};

const steps: [string, string, string, string][] = [
 ['Call or WhatsApp us', 'ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ', 'Tell us which document or service you need.', 'ನಿಮಗೆ ಯಾವ ದಾಖಲೆ ಅಥವಾ ಸೇವೆ ಬೇಕು ಎಂದು ತಿಳಿಸಿ.'],
 ['Confirm your requirements', 'ಅಗತ್ಯಗಳನ್ನು ಖಚಿತಪಡಿಸಿ', 'We tell you the documents, steps and charges for your case.', 'ಬೇಕಾದ ದಾಖಲೆಗಳು, ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಅನ್ವಯವಾಗುವ ಶುಲ್ಕಗಳನ್ನು ತಿಳಿಯಿರಿ.'],
 ['Get help, delivered', 'ಸಹಾಯ ಪಡೆಯಿರಿ', 'We help with the paperwork and, where it applies, deliver to your door.', 'ದಾಖಲೆ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಅನ್ವಯವಾದಲ್ಲಿ ಮನೆ ಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.'],
];

const reasons: [LucideIcon, string, string][] = [
 [ReceiptIndianRupee, 'Transparent pricing', 'Our fee is published for every service. Government charges and delivery are listed separately, before you decide.'],
 [UserRoundCheck, 'A person, not a portal', 'Someone works out which document you need and takes you through each step.'],
 [Truck, 'Doorstep delivery', 'Finished documents come to your door. Delivery is charged by area, and we confirm the charge first.'],
 [MapPinned, 'Focused on Bengaluru', 'We work only in Bengaluru, so we know how its paperwork runs.'],
 [LockKeyhole, 'Careful with your documents', 'We ask only for what your application needs, and never for passwords or OTPs.'],
];

const faqs: [string, string][] = [
 ['How much do your services cost?', 'Our fee is ₹600 for a standard notarised affidavit, from ₹999 for a rental agreement, and ₹2,000 for help with most certificates. Some certificate work costs more, such as birth certificate changes through a court order and death certificates. Delivery and any government charges are extra. You get the full total before any work begins.'],
 ['Which documents will I need?', 'It depends on the document and what it’s for. When you contact us, we share the current checklist for your case, so you only gather what’s needed.'],
 ['Do your prices include government charges?', 'No. Our price is only for our help. Official fees, stamp duty, notary or registration charges, where they apply, are separate, and so is delivery. We tell you each one before you decide.'],
 ['Do you deliver to my door?', 'Yes. We deliver finished rental agreements, affidavits and certificates to your door in Bengaluru. Delivery is charged by area, and we confirm the cost for your address before you go ahead.'],
 ['How long does it take?', 'Certificate timelines are set by the issuing office, so we can’t promise a date. We keep you updated as things move. For agreements and affidavits, we tell you what to expect once we know your requirements.'],
 ['How do you handle my personal documents?', 'We ask only for what your application needs. We never ask for passwords or OTPs, and this website doesn’t collect or store any documents.'],
 ['Is KagazFast a government office?', 'No. We are a private service with no link to any government department, and we don’t issue certificates. We prepare your papers, help you apply and deliver the result.'],
];


/** Quick links under the hero search, with live prices. */
const quick = ([
 ['birth-certificate', 'Birth certificate', 'ಜನನ ಪ್ರಮಾಣಪತ್ರ'],
 ['death-certificate', 'Death certificate', 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ'],
 ['succession-certificate', 'Succession certificate', 'ಉತ್ತರಾಧಿಕಾರ ಪ್ರಮಾಣಪತ್ರ'],
 ['income-certificate', 'Income certificate', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ'],
 ['passport-application', 'Passport', 'ಪಾಸ್‌ಪೋರ್ಟ್'],
] as const).map(([slug, en, kn]) => { const s = services.find(x => x.slug === slug)!; return { slug, en, kn, fee: servicePrice(s), feeKn: s.price === null ? 'ದರ ಬದಲಾಗುತ್ತದೆ' : s.from ? `${money(s.price)} ರಿಂದ` : servicePrice(s) }; });

/** Business details for search engines: who we are, how to reach us, where we work and what we charge. */
const site = 'https://www.kagazfast.com';
const businessSchema = [{
 '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${site}/#business`,
 name: 'KagazFast', alternateName: 'KagazFast.com', url: `${site}/`,
 description: 'Private paperwork assistance in Bangalore (Bengaluru): birth, death and succession certificates, corrections, applications, agreements and affidavits, with doorstep delivery.',
 logo: `${site}/apple-icon.png`, image: `${site}/opengraph-image.jpg`,
 ...(phone ? { telephone: phone } : {}), email,
 areaServed: { '@type': 'City', name: 'Bangalore', alternateName: 'Bengaluru' },
 priceRange: '₹600–₹15,000', currenciesAccepted: 'INR', knowsLanguage: ['en', 'kn'],
 hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Paperwork services', itemListElement: services.map(s => ({
  '@type': 'Offer', url: `${site}/services/${s.slug}/`, itemOffered: { '@type': 'Service', name: s.name },
  ...(s.price === null ? {} : s.from ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: s.price, priceCurrency: 'INR' } } : { price: s.price, priceCurrency: 'INR' }),
 })) },
}, { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site}/#website`, name: 'KagazFast', alternateName: ['KagazFast.com', 'Kagaz Fast'], url: `${site}/`, publisher: { '@id': `${site}/#business` } }];

export default function Home() {return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(businessSchema)}}/>
 <section className="hero">
  <div className="container hero-grid">
   <div className="hero-copy">
    <HeroPlane/>
    <Place/>
    <h1><T en="Certificates, corrections & applications," kn="ಪ್ರಮಾಣಪತ್ರಗಳು, ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ಅರ್ಜಿಗಳು,"/> <span className="accent"><T en="done for you." kn="ನಾವೇ ಮಾಡಿಕೊಡುತ್ತೇವೆ."/></span></h1>
    <p className="hero-lead"><T en="Tell us what you need. We take care of the paperwork and deliver it to your door in Bengaluru." kn="ನಿಮಗೆ ಏನು ಬೇಕು ಎಂದು ತಿಳಿಸಿ. ದಾಖಲೆ ಕೆಲಸವನ್ನು ನಾವು ನೋಡಿಕೊಂಡು, ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ."/></p>
    <HeroSearch/>
    <ul className="hero-quick" aria-label="Popular services and prices">{quick.map(q => <li key={q.slug}><Link prefetch={false} href={`/services/${q.slug}/`}><T en={q.en} kn={q.kn}/><span className="hero-quick-fee tabular"><T en={q.fee} kn={q.feeKn}/></span></Link></li>)}</ul>
    <ContactButtons className="hero-contact" number/>
   </div>
   <HeroPlaneBig/>
  </div>
 </section>

 <section id="services" className="section container popular" aria-labelledby="popular-title">
  <h2 id="popular-title" className="section-title"><T en="Popular services" kn="ಜನಪ್ರಿಯ ಸೇವೆಗಳು"/></h2>
  <PopularServices/>
  <Link prefetch={false} href="/services/" className="btn btn-outline btn-block explore"><T en={`Explore all ${services.length} services`} kn={`ಎಲ್ಲಾ ${services.length} ಸೇವೆಗಳನ್ನು ನೋಡಿ`}/><ArrowRight size={18} aria-hidden="true"/></Link>
  <p className="fineprint">Prices are KagazFast’s service fee. Unless a price says otherwise, government charges and delivery are separate. You’ll know the full total before any work begins.</p>
 </section>

 <section className="section container" aria-labelledby="how-title">
  <h2 id="how-title" className="section-title"><T en="How it works" kn="ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"/></h2>
  <ol className="num-steps flow">
   {steps.map(([en,kn,den,dkn],i)=><li key={en}>
    <span className="num" aria-hidden="true">{i+1}</span>
    <div><h3><T en={en} kn={kn}/></h3><p><T en={den} kn={dkn}/></p></div>
   </li>)}
  </ol>
 </section>

 <section className="band" aria-labelledby="why-title"><div className="container section">
  <h2 id="why-title" className="section-title"><T en="Why KagazFast" kn="ಕಾಗಜ್‌ಫಾಸ್ಟ್ ಏಕೆ"/></h2>
  {/* The doorstep handover, which used to be the hero photo on larger screens. */}
  <figure className="why-photo">
   <img src="/images/doorstep-768.webp" srcSet="/images/doorstep-480.webp 480w, /images/doorstep-768.webp 768w, /images/doorstep-1080.webp 1080w" sizes="(min-width: 1280px) 1200px, 100vw" width={1080} height={608} loading="lazy" decoding="async" alt="A KagazFast courier handing a document envelope to a customer at her front door"/>
  </figure>
  <ul className="reasons">
   {reasons.map(([Icon,title,text])=><li key={title}><span className="reason-icon" aria-hidden="true"><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div></li>)}
   <li className="independent"><Info size={20} aria-hidden="true"/><div><h3>Independent and private</h3><p>KagazFast is a private paperwork service with no link to any government department. We don’t issue certificates. The issuing office decides every application.</p></div></li>
  </ul>
 </div></section>

 <section className="section container" aria-labelledby="areas-title">
  <div className="coverage">
   <span className="coverage-icon" aria-hidden="true"><MapPinned size={22}/></span>
   <div className="coverage-copy">
    <h2 id="areas-title" className="section-title"><T en="Serving across Bengaluru" kn="ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಸೇವೆ"/></h2>
    <p>We work only in Bengaluru (Bangalore). Share your area and pincode, and we’ll confirm delivery to your address.</p>
   </div>
   <Accordion className="coverage-more" items={[{q:'How we confirm coverage',a:<><p>Delivery depends on your location and on any formalities, like signing or notary steps, being completed first. We confirm the charge and timing for your address before you go ahead.</p><p>We don’t have a walk-in office, and we don’t take on agricultural paperwork.</p><p><Link prefetch={false} href="/areas/" className="link-arrow">Areas we serve <ArrowRight size={16} aria-hidden="true"/></Link></p></>}]}/>
  </div>
 </section>

 <section className="section container faq" aria-labelledby="faq-title">
  <h2 id="faq-title" className="section-title"><T en="Questions people ask" kn="ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು"/></h2>
  <Accordion items={faqs.map(([q,a])=>({key:q,q,a:<p>{a}</p>}))}/>
 </section>

 <section className="container final-cta" aria-labelledby="cta-title">
  <div>
   <h2 id="cta-title"><T en="Not sure which document you need?" kn="ಯಾವ ದಾಖಲೆ ಬೇಕು ಎಂದು ಖಚಿತವಿಲ್ಲವೇ?"/></h2>
   <p><T en="Tell us what it’s for. We’ll work out the right document and share the full cost before anything starts." kn="ಅದು ಯಾವುದಕ್ಕೆ ಎಂದು ತಿಳಿಸಿ. ಸರಿಯಾದ ದಾಖಲೆ ಮತ್ತು ಒಟ್ಟು ವೆಚ್ಚವನ್ನು ಮೊದಲೇ ತಿಳಿಸುತ್ತೇವೆ."/></p>
  </div>
  <ContactButtons dark/>
 </section>
</>;}
