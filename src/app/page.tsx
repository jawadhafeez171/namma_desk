import Link from 'next/link';
import { ArrowRight, ChevronRight, ClipboardCheck, FileText, Info, MessageCircle, LockKeyhole, MapPinned, ReceiptIndianRupee, Truck, UserRoundCheck, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { ContactButtons, whatsappHref, WhatsAppIcon } from '@/components/contact';
import { PopularServices } from '@/components/popular-services';
import { Accordion, Place } from '@/components/ui';
import { services, servicePrice, money, phone, email } from '@/lib/services';
import { HeroSearch } from '@/components/hero-search';
import { HeroPlane, HeroPlaneBig } from '@/components/hero-plane';
import { T } from '@/components/t';
import { ServiceIcon } from '@/components/service-icon';
import { JourneyMotion } from '@/components/journey-motion';
export const metadata={alternates:{canonical:'/'},openGraph:{url:'/'}};

/** How it works: a flight path from the first message to the door. The last step's marker is the paper plane. */
const steps: [LucideIcon | null, string, string, string, string][] = [
 [MessageCircle, 'Tell us what you need', 'ನಿಮಗೆ ಏನು ಬೇಕು ಎಂದು ತಿಳಿಸಿ', 'Call or WhatsApp us. A person answers, not a bot.', 'ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ. ಉತ್ತರಿಸುವುದು ಒಬ್ಬ ವ್ಯಕ್ತಿ, ಬಾಟ್ ಅಲ್ಲ.'],
 [ClipboardCheck, 'Get your checklist and price', 'ದಾಖಲೆ ಪಟ್ಟಿ ಮತ್ತು ದರ ಪಡೆಯಿರಿ', 'We list the documents to keep ready and confirm the full price before any work starts. You pay half our fee to get started.', 'ಸಿದ್ಧವಾಗಿಡಬೇಕಾದ ದಾಖಲೆಗಳನ್ನು ತಿಳಿಸುತ್ತೇವೆ ಮತ್ತು ಕೆಲಸ ಆರಂಭಿಸುವ ಮೊದಲೇ ಪೂರ್ಣ ದರವನ್ನು ಖಚಿತಪಡಿಸುತ್ತೇವೆ. ಕೆಲಸ ಆರಂಭಿಸಲು ನಮ್ಮ ಶುಲ್ಕದ ಅರ್ಧವನ್ನು ಪಾವತಿಸಿ.'],
 [FileText, 'We handle the paperwork', 'ದಾಖಲೆ ಕೆಲಸ ನಾವು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ', 'We prepare the forms, file them and keep you updated. You pay the rest once the work is done.', 'ಅರ್ಜಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಸಲ್ಲಿಸುತ್ತೇವೆ ಮತ್ತು ನಿಮಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತಿರುತ್ತೇವೆ. ಉಳಿದ ಶುಲ್ಕವನ್ನು ಕೆಲಸ ಮುಗಿದ ನಂತರ ಪಾವತಿಸಿ.'],
 [null, 'Delivered to your door', 'ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ', 'When there’s a document to hand over, it comes to your door in Bengaluru.', 'ಕೈಗೆ ನೀಡಬೇಕಾದ ದಾಖಲೆ ಇದ್ದರೆ, ಅದು ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ ಬರುತ್ತದೆ.'],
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
] as const).map(([slug, en, kn]) => { const s = services.find(x => x.slug === slug)!; return { slug, s, en, kn, fee: servicePrice(s), feeKn: s.price === null ? 'ದರ ಬದಲಾಗುತ್ತದೆ' : s.from ? `${money(s.price)} ರಿಂದ` : servicePrice(s) }; });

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

