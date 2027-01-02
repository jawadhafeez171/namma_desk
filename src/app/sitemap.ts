import type { MetadataRoute } from 'next';
import { services } from '@/lib/services';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return ['','services','pricing','areas','about','contact','guides','guides/rent-agreement-bangalore','privacy','terms','disclaimer','service-policy',...services.map(s=>`services/${s.slug}`)].map(path=>({url:`https://www.kagazfast.com/${path?path+'/':''}`,changeFrequency:'monthly',priority:path===''?1:path.startsWith('services')?.8:.5}));}
