import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import Link from 'next/link';
import { Header } from '@/components/header';
import { BackToTop } from '@/components/back-to-top';
import { Brand, ContactActions } from '@/components/ui';
import { launchReady } from '@/lib/services';
import './globals.css';
// Fonts are downloaded at build time and served from this site, so visitors never connect to Google.
const body=Inter({subsets:['latin'],variable:'--font-body',display:'swap'});
const display=Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-display',display:'swap'});
// Noto Sans Kannada is self-hosted with only its Kannada range (which also holds ₹). Because it covers nothing
// else, it can sit first in the font stacks: Kannada text and the rupee sign come from it, and every Latin
// letter falls through to Inter or Jakarta. Without this, ₹ pulled in Inter's and Jakarta's extended-Latin
// files (about 100 KB) for one glyph. No metric fallback face: it has no range limit and would capture all text.
const kannada=localFont({src:'./fonts/noto-sans-kannada.woff2',weight:'100 900',style:'normal',variable:'--font-kannada',display:'swap',preload:false,adjustFontFallback:false,declarations:[{prop:'unicode-range',value:'U+0951-0952,U+0964-0965,U+0B83,U+0C80-0CF3,U+1CD0,U+1CD2-1CD3,U+1CDA,U+1CF2,U+1CF4,U+200C-200D,U+20B9,U+25CC,U+A830-A835'}]});
export const metadata: Metadata={metadataBase:new URL('https://nammadesk.in'),title:{default:'Rent Agreement, Affidavit & Certificates in Bangalore | NammaDesk',template:'%s | NammaDesk.in'},description:'Rent agreements and notary affidavits for ₹600, certificate help from ₹1,500, with doorstep delivery in Bangalore (Bengaluru). Full cost agreed first.',openGraph:{type:'website',locale:'en_IN',siteName:'NammaDesk.in'},robots:{index:launchReady,follow:launchReady}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" className={`${body.variable} ${display.variable} ${kannada.variable}`}><body><a href="#main" className="skip-link">Skip to content</a><section className="topbar" aria-label="NammaDesk tagline"><span>Paperwork help in Bangalore, delivered to your door. Private service, not a government office.</span><span lang="kn">ನಿಮ್ಮ ದಾಖಲೆಗಳು, ನಮ್ಮ ಸಹಾಯ.</span></section><Header/><main id="main">{children}</main><footer><div className="container footer-grid"><div><Brand/><p>Paperwork help for Bangalore: rent agreements, affidavits and certificate applications.</p><p lang="kn" className="kannada">ನಿಮ್ಮ ದಾಖಲೆಗಳು, ನಮ್ಮ ಸಹಾಯ.</p></div><div><h2>Explore</h2><Link prefetch={false} href="/services/">All services</Link><Link prefetch={false} href="/pricing/">Pricing</Link><Link prefetch={false} href="/areas/">Areas we serve</Link><Link prefetch={false} href="/guides/">Guides</Link></div><div><h2>NammaDesk</h2><Link prefetch={false} href="/about/">About us</Link><Link prefetch={false} href="/contact/">Contact us</Link><Link prefetch={false} href="/privacy/">Privacy policy</Link><Link prefetch={false} href="/terms/">Terms of service</Link><Link prefetch={false} href="/disclaimer/">Disclaimer</Link><Link prefetch={false} href="/service-policy/">Service policy</Link></div><div><h2>Got a question?</h2><p>Call or send a WhatsApp message. We’re happy to help.</p><ContactActions compact/></div></div><div className="container footer-bottom"><p>NammaDesk is an independent private service, not a government office. We can’t guarantee approvals or timelines.</p><span>© {new Date().getFullYear()} NammaDesk.in</span></div></footer><BackToTop/><aside className="mobile-contact" aria-label="Contact NammaDesk"><ContactActions compact/></aside></body></html>;}
