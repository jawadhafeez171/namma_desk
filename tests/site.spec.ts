import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mkdir} from 'node:fs/promises';
import {services} from '../src/lib/services';
const routes=['/','/services/','/pricing/','/areas/','/about/','/contact/','/guides/','/privacy/','/terms/','/disclaimer/','/service-policy/',...services.map(s=>`/services/${s.slug}/`)];
test('all public pages render with correct local links and draft indexing',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of routes){const response=await page.goto(route);expect(response?.status(),route).toBe(200);await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);expect(await page.title()).toContain('NammaDesk');expect(await page.locator('form,input[type="file"]').count()).toBe(0);const links=await page.locator('a[href^="/"]').evaluateAll(els=>els.map(el=>el.getAttribute('href')));for(const link of links)expect(routes,`${route}: ${link}`).toContain(link);}
 expect(errors).toEqual([]);
});
test('English and Kannada search, filters, empty state and reset',async({page})=>{
 await page.goto('/services/');const search=page.getByRole('searchbox');await expect(page.locator('.service-card')).toHaveCount(15);await search.fill('Income certificate help');await expect(page.locator('.service-card')).toHaveCount(1);await expect(page.locator('.service-card')).toContainText('₹1,500');await search.fill('ಬಾಡಿಗೆ');await expect(page.locator('.service-card')).toHaveCount(1);await expect(page.locator('.service-card')).toContainText('Rental agreement');await page.getByRole('button',{name:'Clear search'}).click();await page.getByRole('button',{name:'Certificates',exact:true}).click();await expect(page.locator('.service-card')).toHaveCount(13);await search.fill('unlisted-service');await expect(page.getByRole('heading',{name:'No matching service yet'})).toBeVisible();await page.getByRole('button',{name:'Reset search'}).click();await expect(page.locator('.service-card')).toHaveCount(15);
});
test('mobile menu, service navigation, contact targets and FAQ',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('.services-menu summary').click();await page.locator('.mega-menu').getByRole('link',{name:'Rental agreement',exact:true}).click();await expect(page).toHaveURL(/\/services\/rental-agreement\//);await expect(page.getByRole('button',{name:'Open navigation'})).toBeVisible();await expect(page.locator('.price-panel .whatsapp')).toHaveAttribute('href',/^https:\/\/wa.me\/919886658462\?text=/);await expect(page.locator('.price-panel a[href^="tel:"]')).toHaveAttribute('href','tel:+919886658462');expect(await page.locator('.price-panel').evaluate(e=>e.getBoundingClientRect().bottom)).toBeLessThan(844);await page.goto('/');await page.getByText('Is NammaDesk a government office?',{exact:true}).click();await expect(page.locator('.faqs details').nth(1)).toHaveAttribute('open','');await expect(page.locator('.mobile-contact')).toBeVisible();
});
test('phone service choices and fees stay easy to reach',async({page})=>{
 for(const width of [320,390]){
  await page.setViewportSize({width,height:844});await page.goto('/');
  await page.locator('.hero-actions a[href="#find-service"]').click();
  await expect(page.locator('.service-card').first().locator('.card-price')).toBeInViewport();
  for(const target of ['.menu-toggle','.filter','.mobile-contact .button']){
   for(const box of await page.locator(target).evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height})))){expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);}
  }
  await expect(page.locator('.service-card').first()).toContainText('+ delivery & official fees');
  await page.locator('.service-card').first().click();await expect(page).toHaveURL(/income-certificate/);await expect(page.locator('.price-panel')).toBeVisible();
 }
});
test('responsive pages have no horizontal overflow',async({page})=>{
 await mkdir('work/screenshots',{recursive:true});
 for(const width of [320,390,768,1024,1440]){await page.setViewportSize({width,height:900});for(const route of ['/','/services/','/services/income-certificate/','/pricing/','/contact/']){await page.goto(route);await page.evaluate(()=>document.fonts.ready);const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));expect(size.scroll,`${route} at ${width}px`).toBeLessThanOrEqual(size.client);if(route==='/'&&[390,1440].includes(width))await page.screenshot({path:`work/screenshots/home-${width}.png`,fullPage:true});}}
});
test('main pages meet automated WCAG AA checks',async({page})=>{
 for(const route of ['/','/services/','/services/income-certificate/','/pricing/','/contact/']){await page.goto(route);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(result.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);}
});
test('new certificates use enquiry pricing and stay discoverable from the short homepage',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await expect(page.locator('.service-card:visible')).toHaveCount(15);
 await page.setViewportSize({width:1280,height:800});await expect(page.locator('.service-card:visible')).toHaveCount(15);await page.setViewportSize({width:390,height:844});
 await page.getByRole('searchbox').fill('minority');await expect(page.locator('.service-card')).toHaveCount(1);await expect(page.locator('.service-card')).toContainText('₹1,500');
 const added=['minority-certificate','caste-certificate','domicile-certificate','residence-certificate','caste-certificate-civil-contractors','birth-certificate','marriage-certificate','ews-certificate','non-creamy-layer-certificate','family-tree-attestation','surviving-family-members-certificate'];
 for(const slug of added){const result=await page.goto(`/services/${slug}/`);expect(result?.status()).toBe(200);await expect(page.locator('.price-panel')).toContainText('₹1,500');await expect(page.locator('.price-panel .whatsapp')).toHaveAttribute('href',/^https:\/\/wa.me\/919886658462\?text=/);expect(await page.locator('h1').count()).toBe(1);const size=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));expect(size.scroll).toBeLessThanOrEqual(size.width);}
 await page.goto('/services/caste-certificate-civil-contractors/');await expect(page.locator('.notice')).toContainText('tender');
 await page.goto('/services/');await page.getByRole('searchbox').fill('civil');await expect(page.locator('.service-card')).toHaveCount(1);
 await page.goto('/pricing/');await expect(page.locator('.pricing-table')).toContainText('₹1,500');await expect(page.locator('.pricing-table')).not.toContainText('₹3,000');await expect(page.locator('.pricing-table')).not.toContainText('Contact for a quote');
});
test('unknown routes return 404 and crawler policy stays closed',async({request})=>{expect((await request.get('/missing-page/')).status()).toBe(404);expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');expect(await (await request.get('/sitemap.xml')).text()).toContain('https://nammadesk.in/services/rental-agreement/');});
