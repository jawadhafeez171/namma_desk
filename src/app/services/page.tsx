import { Directory } from '@/components/directory';
import { Notice, PageHeading } from '@/components/ui';
export const metadata={title:'Rent Agreement & Certificate Services in Bangalore',description:'All 16 services in Bangalore: rent agreements, notary affidavits, and income, caste, OBC, birth, death, EWS and other certificates, with doorstep delivery.',alternates:{canonical:'/services/'}};
export default function Services(){return <div className="container page">
 <PageHeading title="Document services in Bangalore">Search in English or Kannada, or filter by type or purpose. Tap a service to see what’s included and what it costs.</PageHeading>
 <Directory/>
 <Notice>Before you go ahead, we confirm which certificate you need, whether you are eligible, what we are allowed to do and the full charges. KagazFast does not issue certificates or take on agricultural paperwork.</Notice>
</div>;}
