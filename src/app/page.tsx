import Link from 'next/link';
import { HandCoins, HeartHandshake, House, MapPin, MessageCircle, ClipboardList, Truck, Plus, FileCheck2 } from 'lucide-react';
import { ContactActions, LocationTag, Tick } from '@/components/ui';
import { RentalPhoto } from '@/components/service-imagery';
import { QuoteSlip } from '@/components/quote-slip';
import { Directory } from '@/components/directory';
export const metadata={alternates:{canonical:'/'},openGraph:{url:'/'}};

const faqs=[
 ['Do you deliver to my door?','Yes. We deliver finished rent agreements, affidavits and certificates to your door in Bangalore. Delivery is charged by area, and we’ll tell you the cost for your address before you go ahead.'],
 ['Is NammaDesk a government office?','No. We are an independent, private service. We are not linked to any government department and we do not issue certificates. We prepare your papers, help you apply and deliver the result to you.'],
 ['Do your prices include government fees?','No. Our price is only for our help. Any official fees are separate, and so is delivery. We will tell you the full cost before you decide.'],
 ['Can you promise approval or a date?','No. The government office decides on certificates and how long they take. We help you prepare properly and keep you informed.'],
 ['Can I do everything from home?','Mostly, yes: we deliver to your door. Some steps, like signing, identity checks or seeing a notary, may still need you in person. We will tell you upfront what applies to you.']
];

// The NammaDesk document that rides the gold thread in How it works (see globals.css). Decorative only.
const Courier=()=><span className="step-courier" aria-hidden="true"><svg viewBox="0 0 48 56" width="32" height="37"><path d="M12 4H26L42 20V46Q42 52 36 52H12Q6 52 6 46V10Q6 4 12 4Z" fill="#fff" stroke="var(--navy)" strokeWidth="4.5" strokeLinejoin="round"/><path d="M24 4V15.5Q24 22 30.5 22H42L24 4Z" fill="var(--gold)"/><path d="M13.5 30H34.5M13.5 39H28" stroke="var(--blue)" strokeWidth="4.5" strokeLinecap="round"/></svg></span>;

export default function Home() {return <>
 <section className="hero"><div className="container hero-grid">
  <div className="hero-copy">
   <LocationTag/>
   <h1>Rent agreements, affidavits &amp; certificates, delivered in Bangalore</h1>
   <p className="hero-description">We prepare rent agreements and notarised affidavits, help you apply for income, caste, OBC, birth and other certificates, and deliver the papers to your door in Bangalore (Bengaluru).</p>
   <div className="hero-actions"><Link prefetch={false} className="button primary" href="#find-service">See services & prices</Link><ContactActions compact/></div>
   <div className="hero-trust"><Tick>Hassle-free doorstep delivery</Tick><Tick>Full cost agreed before we start</Tick><Tick>Private service, not a government office</Tick></div>
   <p className="hero-fee-note">Our fee is for our help. Delivery and government fees, if any, are separate.</p>
  </div>
  <QuoteSlip/>
 </div></section>

 <div className="trust-strip"><div className="container"><span><Truck/>Doorstep delivery in Bangalore</span><span><HandCoins/>Full cost before we begin</span><span><HeartHandshake/>Talk to a real person</span><span lang="kn">ನಮ್ಮ ಊರು. ನಮ್ಮ ಡೆಸ್ಕ್.</span></div></div>

 <section id="find-service" className="section container">
  <div className="section-heading"><div><h2>What we deliver to your door</h2></div><p>Pick a document to see what we do, what you’ll need and what it costs.</p></div>
  <Directory home/>
 </section>

 <section className="doorstep-section"><div className="container doorstep-grid">
  <div className="doorstep-copy">
   <h2>One clear fee, and the papers come to your door.</h2>
   <p>Our fee covers preparing your papers and helping you through the process. We bring the finished document to you, and tell you the total, including delivery, before you go ahead.</p>
   <ContactActions service="doorstep delivery of my documents" compact/>
   <p className="delivery-note">Signing and notary steps may still need you in person, and we’ll confirm delivery for your address.</p>
  </div>
  <div className="doorstep-media">
   <div className="doorstep-prices">
    <div><span className="price-icon"><House/></span><div><h3>Rental agreement</h3><span>Our fee</span></div><strong>₹600<small>+ delivery</small></strong></div>
    <div><span className="price-icon"><ClipboardList/></span><div><h3>Standard notarised affidavit</h3><span>Our fee</span></div><strong>₹600<small>+ delivery</small></strong></div>
    <div><span className="price-icon"><FileCheck2/></span><div><h3>Certificates</h3><span>Every certificate, our fee</span></div><strong>₹1,500<small>+ delivery</small></strong></div>
    <p><Truck size={18}/> Delivery cost depends on where you are.</p>
   </div>
   <RentalPhoto/>
  </div>
 </div></section>

 <section className="section container">
  <div className="section-heading"><div><h2>How it works</h2></div><Link prefetch={false} href="/guides/" className="text-link">What to prepare before you call</Link></div>
  <ol className="steps-grid" aria-label="How it works, in three steps">
   <li><span className="step-icon"><MessageCircle/></span><h3>Say hello</h3><p>Call or WhatsApp us. Tell us which document you need, what it’s for, and your area in Bangalore.</p><Courier/></li>
   <li><span className="step-icon"><ClipboardList/></span><h3>We explain everything</h3><p>What papers you’ll need, what the process looks like, and the full cost, including delivery.</p><Courier/></li>
   <li><span className="step-icon"><Truck/></span><h3>Delivered to your door</h3><p>We prepare your papers and help you apply, then bring the finished document to you. You only step out for what needs you in person.</p></li>
  </ol>
 </section>

 <section className="local-section"><div className="container local-grid">
  <div><LocationTag/><h2>Right here in Bangalore</h2><p>We only work in Bangalore (Bengaluru). Tell us your area and pincode, and we’ll confirm delivery to your address.</p><Link prefetch={false} href="/areas/" className="text-link">Areas we cover</Link></div>
  <div className="local-art" aria-hidden="true"><div className="city-sun"/><div className="city-buildings"><i/><i/><i/><i/><i/><i/><i/></div><div className="city-label"><MapPin size={22}/><span>Bengaluru<small>ನಮ್ಮ ಬೆಂಗಳೂರು</small></span></div></div>
 </div></section>

 <section className="section container faq-section">
  <div><h2>Questions people ask us</h2><p>Straight answers before you get in touch.</p></div>
  <div className="faqs">{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
 </section>

 <section className="container bottom-cta">
  <div><h2>Not sure where to start? Just tell us what it’s for.</h2><p>Many people aren’t sure which certificate they need. Send us a message and we’ll help you work it out, then deliver it to your door.</p></div>
  <ContactActions compact/>
 </section>
</>;}
