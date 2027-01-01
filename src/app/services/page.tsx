import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Directory } from '@/components/directory';
import { Notice, PageHeading } from '@/components/ui';
export const metadata={title:'Rent Agreement & Certificate Services in Bangalore',description:'All 19 services in Bangalore: rent agreements, notary affidavits, passport and Hajj applications, and income, caste, OBC, birth, death, succession, EWS and other certificates.',alternates:{canonical:'/services/'}};
export default function Services(){return <div className="container page">
 <PageHeading title="Our services" place art={<Image className="page-art" src="/images/folder.webp" alt="" width={318} height={294} loading="eager"/>}>Search in English or Kannada, or filter by type or purpose.</PageHeading>
 <Directory/>
 <p className="place-note"><MapPin size={18} aria-hidden="true"/>Independent assistance in Bengaluru.</p>
 <Notice>Before you go ahead, we confirm which certificate you need, whether you are eligible, what we are allowed to do and the full charges. KagazFast does not issue certificates or take on agricultural paperwork.</Notice>
</div>;}
