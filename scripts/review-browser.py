"""Local-only R06 browser review. Requires Python Playwright and Chromium.
Run the Node server with a fresh review database; never run on a deployed site.
"""
import json, os, re, sys
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright
BASE=os.environ.get('NM_REVIEW_URL','http://127.0.0.1:4177')
assert urlparse(BASE).hostname in ('127.0.0.1','localhost','::1'), 'Local review only'
OUT=Path(sys.argv[1] if len(sys.argv)>1 else 'review-evidence'); OUT.mkdir(parents=True,exist_ok=True)
results=[]; errors=[]
def check(name, ok, details=None):
    results.append({'check':name,'pass':bool(ok),'detail':details})
    if not ok: print('FAIL',name,details,flush=True)

def load(page, route):
    r=page.goto(BASE+route,wait_until='networkidle'); assert r and r.status==200,route
    page.evaluate('document.fonts.ready'); return r

def screenshot(page,name):
    page.evaluate("Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}))")
    page.screenshot(path=str(OUT/name),full_page=True,animations='disabled')

with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    desktop=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1,reduced_motion='reduce')
    desktop.on('pageerror',lambda error:errors.append(str(error)))
    load(desktop,'/'); check('Desktop navigation visible',desktop.locator('.top-nav').is_visible())
    check('Hero starts in cinematic mode',desktop.locator('.meridian-header').evaluate("el=>el.classList.contains('is-cinematic')"))
    check('Two distinct hero controls',desktop.locator('.hero-discover').get_attribute('href')=='/models/pilot-15' and desktop.locator('.hero-scroll').get_attribute('href')=='#fleet-selection')
    screenshot(desktop,'homepage-desktop-1440.png')
    desktop.locator('.hero-scroll').click(); desktop.wait_for_timeout(150)
    check('Fleet scroll anchor',desktop.evaluate('location.hash')=='#fleet-selection')
    check('Scroll switches header to solid',desktop.locator('.meridian-header').evaluate("el=>el.classList.contains('is-solid')"))
    check('Reduced motion removes smooth scroll',desktop.evaluate("getComputedStyle(document.documentElement).scrollBehavior")=='auto')
    check('Reduced motion disables nav transition',desktop.locator('.meridian-header').evaluate("el=>getComputedStyle(el).transitionDuration")=='0s')
    desktop.locator('.top-nav').get_by_text('Catalogue',exact=True).click(); check('Desktop catalogue link',desktop.url.endswith('/catalogue'))
    desktop.get_by_role('link',name='Read chapter page by page').first.click(); check('Page-by-page catalogue', '/catalogue/' in urlparse(desktop.url).path and desktop.locator('.spread-nav').is_visible())
    desktop.get_by_role('link',name='Next →').click(); check('Catalogue spread next', '/2' in urlparse(desktop.url).path)
    load(desktop,'/vessels'); desktop.locator('#fleet-query').fill('1771'); desktop.get_by_role('button',name='Apply filters').click()
    check('Search distinct 1771 models',desktop.locator('.fleet-card').count()==2 and desktop.locator('.fleet-card h3').all_text_contents()==['1771','1771 Carbon'])
    load(desktop,'/compare'); desktop.select_option('#compare-0','1771');desktop.select_option('#compare-1','1771-carbon');desktop.select_option('#compare-2','tx18m-hf');desktop.get_by_role('button',name='Update comparison').click()
    check('Compare three distinct vessel identities',desktop.locator('table thead th').all_text_contents()==['Catalogue field','1771','1771 Carbon','TX18M HF'])
    load(desktop,'/models/pilot-15'); screenshot(desktop,'product-1551-desktop.png')
    check('Pilot product media loaded',desktop.locator('.vessel-photo').first.evaluate('(img)=>img.complete&&img.naturalWidth>0'))
    desktop.get_by_role('link',name='Register interest').first.click()
    for key,val in {'name':'Synthetic QA','email':'review@example.invalid','market':'Local review','mission':'Test harbour pilot duty; no real order'}.items(): desktop.locator(f'[name={key}]').fill(val)
    desktop.locator('[name=consent]').check(); desktop.get_by_role('button',name='Register interest').click()
    receipt=re.search(r'NM-[A-F0-9]{14}',desktop.locator('main').inner_text()); check('Synthetic request returns nonbinding receipt',bool(receipt) and 'not a quote, reservation or order' in desktop.locator('main').inner_text().lower())
    load(desktop,'/research/tx18m-hf'); screenshot(desktop,'research-tx18m-hf-desktop.png')
    check('TX18M research renders 3 R04 views',desktop.locator('img[src*="tx18m-hf-r04-"]').count()>=3)
    check('TX18M research has no request or order links',desktop.locator('main a[href$="/request"]').count()==0 and desktop.get_by_role('link',name='Register interest').count()==0)
    load(desktop,'/stories/the-pilot-run'); check('Film has muted still fallback, no autoplay',desktop.locator('video').evaluate("el=>el.muted&&!el.autoplay&&!!el.poster"))
    check('Campaign follows reduced motion',desktop.locator('.story-toggle').is_disabled() and 'Motion off' in desktop.locator('.story-toggle').inner_text())
    desktop.locator('[data-story-lightbox]').first.click(); check('Gallery opens modal',desktop.locator('.story-lightbox').evaluate('el=>el.open'))
    desktop.keyboard.press('Escape'); check('Gallery escape closes',not desktop.locator('.story-lightbox').evaluate('el=>el.open'))
    desktop.close()
    for width,height in [(390,844),(768,1024),(320,720)]:
        page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce',is_mobile=True,has_touch=True)
        page.on('pageerror',lambda error:errors.append(str(error)))
        load(page,'/'); check(f'{width}px nav trigger visible',page.get_by_role('button',name='Open menu').is_visible())
        if width==390: screenshot(page,'homepage-mobile-390.png')
        if width==768: screenshot(page,'homepage-tablet-768.png')
        page.get_by_role('button',name='Open menu').click(); dialog=page.locator('#public-menu')
        check(f'{width}px modal open and scroll locked',dialog.evaluate('el=>el.open') and page.evaluate("document.body.style.overflow")=='hidden')
        check(f'{width}px initial focus on close',page.evaluate("document.activeElement.getAttribute('aria-label')")=='Close menu')
        dialog.locator('.menu-bottom a').last.focus();page.keyboard.press('Tab')
        check(f'{width}px Tab wraps to first control',page.evaluate("document.activeElement.getAttribute('aria-label')")=='Nexus Marine homepage')
        page.keyboard.press('Shift+Tab');check(f'{width}px Shift-Tab wraps to final control',page.evaluate('document.activeElement.textContent')=='Preview privacy')
        dialog.get_by_role('button',name='Browse fleet categories').click(); check(f'{width}px fleet category disclosure',dialog.get_by_role('link',name='Pilot boats',exact=True).is_visible())
        if width==390: page.screenshot(path=str(OUT/'mobile-menu-390.png'),animations='disabled')
        page.keyboard.press('Escape'); page.wait_for_timeout(100)
        check(f'{width}px Escape closes, focus restores',not dialog.evaluate('el=>el.open') and page.evaluate("document.activeElement.getAttribute('aria-label')")=='Open menu' and page.evaluate('document.body.style.overflow')=='')
        for route in ['/','/vessels','/catalogue','/catalogue/tenders-chase/1','/compare?m=1771&m=1771-carbon&m=tx18m-hf','/models/pilot-15','/research/tx18m-hf','/models/pilot-15/request','/stories/the-pilot-run','/support']:
            load(page,route); dims=page.evaluate('({doc:document.documentElement.scrollWidth,view:document.documentElement.clientWidth})'); check(f'{width}px no horizontal overflow {route}',dims['doc']<=dims['view']+1,dims)
        page.close()
    page=b.new_page(viewport={'width':390,'height':844},java_script_enabled=False)
    load(page,'/');page.locator('.mobile-nav summary').click();check('Mobile menu fallback without JavaScript',page.locator('.mobile-nav nav').is_visible());page.close()
    # Crawl all generated HTML routes, validate anchors, local images, and local resource links.
    request=b.new_context().request; seen=set(); queue=['/']; broken=[]
    from html.parser import HTMLParser
    class Parser(HTMLParser):
        def __init__(self): super().__init__();self.links=[];self.ids=set()
        def handle_starttag(self,tag,attrs):
            a=dict(attrs)
            if a.get('id'): self.ids.add(a['id'])
            if tag in ('a','img','source','script','link','track','video'):
                for k in ['href','src','poster','srcset']:
                    if a.get(k): self.links.append(a[k])
    cache={}
    while queue and len(seen)<250:
        route=queue.pop(0)
        if route in seen:continue
        seen.add(route);r=request.get(BASE+route)
        if r.status!=200: broken.append([route,r.status]);continue
        if 'text/html' not in r.headers.get('content-type',''):continue
        parsed=Parser();parsed.feed(r.text());cache[route]=parsed.ids
        for l in parsed.links:
            u=urlparse(urljoin(BASE+route,l))
            if u.netloc!=urlparse(BASE).netloc:broken.append([route,'external '+l]);continue
            target=u.path+('?' + u.query if u.query else '')
            if target not in seen:queue.append(target)
            if u.fragment and target==route and u.fragment not in parsed.ids:broken.append([route,'missing #'+u.fragment])
    check('Crawler: local routes and referenced media resolve',not broken and not queue,{'unique_routes':len(seen),'broken':broken,'remaining':len(queue)})
    check('No page JS errors',not errors,errors)
    b.close()
(OUT/'browser-results.json').write_text(json.dumps(results,indent=2))
print(f'{sum(x["pass"] for x in results)}/{len(results)} browser checks passed; {len(errors)} JS errors.')
if not all(x['pass'] for x in results):sys.exit(1)
