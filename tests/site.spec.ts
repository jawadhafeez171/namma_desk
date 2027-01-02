import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mkdir} from 'node:fs/promises';
import {services} from '../src/lib/services';
const routes=['/','/services/','/pricing/','/areas/','/about/','/contact/','/guides/','/guides/rent-agreement-bangalore/','/privacy/','/terms/','/disclaimer/','/service-policy/',...services.map(s=>`/services/${s.slug}/`)];

test('all public pages render with correct local links and draft indexing',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of routes){const response=await page.goto(route);expect(response?.status(),route).toBe(200);await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);expect(await page.title()).toContain('KagazFast');await expect(page.locator('meta[property="og:image"]'),route).toHaveAttribute('content',/^https:\/\/www\.kagazfast\.com\/opengraph-image\.jpg/);expect(await page.locator('form,input[type="file"]').count()).toBe(0);const links=await page.locator('a[href^="/"]').evaluateAll(els=>els.map(el=>el.getAttribute('href')));for(const link of links)expect(routes,`${route}: ${link}`).toContain(link);}
 expect(errors).toEqual([]);
});

test('search handles English, Kannada and misspellings; filters, empty state and reset',async({page})=>{
 await page.goto('/services/');const search=page.getByRole('searchbox');const cards=page.locator('.svc-list .svc');
 await expect(cards).toHaveCount(services.length);
 await search.fill('Income certificate help');await expect(cards.first()).toContainText('Income certificate');await expect(cards.first()).toContainText('₹2,000');
 await search.fill('ಬಾಡಿಗೆ');await expect(cards).toHaveCount(1);await expect(cards).toContainText('Rental agreement');
 await search.fill('afidavit');await expect(cards).toHaveCount(1);await expect(cards).toContainText('notarised affidavit');
 await search.fill('rent agrement');await expect(cards.first()).toContainText('Rental agreement');
 await page.getByRole('button',{name:'Clear search'}).click();
 await page.getByRole('button',{name:'Certificates',exact:true}).click();await expect(cards).toHaveCount(15);
 await page.getByRole('button',{name:'Housing',exact:true}).click();await expect(cards.first()).toBeVisible();
 await search.fill('unlisted-service');await expect(page.getByRole('heading',{name:/No match/})).toBeVisible();
 await page.getByRole('button',{name:'Show all services'}).click();await expect(cards).toHaveCount(services.length);
});

test('homepage shows eight popular services, certificates first, and reaches the whole catalogue',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 const rows=page.locator('.popular .svc');await expect(rows).toHaveCount(8);await expect(rows.first()).toContainText('Birth certificate');await expect(rows.first()).toContainText(/₹\d/);
 await expect(page.getByRole('link',{name:new RegExp(`Explore all ${services.length} services`)})).toHaveAttribute('href','/services/');
 await page.getByRole('button',{name:'Housing',exact:true}).click();await expect(rows.filter({hasText:'Rental agreement'})).toHaveCount(1);
 await page.getByRole('button',{name:'Certificates',exact:true}).click();await expect(rows).toHaveCount(15);
 await page.getByRole('button',{name:'Popular',exact:true}).click();await expect(rows).toHaveCount(8);
});

test('the headline and the service search are in the first phone viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('h1')).toBeInViewport();
 const bar=await page.locator('.contact-bar').boundingBox();const row=await page.locator('.hero-search input').boundingBox();
 expect(row!.y+row!.height).toBeLessThanOrEqual(bar!.y);
});

test('mobile menu, contact bar, prefilled WhatsApp and accordions',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.getByRole('button',{name:'Open menu'}).click();await page.locator('#menu-sheet').getByRole('link',{name:'Pricing'}).click();await expect(page).toHaveURL(/\/pricing\//);
 await expect(page.getByRole('button',{name:'Open menu'})).toBeVisible();
 await page.goto('/services/income-certificate/');
 const wa=page.locator('.contact-bar .bar-wa');await expect(wa).toBeVisible();
 expect(decodeURIComponent((await wa.getAttribute('href'))!)).toBe('https://wa.me/919886658462?text=Hi KagazFast, I need assistance with an income certificate. Please share the required documents, total charges and process.');
 await expect(page.locator('.contact-bar a[href^="tel:"]')).toHaveAttribute('href','tel:+919886658462');
 await expect(page.locator('.price-card')).toContainText('₹2,000');await expect(page.locator('.price-card')).toContainText('Government charges');await expect(page.locator('.price-card')).toContainText('Delivery');
 const docs=page.locator('details').filter({hasText:'Documents to keep ready'});await docs.locator('summary').click();await expect(docs).toHaveAttribute('open','');
 await page.goto('/');await page.getByText('Is KagazFast a government office?',{exact:true}).click();await expect(page.locator('.faq details').last()).toHaveAttribute('open','');
});

test('Kannada toggle switches labels and service names, and persists',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.getByRole('button',{name:'ಕನ್ನಡ'}).click();
 await expect(page.locator('h1')).toHaveText('ಪ್ರಮಾಣಪತ್ರಗಳು, ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ಅರ್ಜಿಗಳು, ನಾವೇ ಮಾಡಿಕೊಡುತ್ತೇವೆ.');await expect(page.locator('.popular .svc').first()).toContainText('ಜನನ ಪ್ರಮಾಣಪತ್ರ');
 await page.goto('/services/');await expect(page.locator('.page-head .place')).toHaveText('ಬೆಂಗಳೂರು');await expect(page.locator('.svc-group h2').first()).toHaveText('ಪ್ರಮಾಣಪತ್ರಗಳು');
 await page.getByRole('button',{name:'English'}).click();await expect(page.locator('.page-head .place')).toHaveText('Bengaluru');
});

