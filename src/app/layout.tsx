import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/header';
import { ContactBar } from '@/components/contact-bar';
import { ContactButtons } from '@/components/contact';
import { T } from '@/components/t';
import { email, launchReady, phoneDisplay } from '@/lib/services';
import './globals.css';
// Fonts are downloaded at build time and served from this site, so visitors never connect to Google.
// Plus Jakarta Sans for everything Latin, as a variable font so any weight from 200 to 800 is available.
const jakarta=Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-jakarta',display:'swap'});
// Noto Sans Kannada is self-hosted with only its Kannada range (which also holds ₹). Because it covers nothing
// else, it can sit first in the font stacks: Kannada text and the rupee sign come from it, and every Latin
// letter falls through to Inter or Jakarta. Without this, ₹ pulled in Inter's and Jakarta's extended-Latin
// files (about 100 KB) for one glyph. No metric fallback face: it has no range limit and would capture all text.
const kannada=localFont({src:'./fonts/noto-sans-kannada.woff2',weight:'100 900',style:'normal',variable:'--font-kannada',display:'swap',preload:false,adjustFontFallback:false,declarations:[{prop:'unicode-range',value:'U+0951-0952,U+0964-0965,U+0B83,U+0C80-0CF3,U+1CD0,U+1CD2-1CD3,U+1CDA,U+1CF2,U+1CF4,U+200C-200D,U+20B9,U+25CC,U+A830-A835'}]});
export const metadata: Metadata={metadataBase:new URL('https://www.kagazfast.com'),verification:{google:'OwbP2lnSoEmXaHHWWkAvfvkb8rR60Dbq89VhZjobhu4'},title:{default:'Certificates & Document Services in Bangalore | KagazFast',template:'%s | KagazFast'},description:'Birth, death and succession certificates, corrections and applications in Bangalore. We handle the paperwork and deliver to your door.',openGraph:{type:'website',locale:'en_IN',siteName:'KagazFast'},robots:{index:launchReady,follow:launchReady}};
export const viewport: Viewport={themeColor:'#ffffff',viewportFit:'cover'};

const footerLinks=[['/services/','All services'],['/pricing/','Pricing'],['/areas/','Areas we serve'],['/guides/','Guides'],['/about/','About us'],['/contact/','Contact'],['/service-policy/','Service policy'],['/privacy/','Privacy'],['/terms/','Terms'],['/disclaimer/','Disclaimer']];

export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" className={`${jakarta.variable} ${kannada.variable}`}><body>
  <a href="#main" className="skip-link">Skip to content</a>
  <Header/>
  <main id="main">{children}</main>
  <footer className="footer"><div className="container">
   <div className="footer-top">
    <div className="footer-brand">
     <Link prefetch={false} href="/" className="footer-logo" aria-label="KagazFast home"><Image src="/brand/kagazfast-mark.webp" alt="" width={151} height={120}/><Image src="/brand/kagazfast-wordmark.webp" alt="" width={480} height={96}/></Link>
     <p><T en="Paperwork help for Bengaluru: rental agreements, affidavits and certificate applications, delivered to your door." kn="ಬೆಂಗಳೂರಿಗೆ ದಾಖಲೆ ಸಹಾಯ: ಬಾಡಿಗೆ ಒಪ್ಪಂದಗಳು, ಅಫಿಡವಿಟ್‌ಗಳು ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು, ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ."/></p>
     {phoneDisplay&&<p className="footer-phone tabular">{phoneDisplay}</p>}<p className="footer-email"><a href={`mailto:${email}`}>{email}</a></p>
     <ContactButtons className="footer-contact"/>
    </div>
    <nav aria-label="Footer"><ul className="footer-links">{footerLinks.map(([href,label])=><li key={href}><Link prefetch={false} href={href}>{label}</Link></li>)}</ul></nav>
   </div>
   <div className="footer-bottom">
    <p>KagazFast is a private paperwork service with no link to any government department. We do not issue certificates and cannot guarantee approvals or timelines.</p>
    <p>© {new Date().getFullYear()} KagazFast.com · <T en="Website by" kn="ವೆಬ್‌ಸೈಟ್:"/> <a className="footer-credit" href="https://hafeezstudio.com" target="_blank" rel="noopener">Hafeez Studio</a></p>
   </div>
  </div></footer>
  <ContactBar/>
 </body></html>;
}
