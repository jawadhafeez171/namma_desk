import type { MetadataRoute } from 'next';
import { launchReady } from '@/lib/services';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',...(launchReady?{allow:'/'}:{disallow:'/'})},...(launchReady?{sitemap:'https://www.kagazfast.com/sitemap.xml'}:{})};}