test('touch targets are at least 44px on phones',async({page})=>{
 for(const width of [320,390]){
  await page.setViewportSize({width,height:844});
  for(const [route,targets] of [['/',['.menu-toggle','.lang-toggle','.contact-bar a','.svc','.brand','.chip']],['/services/',['.chip','.search-go','.svc']]] as const){
   await page.goto(route);
   for(const target of targets)for(const box of await page.locator(target).evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height})))){expect(box.width,target).toBeGreaterThanOrEqual(44);expect(box.height,target).toBeGreaterThanOrEqual(44);}
  }
 }
});

test('responsive pages have no horizontal overflow',async({page})=>{
 await mkdir('work/screenshots',{recursive:true});
 for(const width of [320,360,390,430,768,1024,1440]){await page.setViewportSize({width,height:900});for(const route of ['/','/services/','/services/income-certificate/','/services/caste-certificate-civil-contractors/','/pricing/','/contact/','/guides/']){await page.goto(route);await page.evaluate(()=>document.fonts.ready);const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));expect(size.scroll,`${route} at ${width}px`).toBeLessThanOrEqual(size.client);if(route==='/'&&[390,1440].includes(width))await page.screenshot({path:`work/screenshots/home-${width}.png`,fullPage:true});}}
});

test('main pages meet automated WCAG AA checks',async({page})=>{
 for(const route of ['/','/services/','/services/income-certificate/','/services/rental-agreement/','/pricing/','/contact/','/areas/']){await page.goto(route);await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(document.getAnimations().filter(a=>a.timeline===document.timeline&&a.effect?.getComputedTiming().endTime!==Infinity).map(a=>a.finished));});const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(result.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);}
});

test('every service page keeps its price, contact and caveats',async({page})=>{
 for(const s of services){const result=await page.goto(`/services/${s.slug}/`);expect(result?.status()).toBe(200);await expect(page.locator('.price-amount, .choice-amount').first()).toContainText(s.price===null?'':'₹'+s.price.toLocaleString('en-IN'));await expect(page.locator('.contact-bar .bar-wa')).toHaveAttribute('href',/^https:\/\/wa.me\/919886658462\?text=/);expect(await page.locator('h1').count()).toBe(1);await expect(page.locator('details').filter({hasText:/important notes/i})).toContainText(s.note.slice(0,40));}
 await page.goto('/services/birth-certificate/');await expect(page.locator('.choice')).toHaveCount(7);await expect(page.locator('.choice').nth(1)).toContainText('Digital');await expect(page.locator('.choice').nth(1)).toContainText('₹2,000');await expect(page.locator('.choice').nth(2)).toContainText('₹6,500');await expect(page.locator('.choice').last()).toContainText('Delayed registration');expect(decodeURIComponent((await page.locator('.choice').first().locator('a').getAttribute('href'))!)).toContain('a birth certificate (existing certificate copy)');await page.goto('/services/death-certificate/');await expect(page.locator('.choice')).toHaveCount(5);await expect(page.locator('.choice').first()).toContainText('₹3,000');await expect(page.locator('.choice').nth(1)).toContainText('₹5,000');await expect(page.locator('.choice').nth(1)).toContainText('Within 3 months');await expect(page.locator('.choice').nth(2)).toContainText('₹15,000');
 await page.goto('/pricing/');await expect(page.locator('.pricing-table')).toContainText('₹2,000');await expect(page.locator('.pricing-table')).toContainText('Succession certificate');
});

test('unknown routes return 404 and crawler policy stays closed',async({request})=>{expect((await request.get('/missing-page/')).status()).toBe(404);expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');expect(await (await request.get('/sitemap.xml')).text()).toContain('https://www.kagazfast.com/services/rental-agreement/');});

test('guide topics collapse, and a link to one opens it',async({page})=>{await page.goto('/guides/');const topics=page.locator('.guide-acc details');await expect(topics).toHaveCount(3);for(const d of await topics.all())expect(await d.evaluate(e=>(e as HTMLDetailsElement).open)).toBe(false);await page.locator('#notary summary').click();await expect(page.locator('#notary')).toHaveAttribute('open','');await page.goto('/guides/#rental');await expect(page.locator('#rental')).toHaveAttribute('open','');});

test('homepage search suggests services and opens full results',async({page})=>{await page.goto('/');const box=page.locator('.hero-search input');await box.fill('rent');await expect(page.locator('.hero-results a').first()).toContainText('Rental agreement');await box.fill('passprt');await expect(page.locator('.hero-results a').first()).toContainText('Passport');await box.press('Enter');await expect(page).toHaveURL(/\/services\/\?q=passprt/);await expect(page.locator('#service-search')).toHaveValue('passprt');await expect(page.locator('.svc-list .svc').first()).toContainText('Passport');await page.goto('/');await expect(page.locator('.hero-quick a')).toHaveCount(5);await expect(page.locator('.hero-quick a').first()).toContainText('Birth certificate');await expect(page.locator('.hero-quick a').nth(1)).toContainText('From ₹3,000');});