const wa = whatsappHref();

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
   {/* Desktops: the quick links become a price board, with the paper plane perched on its corner. */}
   <div className="hero-board">
    <HeroPlane id="trail-draw-board" className="hero-plane-board"/>
    <div className="board">
     <p className="board-title"><T en="Common requests" kn="ಹೆಚ್ಚು ಕೇಳಲಾಗುವ ಸೇವೆಗಳು"/></p>
     <ul aria-label="Common requests and prices">{quick.map(q => <li key={q.slug}><Link prefetch={false} className="board-row" href={`/services/${q.slug}/`}><ServiceIcon service={q.s}/><span className="board-name"><T en={q.en} kn={q.kn}/></span><span className="board-fee tabular"><T en={q.fee} kn={q.feeKn}/></span><ChevronRight className="board-chevron" size={18} aria-hidden="true"/></Link></li>)}</ul>
     <Link prefetch={false} className="board-all" href="/services/"><T en={`All ${services.length} services`} kn={`ಎಲ್ಲಾ ${services.length} ಸೇವೆಗಳು`}/><ArrowRight size={18} aria-hidden="true"/></Link>
    </div>
   </div>
  </div>
 </section>

 <section id="services" className="section container popular" aria-labelledby="popular-title">
  <h2 id="popular-title" className="section-title"><T en="Popular services" kn="ಜನಪ್ರಿಯ ಸೇವೆಗಳು"/></h2>
  <div className="popular-browse">
  <PopularServices/>
  <Link prefetch={false} href="/services/" className="btn btn-outline btn-block explore"><T en={`Explore all ${services.length} services`} kn={`ಎಲ್ಲಾ ${services.length} ಸೇವೆಗಳನ್ನು ನೋಡಿ`}/><ArrowRight size={18} aria-hidden="true"/></Link>
  <p className="fineprint">Prices are KagazFast’s service fee. Unless a price says otherwise, government charges and delivery are separate. You’ll know the full total before any work begins.</p>
  </div>
 </section>

 <section className="section container" aria-labelledby="how-title">
  <h2 id="how-title" className="section-title"><T en="How it works" kn="ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"/></h2>
  <ol className="journey">
   {steps.map(([Icon,en,kn,den,dkn],i)=><li key={en}>
    <span className={`journey-mark${Icon ? '' : ' journey-mark-plane'}`} aria-hidden="true">{Icon ? <Icon size={24}/> : <Image src="/images/plane.webp" alt="" width={302} height={240}/>}</span>
    <div className="journey-text">
     <h3><T en={en} kn={kn}/></h3>
     <p><T en={den} kn={dkn}/></p>
     {i === 1 && <p className="journey-note"><Link prefetch={false} href="/services/"><T en="Every service page lists the documents to keep ready" kn="ಪ್ರತಿ ಸೇವೆಯ ಪುಟದಲ್ಲಿ ಸಿದ್ಧವಾಗಿಡಬೇಕಾದ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಇದೆ"/><ArrowRight size={16} aria-hidden="true"/></Link></p>}
    </div>
   </li>)}
  </ol>
  <JourneyMotion/>
  {wa && <div className="journey-cta">
   <p><T en="Ready? Tell us what you need." kn="ಸಿದ್ಧರಿದ್ದೀರಾ? ನಿಮಗೆ ಏನು ಬೇಕು ಎಂದು ತಿಳಿಸಿ."/></p>
   <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20}/><T en="Start on WhatsApp" kn="ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರಂಭಿಸಿ"/></a>
  </div>}
 </section>

 <section className="band" aria-labelledby="why-title"><div className="container section">
  <div className="why-layout">
  <div className="why-lead">
  <h2 id="why-title" className="section-title"><T en="Why KagazFast" kn="ಕಾಗಜ್‌ಫಾಸ್ಟ್ ಏಕೆ"/></h2>
  {/* The doorstep handover, which used to be the hero photo on larger screens. */}
  <figure className="why-photo"><picture>
   <img src="/images/doorstep-768.webp" srcSet="/images/doorstep-480.webp 480w, /images/doorstep-768.webp 768w, /images/doorstep-1080.webp 1080w" sizes="(min-width: 1280px) 1200px, 100vw" width={1080} height={608} loading="lazy" decoding="async" alt="A KagazFast courier handing a document envelope to a customer at her front door"/></picture>
  </figure>
  </div>
  <ul className="reasons">
   {reasons.map(([Icon,title,text])=><li key={title}><span className="reason-icon" aria-hidden="true"><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div></li>)}
  </ul>
  <div className="independent"><Info size={20} aria-hidden="true"/><div><h3>Independent and private</h3><p>KagazFast is a private paperwork service with no link to any government department. We don’t issue certificates. The issuing office decides every application.</p></div></div>
  </div>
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
