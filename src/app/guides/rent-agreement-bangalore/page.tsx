import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarClock, Check, ChevronDown, Landmark, ReceiptIndianRupee, Stamp, type LucideIcon } from 'lucide-react';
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

const sections: [string, string][] = [
 ['what', 'What a rent agreement is'],
 ['include', 'What to include'],
 ['stamp', 'E-stamp paper and stamp duty'],
 ['notary', 'Notarisation or registration'],
 ['documents', 'Documents to keep ready'],
 ['steps', 'Step by step'],
 ['cost', 'What it costs'],
 ['faq', 'Questions people ask'],
];

const glance: [LucideIcon, string, string][] = [
 [CalendarClock, 'Under a year', 'No registration needed. Most Bangalore rentals use 11 months.'],
 [Landmark, 'A year or longer', 'Must be registered at the Sub-Registrar’s office.'],
 [Stamp, 'Stamp duty', 'Depends on the rent, deposit and term, under the Karnataka Stamp Act.'],
 [ReceiptIndianRupee, 'Our fee', '₹999 for a rental agreement, ₹1,500 for a lease.'],
];

const include = [
 'Full names and addresses of the owner and every tenant',
 'The full address of the property, and whether it’s furnished',
 'Monthly rent, the date it’s due, and how it’s paid',
 'Security deposit, and when and how it’s returned',
 'Start date and term, such as 11 months',
 'Notice period for either side, and any lock-in period',
 'Any yearly rent increase',
 'Who pays maintenance, electricity, water and other charges',
 'What the property may be used for, such as residence only',
 'A list of fittings and furniture, if any',
 'Signatures of the owner, the tenants and two witnesses',
];

const documents = [
 'ID proof of the owner and every tenant, such as Aadhaar, PAN or passport',
 'The property address, and the owner’s current address if different',
 'The rent, deposit, term and any special conditions you’ve agreed',
 'Names and addresses of two witnesses',
 'For a registered lease: proof that the owner owns the property, and passport photos',
];

const steps: [string, string][] = [
 ['Agree the terms', 'Owner and tenant agree the rent, deposit, term and conditions.'],
 ['Check if it needs registration', 'Usually yes for a term of a year or longer.'],
 ['Prepare the draft', 'Every term written clearly, with both parties’ details.'],
 ['Buy e-stamp paper', 'For the right stamp duty on your rent, deposit and term.'],
 ['Sign with two witnesses', 'Print the agreement, check it, and sign.'],
 ['Notarise or register', 'Notarise it, or register it at the Sub-Registrar’s office where required.'],
 ['Keep a copy each', 'The owner and the tenant each keep a signed copy.'],
];

const costs: [string, string][] = [
 ['Stamp duty', 'Depends on the rent, deposit and term'],
 ['Notary charges', 'If you get the agreement notarised'],
 ['Registration fee', 'For registered leases, paid at the Sub-Registrar’s office'],
 ['Delivery', 'Charged by area, quoted for your address'],
 ['KagazFast fee', '₹999 rental agreement · ₹1,500 lease agreement'],
];

const Checks = ({ items }: { items: string[] }) => <ul className="check-list guide-checks">{items.map(i => <li key={i}><Check size={18} aria-hidden="true"/><span>{i}</span></li>)}</ul>;
const Toc = () => <ol>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>;
const H2 = ({ id, n }: { id: string; n: number }) => <h2 id={id}><span className="guide-n" aria-hidden="true">{n}</span>{sections[n - 1][1]}</h2>;

