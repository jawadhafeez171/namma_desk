// Presentation and discovery data layered over the service catalogue in services.ts.
// services.ts stays the source of truth for names, Kannada names, prices, slugs and notes; nothing here changes them.
import { services, type Service } from './services';

export type Group = 'Certificates' | 'Agreements' | 'Affidavits' | 'Applications';
export type Purpose = 'Education' | 'Employment' | 'Housing' | 'Family';
export type Tone = 'blue' | 'green' | 'amber' | 'violet' | 'rose' | 'teal' | 'orange' | 'slate';

type Extra = {
 tone: Tone;
 purposes: Purpose[];
 /** Other names, spellings and misspellings people search with, in English, Kannada and transliteration. */
 aliases: string;
 /** How the service reads inside "I need assistance with …". */
 enquiry: string;
 /** What to keep ready before contacting us. The exact checklist is always confirmed per case. */
 documents?: string[];
 /** Distinct requests within one service, each with its own price (when fixed) and documents. Shown on the service page. */
 options?: Option[];
};
export type Option = { name: string; price?: string; /** Charges on top of the price, or how they are settled. */ extra?: string; /** How the request is made, when it differs from the usual application. */ route?: string; documents: string | string[] };

const rentalDocuments = ['Owner and tenant names and addresses', 'The property address', 'Rent, deposit, term and any special conditions', 'ID proof of the owner and the tenant'];
const certificateDocuments = ['Your ID proof, such as Aadhaar', 'Proof of your Bengaluru address', 'The letter, notice or form that asks for this certificate, if you have one'];

