import type { Metadata } from 'next';
import Link from 'next/link';
import { Accordion, PageHeading } from '@/components/ui';
import { ContactButtons } from '@/components/contact';
import { services, shareImage } from '@/lib/services';

const rental = services.find(s => s.slug === 'rental-agreement');

const path = '/guides/rent-agreement-bangalore/';
const url = `https://www.kagazfast.com${path}`;
const title = 'Rent agreement in Bangalore: a step-by-step guide';
const description = 'How a rent agreement works in Bangalore: what to include, e-stamp paper and stamp duty, notarisation, when registration is required, the documents you need, and what it costs.';
const updated = '2027-01-02';

export const metadata: Metadata = {
 title: 'Rent Agreement in Bangalore: Stamp Duty, Notary & Registration Guide',
 description,
 alternates: { canonical: path },
 openGraph: { type: 'article', title, description, url: path, images: [shareImage] },
};

const faqs: [string, string][] = [
 ['Is an 11-month rent agreement legal in Bangalore?', 'Yes. An agreement for less than a year doesn’t have to be registered, which is why many Bangalore rentals use an 11-month term. It still has to be on correctly stamped paper, and both the owner and the tenant sign it.'],
 ['Does my rent agreement need to be registered?', 'A lease for a year or longer must be registered at the Sub-Registrar’s office. An agreement for less than a year usually doesn’t need registration, though you can still choose to register it.'],
 ['Can notarisation replace registration?', 'No. Notarisation confirms who signed the agreement. Where registration is required, a notarised agreement doesn’t replace it.'],
 ['How much stamp duty do I pay?', 'Stamp duty in Karnataka depends on the rent, the deposit and the length of the agreement. We work out the exact amount for your agreement before you buy the e-stamp paper.'],
 ['What’s the difference between a rental agreement and a lease agreement?', 'People often use the words for the same thing. In practice, “rental agreement” usually means a shorter residential arrangement, often 11 months, and “lease” a longer or commercial one, which is more likely to need registration.'],
 ['How much does KagazFast charge?', 'A rental agreement is ₹999 and a lease agreement ₹1,500. We quote registered and commercial leases for your case. Stamp duty, notary, registration and delivery are extra where they apply, and you know the full total before we start.'],
];

const schema = [
 { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, url, mainEntityOfPage: url, image: `https://www.kagazfast.com${shareImage.url}`, datePublished: updated, dateModified: updated, inLanguage: 'en-IN', author: { '@type': 'Organization', name: 'KagazFast', url: 'https://www.kagazfast.com/' }, publisher: { '@id': 'https://www.kagazfast.com/#business' }, about: { '@type': 'Thing', name: 'Rent agreement in Bangalore' } },
 { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kagazfast.com/' },
  { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.kagazfast.com/guides/' },
  { '@type': 'ListItem', position: 3, name: 'Rent agreement in Bangalore', item: url },
 ] },
];

