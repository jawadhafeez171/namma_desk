import Link from 'next/link';
import { ArrowRight, ClipboardCheck, Info, LockKeyhole, MapPinned, MessageCircle, PackageCheck, ReceiptIndianRupee, Truck, UserRoundCheck, type LucideIcon } from 'lucide-react';
import { ContactButtons } from '@/components/contact';
import { Directory } from '@/components/directory';
import { HeroImage } from '@/components/hero-image';
import { Accordion } from '@/components/ui';
import { T } from '@/components/t';
export const metadata={alternates:{canonical:'/'},openGraph:{url:'/'}};

const trust: [LucideIcon, string, string][] = [
 [Truck, 'Doorstep delivery', 'ಮನೆ ಬಾಗಿಲಿಗೆ ವಿತರಣೆ'],
 [ReceiptIndianRupee, 'Transparent pricing', 'ಸ್ಪಷ್ಟ ದರಗಳು'],
 [UserRoundCheck, 'Personal assistance', 'ವೈಯಕ್ತಿಕ ಸಹಾಯ'],
];

const steps: [LucideIcon, string, string, string, string][] = [
 [MessageCircle, 'Contact us', 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ', 'Tell us which document or service you need.', 'ನಿಮಗೆ ಯಾವ ದಾಖಲೆ ಅಥವಾ ಸೇವೆ ಬೇಕು ಎಂದು ತಿಳಿಸಿ.'],
 [ClipboardCheck, 'Confirm your requirements', 'ಅಗತ್ಯಗಳನ್ನು ಖಚಿತಪಡಿಸಿ', 'Understand the required documents, process and applicable charges.', 'ಬೇಕಾದ ದಾಖಲೆಗಳು, ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಅನ್ವಯವಾಗುವ ಶುಲ್ಕಗಳನ್ನು ತಿಳಿಯಿರಿ.'],
 [PackageCheck, 'Receive assistance', 'ಸಹಾಯ ಪಡೆಯಿರಿ', 'We assist with the documentation process and doorstep delivery, where applicable.', 'ದಾಖಲೆ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಅನ್ವಯವಾದಲ್ಲಿ ಮನೆ ಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.'],
];

const reasons: [LucideIcon, string, string][] = [
 [ReceiptIndianRupee, 'Transparent pricing', 'Our fee is published for every service. Government charges and delivery are listed separately, before you decide.'],
 [UserRoundCheck, 'Personalised assistance', 'A real person works out which document you need and walks you through it.'],
 [Truck, 'Convenient doorstep delivery', 'Finished documents come to your door. Delivery is charged by area and confirmed first.'],
 [MapPinned, 'Focused on Bengaluru', 'We work only in Bengaluru, so we know how its paperwork runs.'],
 [LockKeyhole, 'Careful with your documents', 'We ask only for what your application needs, and never for passwords or OTPs.'],
];

const faqs: [string, string][] = [
 ['How much do your services cost?', 'Our fee is ₹600 for a standard rental agreement or a standard notarised affidavit, and ₹2,000 for help with any certificate. Delivery and any government charges are extra. You get the full total before any work begins.'],
 ['Which documents will I need?', 'It depends on the document and what it’s for. When you contact us, we share the current checklist for your case, so you only gather what’s needed.'],
 ['Do your prices include government charges?', 'No. Our price is only for our help. Official fees, stamp duty, notary or registration charges, where they apply, are separate, and so is delivery. We tell you each one before you decide.'],
 ['Do you deliver to my door?', 'Yes. We deliver finished rental agreements, affidavits and certificates to your door in Bengaluru. Delivery is charged by area, and we confirm the cost for your address before you go ahead.'],
 ['How long does it take?', 'Certificate timelines are set by the issuing office, so we can’t promise a date. We keep you updated as things move. For agreements and affidavits, we tell you what to expect once we know your requirements.'],
 ['How do you handle my personal documents?', 'We ask only for what your application needs. We never ask for passwords or OTPs, and this website doesn’t collect or store any documents.'],
 ['Is KagazFast a government office?', 'No. We are an independent, private service, not linked to any government department, and we do not issue certificates. We prepare your papers, help you apply and deliver the result to you.'],
];

export default function Home() {return <>
 <section className="hero">
  <div className="container hero-grid">
   <div className="hero-copy">
    <h1><T en="Your paperwork, made simple." kn="ನಿಮ್ಮ ದಾಖಲೆ ಕೆಲಸ, ಸುಲಭವಾಗಿ."/></h1>
    <p className="hero-lead"><T en="Agreements, affidavits and certificate assistance, from the comfort of your home." kn="ಒಪ್ಪಂದಗಳು, ಅಫಿಡವಿಟ್‌ಗಳು ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳಿಗೆ ಸಹಾಯ, ನಿಮ್ಮ ಮನೆಯಿಂದಲೇ."/></p>
    <ContactButtons className="hero-contact"/>
   </div>
   <HeroImage/>
   <ul className="trust" aria-label="Why people choose KagazFast">
    {trust.map(([Icon,en,kn])=><li key={en}><span className="trust-icon" aria-hidden="true"><Icon size={18}/></span><T en={en} kn={kn}/></li>)}
   </ul>
  </div>
 </section>

 <section id="services" className="container discover" aria-label="Find a service">
  <Directory home/>
 </section>

 <section className="section container" aria-labelledby="how-title">
  <h2 id="how-title" className="section-title"><T en="How it works" kn="ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"/></h2>
  <ol className="steps">
   {steps.map(([Icon,en,kn,den,dkn],i)=><li key={en}>
    <span className="step-icon" aria-hidden="true"><Icon size={20}/></span>
    <div><p className="step-no" aria-hidden="true">0{i+1}</p><h3><T en={en} kn={kn}/></h3><p><T en={den} kn={dkn}/></p></div>
   </li>)}
  </ol>
 </section>

 <section className="band" aria-labelledby="why-title"><div className="container section">
  <h2 id="why-title" className="section-title"><T en="Why KagazFast" kn="ಕಾಗಜ್‌ಫಾಸ್ಟ್ ಏಕೆ"/></h2>
  <ul className="reasons">
   {reasons.map(([Icon,title,text])=><li key={title}><span className="reason-icon" aria-hidden="true"><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div></li>)}
   <li className="independent"><Info size={20} aria-hidden="true"/><div><h3>Independent and private</h3><p>KagazFast is an independent private documentation assistance service. We are not affiliated with any government department and don’t issue certificates; the issuing office decides every application.</p></div></li>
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