export default function RentAgreementGuide() {
 return <div className="container page guide-page">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
  <PageHeading title="Rent agreement in Bangalore" crumbs={[{ href: '/guides/', label: 'Guides' }]} place>
   A plain guide for owners and tenants: what goes in the agreement, stamp duty, notarisation, registration and cost.
  </PageHeading>

  <div className="guide-layout">
   <article className="guide-article">
    <p className="guide-meta">Last updated <time dateTime={updated}>2 January 2027</time> · 5 min read</p>

    <section className="guide-glance" aria-labelledby="glance-title">
     <h2 id="glance-title" className="sr-only">At a glance</h2>
     <ul>{glance.map(([Icon, t, d]) => <li key={t}><span className="svc-icon" aria-hidden="true"><Icon strokeWidth={1.9}/></span><div><p className="glance-title">{t}</p><p>{d}</p></div></li>)}</ul>
    </section>

    <details className="guide-toc-mobile">
     <summary>On this page<ChevronDown size={18} aria-hidden="true"/></summary>
     <Toc/>
    </details>

    <section className="guide-section">
     <H2 id="what" n={1}/>
     <p>A rent agreement is a written contract between a property owner and a tenant. It records who is renting what, for how long, at what rent and deposit, and on what conditions. Banks, employers, schools and passport and Aadhaar address updates often ask for one as proof of address.</p>
     <p>Most residential rentals in Bangalore use an agreement of 11 months. An agreement for less than a year doesn’t have to be registered, so it’s quicker and cheaper to set up. Longer leases, and many commercial ones, must be registered.</p>
    </section>

    <section className="guide-section">
     <H2 id="include" n={2}/>
     <Checks items={include}/>
    </section>

    <section className="guide-section">
     <H2 id="stamp" n={3}/>
     <p>In Karnataka, a rent agreement must be printed on, or carry, e-stamp paper of the right value. E-stamp paper is issued through authorised e-stamping centres. The stamp duty depends on the rent, the deposit and the length of the agreement, under the Karnataka Stamp Act.</p>
     <p className="guide-callout">Paying too little stamp duty can make the agreement hard to rely on later, for example as evidence in a dispute. We work out the exact amount for your agreement before you buy the e-stamp paper.</p>
    </section>

    <section className="guide-section">
     <H2 id="notary" n={4}/>
     <div className="table-scroll">
      <table className="guide-table">
       <thead><tr><th scope="col"><span className="sr-only">Question</span></th><th scope="col">Notarised agreement</th><th scope="col">Registered agreement</th></tr></thead>
       <tbody>
        <tr><th scope="row">Typical term</th><td data-label="Notarised">Under a year, often 11 months</td><td data-label="Registered">A year or longer</td></tr>
        <tr><th scope="row">Required by law?</th><td data-label="Notarised">No, but often asked for</td><td data-label="Registered">Yes, for a year or longer</td></tr>
        <tr><th scope="row">Where it’s done</th><td data-label="Notarised">Before an authorised notary</td><td data-label="Registered">At the Sub-Registrar’s office</td></tr>
        <tr><th scope="row">Who attends</th><td data-label="Notarised">The people signing, where the notary needs them</td><td data-label="Registered">Owner and tenant, or people authorised for them, with two witnesses</td></tr>
        <tr><th scope="row">Extra cost</th><td data-label="Notarised">Notary charges</td><td data-label="Registered">Registration fee, on top of stamp duty</td></tr>
       </tbody>
      </table>
     </div>
     <p>Notarisation confirms who signed the agreement. Where registration is required, a notarised agreement doesn’t replace it. KagazFast is not a notary; we arrange the notary step where you need it. If you’re not sure which you need, ask us before you sign anything.</p>
     <p><a href="https://igr.karnataka.gov.in/" target="_blank" rel="noopener noreferrer">Karnataka Department of Stamps and Registration</a></p>
    </section>

    <section className="guide-section">
     <H2 id="documents" n={5}/>
     <Checks items={documents}/>
    </section>

    <section className="guide-section">
     <H2 id="steps" n={6}/>
     <ol className="num-steps guide-steps">{steps.map(([t, d], i) => <li key={t}><span className="num" aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
    </section>

    <section className="guide-section">
     <H2 id="cost" n={7}/>
     <p>The total has up to five parts. You know every figure before we start.</p>
     <div className="price-card guide-costs"><dl className="price-rows">{costs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
     <p>We quote registered and commercial leases for your case. See the <Link prefetch={false} href="/services/rental-agreement/">rental and lease agreement service</Link> for what’s included.</p>
    </section>

    <section className="guide-section">
     <H2 id="faq" n={8}/>
     <div className="guide-faq"><Accordion items={faqs.map(([q, a]) => ({ q, a: <p>{a}</p> }))}/></div>
    </section>

    <div className="notice guide-notice">This guide is general information to help you prepare, not legal advice. Rules and rates change, so confirm the current requirements for your agreement.</div>

    <div className="guide-cta">
     <h2>Want us to prepare your agreement?</h2>
     <p>Call or WhatsApp us with the rent, deposit and term. We’ll tell you the stamp duty, the steps and the full cost.</p>
     <ContactButtons service={rental}/>
    </div>
   </article>

   <aside className="guide-aside" aria-label="On this page and contact">
    <nav className="guide-toc" aria-label="On this page"><p>On this page</p><Toc/></nav>
    <div className="aside-card">
     <p className="aside-title">Rental or lease agreement</p>
     <p className="guide-aside-price"><span className="tabular">₹999</span> rental · <span className="tabular">₹1,500</span> lease</p>
     <p className="aside-text">Stamp duty, notary and delivery extra. You know the full total first.</p>
     <ContactButtons service={rental} number/>
    </div>
   </aside>
  </div>
 </div>;
}
