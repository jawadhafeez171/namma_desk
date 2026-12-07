'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';

// The homepage hero's quote slip: the paper record of what NammaDesk agrees with a customer before work starts.
// Tapping a document type "reprints" the slip with that document's fee and costs.
const slips = [
 { id: 'rent', tab: 'Rent agreement', document: 'Standard rental agreement', fee: '₹600', other: 'Stamp duty, if any, agreed with you first' },
 { id: 'affidavit', tab: 'Affidavit', document: 'Standard notarised affidavit', fee: '₹600', other: 'Notary charges, if any, agreed with you first' },
 { id: 'certificate', tab: 'Certificate', document: 'Income, caste, OBC, birth or other certificate', fee: '₹1,500', other: 'Government fee, if any, shown separately' },
];

export function QuoteSlip() {
 const [active, setActive] = useState(slips[0]);
 return <div className="quote-slip">
  <div className="slip-main">
   <div className="slip-head"><span>Your quote</span><span>NammaDesk.in</span></div>
   <div className="slip-tabs" role="group" aria-label="Show the quote for">
    {slips.map(slip => <button key={slip.id} type="button" aria-pressed={slip.id === active.id} onClick={() => setActive(slip)}>{slip.tab}</button>)}
   </div>
   <dl className="slip-rows" key={active.id} aria-live="polite">
    <div><dt>Document</dt><dd>{active.document}</dd></div>
    <div className="slip-fee"><dt>Our fee</dt><dd>{active.fee}</dd></div>
    <div><dt>Delivery</dt><dd>To your door in Bangalore, priced by area</dd></div>
    <div><dt>Other costs</dt><dd>{active.other}</dd></div>
   </dl>
  </div>
  <div className="slip-stub"><Check size={18} aria-hidden="true"/>Full cost agreed before we start</div>
 </div>;
}