const extras: Record<string, Extra> = {
 'income-certificate': { tone: 'green', purposes: ['Education', 'Employment'], enquiry: 'an income certificate', aliases: 'income incom aadaya adaya aay salary earnings proof of income certifcate certficate ಆದಾಯ ಆದಾಯದ ವರಮಾನ', documents: ['Your ID proof, such as Aadhaar', 'Proof of your Bengaluru address', 'Details of your household income, such as salary slips', 'The letter or form that asks for this certificate, if you have one'] },
 'obc-certificate': { tone: 'violet', purposes: ['Education', 'Employment'], enquiry: 'an OBC certificate', aliases: 'obc o.b.c other backward class classes backward caste category ಹಿಂದುಳಿದ ವರ್ಗ' },
 'birth-certificate': { tone: 'rose', purposes: ['Family', 'Education'], enquiry: 'a birth certificate', aliases: 'birth brith janana janan dob date of birth newborn baby child late registration correction ಜನನ ಹುಟ್ಟಿದ ದಿನಾಂಕ ಮಗು', options: [
  { name: 'Existing certificate copy', price: '₹2,000 with doorstep delivery', documents: 'Existing certificate copy or birth registration number, if available.' },
  { name: 'Digital birth certificate', price: '₹2,000', documents: 'Birth registration number or existing certificate copy, if available, and the mobile number or email to receive the digital copy.' },
  { name: 'New registration', route: 'Through a court order', price: 'From ₹6,500', documents: 'Hospital birth report or registration acknowledgement, discharge summary, and parents’ ID and address details. For a home birth, keep the birth report and any available health worker’s record.' },
  { name: 'Name addition', route: 'Through a court order', price: 'From ₹6,500', documents: 'Existing birth certificate, applicant’s ID, and proof of the child’s name, such as a hospital or school record, Aadhaar or passport.' },
  { name: 'Name correction', route: 'Through a court order', price: 'From ₹6,500', documents: 'Existing birth certificate, applicant’s ID, and proof of the correct name, such as a hospital or school record, Aadhaar or passport. Substantive corrections may require a declaration from two people with firsthand knowledge.' },
  { name: 'Parents’ name correction', route: 'Through a court order', price: 'From ₹6,500', documents: 'Existing birth certificate and the parent’s ID showing the correct name. Substantive corrections may require a declaration from two people with firsthand knowledge.' },
  { name: 'Delayed registration', route: 'Through a court order', price: 'From ₹6,500', documents: 'Any record of the birth, such as a hospital or school record, parents’ ID and address details, and a non-availability certificate from the registrar if you have one.' },
 ] },
 'death-certificate': { tone: 'slate', purposes: ['Family'], enquiry: 'a death certificate', aliases: 'death deth dead deceased demise passed away expired late registration correction marana mrutyu ಮರಣ ಸಾವು ಮೃತ ನಿಧನ', options: [
  { name: 'Existing certificate copy', price: '₹3,000 including delivery', documents: 'Existing certificate copy or registration number, and the date and place of death.' },
  { name: 'New registration', price: '₹5,000 including delivery', extra: 'Within 3 months of the death', documents: 'Form 4 from the doctor (medical certificate of cause of death), or Form 4A for a death at home, hospital record if any, the deceased person’s ID, and your ID and how you are related.' },
  { name: 'Delayed registration', route: 'Through a court order', price: '₹15,000 including delivery', documents: ['Form 4 from the doctor or other proof of the death, a non-availability certificate from the registrar if you have one, the deceased person’s ID, and your ID and how you are related.', 'Includes: the two newspaper publications the process needs.'] },
  { name: 'Name correction', price: '₹15,000 including delivery', documents: 'Existing death certificate, proof of the correct name such as Aadhaar, voter ID or passport, and your ID.' },
  { name: 'Other details correction', price: '₹15,000 including delivery', documents: 'Existing death certificate and proof of the correct detail, such as date or place of death, or a parent’s or spouse’s name, and your ID.' },
 ] },
 'notarised-affidavit': { tone: 'amber', purposes: ['Employment', 'Housing', 'Family'], enquiry: 'a standard notarised affidavit', aliases: 'affidavit afidavit affadavit affidavid afidavid notary notery notory notarized notarised sworn statement self declaration undertaking stamp paper ಅಫಿಡವಿಟ್ ನೋಟರಿ ಪ್ರಮಾಣ ಪತ್ರ', documents: ['What the affidavit is for', 'The facts or wording it needs to include', 'ID proof of the person making it'] },
 'rental-agreement': { tone: 'blue', purposes: ['Housing'], enquiry: 'a rental agreement', aliases: 'rent rental rentel agreement agrement aggrement lease leave and licence license tenancy tenant owner landlord house flat pg karar ಬಾಡಿಗೆ ಕರಾರು ಲೀಸ್ ಮನೆ', documents: rentalDocuments, options: [
  { name: 'Rental agreement', price: '₹999', extra: 'Plus stamp duty, notary and delivery, if required', documents: rentalDocuments },
  { name: 'Lease agreement', price: '₹1,500', extra: 'Plus stamp duty and other applicable charges', documents: rentalDocuments },
  { name: 'Registered lease agreement', extra: 'Plus registration charges', documents: rentalDocuments },
  { name: 'Commercial lease agreement', extra: 'Other charges confirmed for your case', documents: rentalDocuments },
 ] },
 'minority-certificate': { tone: 'teal', purposes: ['Education', 'Employment'], enquiry: 'a minority certificate', aliases: 'minority minorty alpasankhyata religious community ಅಲ್ಪಸಂಖ್ಯಾತ' },
 'caste-certificate': { tone: 'violet', purposes: ['Education', 'Employment'], enquiry: 'a caste certificate', aliases: 'caste cast jati jaati community sc st scheduled ಜಾತಿ' },
 'domicile-certificate': { tone: 'orange', purposes: ['Education', 'Employment'], enquiry: 'a domicile certificate', aliases: 'domicile domicle domicial native nativity state resident ಡೊಮಿಸೈಲ್ ನಿವಾಸಿ' },
 'residence-certificate': { tone: 'teal', purposes: ['Education', 'Employment', 'Housing'], enquiry: 'a residence certificate', aliases: 'residence residency residential address proof vasa vasasthala nivasa ವಾಸ ವಾಸಸ್ಥಳ ನಿವಾಸ' },
 'caste-certificate-civil-contractors': { tone: 'slate', purposes: ['Employment'], enquiry: 'a caste certificate for civil contractors', aliases: 'civil contractor contracter tender pwd registration class ಗುತ್ತಿಗೆದಾರ ಟೆಂಡರ್', documents: ['The tender or registration requirement that asks for it', 'Your ID proof, such as Aadhaar', 'Proof of your address'] },
 'marriage-certificate': { tone: 'rose', purposes: ['Family'], enquiry: 'a marriage certificate', aliases: 'marriage marrige mariage wedding vivaha maduve registration spouse husband wife ವಿವಾಹ ಮದುವೆ', documents: ['Details of the marriage and both partners', 'ID and address proof of both partners', 'Witness details, if registration needs them'] },
 'ews-certificate': { tone: 'green', purposes: ['Education', 'Employment'], enquiry: 'an EWS certificate', aliases: 'ews e.w.s economically weaker section sections quota income and asset ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ' },
 'non-creamy-layer-certificate': { tone: 'orange', purposes: ['Education', 'Employment'], enquiry: 'a non-creamy-layer certificate', aliases: 'ncl non creamy noncreamy layer creamylayer obc ನಾನ್ ಕ್ರೀಮಿ' },
 'family-tree-attestation': { tone: 'amber', purposes: ['Family'], enquiry: 'a family tree attestation', aliases: 'family tree vamshavruksha vamshavriksha vamsha vruksha vamsavruksha genealogy ವಂಶವೃಕ್ಷ ವಂಶ ವೃಕ್ಷ ಕುಟುಂಬ', documents: ['Details of the family members to include', 'ID proof of the applicant', 'What the document will be used for'] },
 'surviving-family-members-certificate': { tone: 'slate', purposes: ['Family'], enquiry: 'a surviving family members certificate', aliases: 'surviving survivor family members legal heir heirship death pension ಮೃತರ ಕುಟುಂಬ ವಾರಸುದಾರ', documents: ['Details of the deceased and the surviving family members', 'ID proof of the applicant', 'What the certificate will be used for'] },
 'succession-certificate': { tone: 'slate', purposes: ['Family'], enquiry: 'a succession certificate', aliases: 'succession sucession succesion certificate legal heir heirship inheritance bank deposit shares claim deceased court civil court ಉತ್ತರಾಧಿಕಾರ ವಾರಸುದಾರ', documents: ['Death certificate of the deceased person', 'Details of the legal heirs and how each is related', 'Details of the debts and securities to claim, such as bank accounts, deposits or shares', 'ID and address proof of the person applying'] },
 'passport-application': { tone: 'blue', purposes: ['Employment', 'Family'], enquiry: 'a passport application', aliases: 'passport pasport passprt new passport renewal reissue tatkal passport seva psk travel abroad ಪಾಸ್‌ಪೋರ್ಟ್ ಪಾಸ್ಪೋರ್ಟ್', documents: ['Proof of date of birth, such as a birth certificate', 'Proof of your current address, such as Aadhaar', 'Your old passport, if you are renewing', 'Any other ID, such as PAN or voter ID'] },
 'hajj-application': { tone: 'teal', purposes: ['Family'], enquiry: 'a Hajj application', aliases: 'hajj haj hajj committee pilgrimage makkah mecca umrah ಹಜ್', documents: ['A valid passport for each applicant', 'Proof of address, such as Aadhaar', 'Passport-size photos', 'Details of everyone applying together'] },
};