export default function RentAgreementGuide() {
 return <div className="container page">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
  <PageHeading title="Rent agreement in Bangalore" crumbs={[{ href: '/guides/', label: 'Guides' }]} place>
   A plain guide for owners and tenants: what goes in the agreement, stamp duty, notarisation, registration and cost.
  </PageHeading>
  <article className="prose guide-article">
   <p className="policy-updated">Last updated: <time dateTime={updated}>2 January 2027</time></p>

   <nav className="guide-toc" aria-label="On this page">
    <p>On this page</p>
    <ol>
     <li><a href="#what">What a rent agreement is</a></li>
     <li><a href="#include">What to include</a></li>
     <li><a href="#stamp">E-stamp paper and stamp duty</a></li>
     <li><a href="#notary">Notarisation</a></li>
     <li><a href="#register">When registration is required</a></li>
     <li><a href="#documents">Documents to keep ready</a></li>
     <li><a href="#steps">Step by step</a></li>
     <li><a href="#cost">What it costs</a></li>
     <li><a href="#faq">Questions people ask</a></li>
    </ol>
   </nav>

   <h2 id="what">What a rent agreement is</h2>
   <p>A rent agreement is a written contract between a property owner and a tenant. It records who is renting what, for how long, at what rent and deposit, and on what conditions. Banks, employers, schools and passport and Aadhaar address updates often ask for one as proof of address.</p>
   <p>Most residential rentals in Bangalore use an agreement of 11 months. An agreement for less than a year doesn’t have to be registered, so it’s quicker and cheaper to set up. Longer leases, and many commercial ones, must be registered.</p>

   <h2 id="include">What to include</h2>
   <ul>
    <li>Full names and addresses of the owner and every tenant</li>
    <li>The full address of the property, and whether it’s furnished</li>
    <li>Monthly rent, the date it’s due, and how it’s paid</li>
    <li>Security deposit, and when and how it’s returned</li>
    <li>Start date and term, such as 11 months</li>
    <li>Notice period for either side to end the agreement, and any lock-in period</li>
    <li>Any yearly rent increase</li>
    <li>Who pays maintenance, electricity, water and other charges</li>
    <li>What the property may be used for, such as residence only</li>
    <li>A list of fittings and furniture, if any</li>
    <li>Signatures of the owner, the tenants and two witnesses</li>
   </ul>

   <h2 id="stamp">E-stamp paper and stamp duty</h2>
   <p>In Karnataka, a rent agreement must be printed on, or carry, e-stamp paper of the right value. E-stamp paper is issued through authorised e-stamping centres. The stamp duty depends on the rent, the deposit and the length of the agreement, under the Karnataka Stamp Act.</p>
   <p>Paying too little stamp duty can make the agreement hard to rely on later, for example as evidence in a dispute. We work out the exact amount for your agreement before you buy the e-stamp paper.</p>

   <h2 id="notary">Notarisation</h2>
   <p>Many 11-month agreements are notarised: a notary confirms the identity of the people signing and adds their seal. It’s common and often asked for, but it’s not legally required for every agreement. Only an authorised notary can notarise a document, and the people signing may need to be present. KagazFast is not a notary; we arrange the notary step where you need it.</p>

   <h2 id="register">When registration is required</h2>
   <p>Under the Registration Act, a lease for a year or longer must be registered at the Sub-Registrar’s office that covers the property. The owner and tenant, or people authorised to act for them, usually attend with two witnesses, and registration fees are paid on top of stamp duty.</p>
   <p>Where registration is required, a notarised agreement doesn’t replace it. If you’re not sure which you need, ask us before you sign anything.</p>
   <p><a href="https://igr.karnataka.gov.in/" target="_blank" rel="noopener noreferrer">Karnataka Department of Stamps and Registration</a></p>

   <h2 id="documents">Documents to keep ready</h2>
   <ul>
    <li>ID proof of the owner and every tenant, such as Aadhaar, PAN or passport</li>
    <li>The property address, and the owner’s current address if different</li>
    <li>The rent, deposit, term and any special conditions you’ve agreed</li>
    <li>Names and addresses of two witnesses</li>
    <li>For a registered lease, proof that the owner owns the property, and passport photos</li>
   </ul>

   <h2 id="steps">Step by step</h2>
   <ol>
    <li>Agree the rent, deposit, term and conditions between owner and tenant.</li>
    <li>Decide whether the agreement needs registration: usually yes for a year or longer.</li>
    <li>Get the draft prepared with every term written clearly.</li>
    <li>Buy e-stamp paper for the right stamp duty.</li>
    <li>Print the agreement, check it, and sign it with two witnesses.</li>
    <li>Get it notarised, or registered at the Sub-Registrar’s office where required.</li>
    <li>Keep a signed copy each: owner and tenant.</li>
   </ol>

   <h2 id="cost">What it costs</h2>
   <p>The total has up to four parts: stamp duty, any notary or registration charges, delivery, and the fee for preparing the agreement. With KagazFast, our fee is ₹999 for a rental agreement and ₹1,500 for a lease agreement. We quote registered and commercial leases for your case. See the <Link prefetch={false} href="/services/rental-agreement/">rental and lease agreement service</Link> for what’s included.</p>

   <h2 id="faq">Questions people ask</h2>
   <div className="guide-faq"><Accordion items={faqs.map(([q, a]) => ({ q, a: <p>{a}</p> }))}/></div>

   <div className="notice">This guide is general information to help you prepare, not legal advice. Rules and rates change, so confirm the current requirements for your agreement.</div>

   <div className="page-cta guide-cta">
    <h2>Want us to prepare your agreement?</h2>
    <p>Call or WhatsApp us with the rent, deposit and term. We’ll tell you the stamp duty, the steps and the full cost.</p>
    <ContactButtons service={rental}/>
   </div>
  </article>
 </div>;
}
