import { Directory } from '@/components/directory';
import { Notice, PageHeading } from '@/components/ui';
export const metadata={title:'Rent Agreement & Certificate Services in Bangalore',description:'All 16 services in Bangalore: rent agreements, notary affidavits, and income, caste, OBC, birth, death, EWS and other certificates, with doorstep delivery.',alternates:{canonical:'/services/'}};
export default function Services(){return <div className="container page">
 <PageHeading title="Document services in Bangalore">Search in English or Kannada, or filter by type or purpose. Tap a service to see what’s included and what it costs.</PageHeading>
 <Directory/>
 <Notice>Confirm the required certificate, eligibility, permitted assistance and full charges before proceeding. NammaDesk does not issue certificates or provide agricultural services.</Notice>
</div>;}