export const groupOf = (s: Service): Group => s.icon === 'application' ? 'Applications' : s.icon === 'rental' ? 'Agreements' : s.icon === 'affidavit' ? 'Affidavits' : 'Certificates';
export const extraOf = (s: Service) => extras[s.slug];
export const optionsOf = (s: Service) => extras[s.slug].options;
export const documentsOf = (s: Service) => extras[s.slug].documents ?? certificateDocuments;
/** "Income certificate help" reads as "Income certificate" on cards, where every service is help. */
export const shortName = (s: Service) => s.name.replace(/ help( for |$)/, '$1');

/** The six services shown first on the homepage. */
export const popular = ['birth-certificate', 'death-certificate', 'income-certificate', 'caste-certificate', 'obc-certificate', 'succession-certificate', 'rental-agreement', 'notarised-affidavit'];

export const groups: { id: Group; kn: string }[] = [
 { id: 'Certificates', kn: 'ಪ್ರಮಾಣಪತ್ರಗಳು' },
 { id: 'Agreements', kn: 'ಒಪ್ಪಂದಗಳು' },
 { id: 'Affidavits', kn: 'ಅಫಿಡವಿಟ್‌ಗಳು' },
 { id: 'Applications', kn: 'ಅರ್ಜಿಗಳು' },
];
export const purposes: { id: Purpose; kn: string }[] = [
 { id: 'Education', kn: 'ಶಿಕ್ಷಣ' },
 { id: 'Employment', kn: 'ಉದ್ಯೋಗ' },
 { id: 'Housing', kn: 'ವಸತಿ' },
 { id: 'Family', kn: 'ಕುಟುಂಬ' },
];

