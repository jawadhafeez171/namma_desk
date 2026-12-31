import type { MetadataRoute } from 'next';
import { launchReady } from '@/lib/services';
export const dynamic='force-static';
// Before launch, link-preview bots build the card shown when a page is shared in a chat; they don't index anything, so they may read the
// site before launch. Search engines stay out until launch, here and through each page's noindex tag.
const previewBots=['facebookexternalhit','Facebot','WhatsApp','TelegramBot','Twitterbot','LinkedInBot','Slackbot-LinkExpanding'];
export default function robots():MetadataRoute.Robots{return {rules:launchReady?{userAgent:'*',allow:'/'}:[{userAgent:previewBots,allow:'/'},{userAgent:'*',disallow:'/'}],...(launchReady?{sitemap:'https://www.kagazfast.com/sitemap.xml'}:{})};}