/** The WhatsApp message, prefilled for the service the visitor is looking at. */
/** `option` names one of a service's options, so the message says which one. */
export function enquiryMessage(s?: Service, option?: string) {
 const what = s ? extras[s.slug].enquiry + (option ? ` (${option.charAt(0).toLowerCase()}${option.slice(1)})` : '') : 'a document';
 return `Hi KagazFast, I need assistance with ${what}. Please share the required documents, total charges and process.`;
}

export function related(s: Service, count = 4) {
 const group = groupOf(s);
 const same = services.filter(o => o.slug !== s.slug && groupOf(o) === group && extras[o.slug].purposes.some(p => extras[s.slug].purposes.includes(p)));
 const rest = services.filter(o => o.slug !== s.slug && !same.includes(o));
 return [...same, ...rest].slice(0, count);
}

/* ---------- Search ---------- */

const normalise = (text: string) => text.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim();
// Words that say nothing about which service is meant. Dropped unless the query has nothing else.
const filler = new Set(['i', 'a', 'an', 'the', 'for', 'of', 'to', 'my', 'me', 'need', 'want', 'get', 'help', 'with', 'apply', 'certificate', 'certificates', 'certifcate', 'certficate', 'cert', 'ಪ್ರಮಾಣಪತ್ರ', 'ಬೇಕು']);

function distance(a: string, b: string, max: number) {
 if (Math.abs(a.length - b.length) > max) return max + 1;
 let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
 for (let i = 1; i <= a.length; i++) {
  const row = [i];
  let best = i;
  for (let j = 1; j <= b.length; j++) {
   row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
   best = Math.min(best, row[j]);
  }
  if (best > max) return max + 1;
  prev = row;
 }
 return prev[b.length];
}

/** How well one query word matches one catalogue word: 3 exact, 2 prefix, 1 close spelling, 0 none. */
function wordScore(q: string, word: string) {
 if (word === q) return 3;
 if (word.startsWith(q) || (q.length >= 4 && word.includes(q))) return 2;
 if (q.length >= 4) {
  const max = q.length >= 7 ? 2 : 1;
  if (distance(q, word, max) <= max || (word.length > q.length && distance(q, word.slice(0, q.length), max) <= max)) return 1;
 }
 return 0;
}

const index = services.map(s => {
 const extra = extras[s.slug];
 return {
  service: s,
  name: normalise(`${s.name} ${s.kannada}`).split(' '),
  other: normalise(`${s.keywords} ${extra.aliases} ${groupOf(s)} ${extra.purposes.join(' ')}`).split(' '),
 };
});

/** Matches every word of the query against names, Kannada names, keywords and common misspellings, best first. */
export function search(query: string): Service[] {
 const all = normalise(query).split(' ').filter(Boolean);
 if (!all.length) return services;
 const words = all.filter(w => !filler.has(w));
 const terms = words.length ? words : all;
 return index
  .map(entry => {
   let score = 0;
   for (const term of terms) {
    const inName = Math.max(0, ...entry.name.map(w => wordScore(term, w)));
    const inOther = Math.max(0, ...entry.other.map(w => wordScore(term, w)));
    const best = Math.max(inName * 2, inOther);
    if (!best) return { entry, score: 0 };
    score += best;
   }
   return { entry, score };
  })
  .filter(r => r.score > 0)
  .sort((a, b) => b.score - a.score)
  .map(r => r.entry.service);
}
