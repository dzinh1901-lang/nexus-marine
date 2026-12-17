"""Offline Chromium layout checks plus actual local HTTP link crawl.
Fallback for managed environments where Chromium cannot open localhost.
Server responses are embedded with their exact local CSS, JS and images; no browser
HTTP, route navigation, media playback or real form submission is claimed here.
"""
import base64, json, os, re, sys
from functools import lru_cache
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urljoin,urlsplit
from html.parser import HTMLParser
from playwright.sync_api import sync_playwright
BASE=os.environ.get('NM_REVIEW_URL','http://127.0.0.1:4177')
assert urlsplit(BASE).hostname in ('127.0.0.1','localhost','::1')
OUT=Path(sys.argv[1] if len(sys.argv)>1 else 'review-evidence');OUT.mkdir(parents=True,exist_ok=True)
results=[]; errors=[]
def check(name,ok,detail=None):
 results.append({'check':name,'pass':bool(ok),'detail':detail});
 if not ok: print('FAIL',name,detail,flush=True)
@lru_cache(maxsize=None)
def get(route):
 with urlopen(BASE+route,timeout=10) as r:return r.read(),r.headers.get_content_type()
@lru_cache(maxsize=None)
def data(route):
 body,mime=get(route);return 'data:'+mime+';base64,'+base64.b64encode(body).decode()
def snapshot(route):
 html=get(route)[0].decode();
 def css(m):
  s=get(m[1])[0].decode();s=re.sub(r'url\(["\']?(/media/[^)"\']+)["\']?\)',lambda x:'url("'+data(x[1])+'")',s);return '<style>'+s+'</style>'
 html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,html)
 js=[]
 def script(m):js.append(get(m[1])[0].decode());return ''
 html=re.sub(r'<script defer src="([^"]+)"></script>',script,html)
 html=re.sub(r'\b(src|srcset|poster)="(/media/[^"\s]+)"',lambda m:m[1]+'="'+data(m[2])+'"' if not m[2].endswith(('.webm','.mp4','.vtt')) else m[0],html)
 html=html.replace('</body>',''.join('<script>'+j+'</script>' for j in js)+'</body>');return html

def load(page,route):
 page.set_content(snapshot(route),wait_until='load');page.evaluate('document.fonts.ready');page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(40)

def capture(page,name):
 page.evaluate("Promise.all([...document.images].filter(i=>i.src.startsWith('data:')).map(i=>{i.loading='eager';return i.decode().catch(()=>{})}))")
 page.screenshot(path=str(OUT/name),full_page=True,animations='disabled')

with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 for width,height in [(1440,900),(768,1024),(390,844),(320,720)]:
  page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce')
  page.on('pageerror',lambda err:errors.append(str(err)))
  load(page,'/');check(f'{width}px header initially cinematic',page.locator('.meridian-header').evaluate("el=>el.classList.contains('is-cinematic')"));check(f'{width}px menu trigger visible',page.get_by_role('button',name='Open menu').is_visible())
  check(f'{width}px desktop links visibility',page.locator('.top-nav').is_visible()==(width>1000))
  check(f'{width}px hero controls independent',page.locator('.hero-discover').get_attribute('href')=='/models/pilot-15' and page.locator('.hero-scroll').get_attribute('href')=='#fleet-selection')
  check(f'{width}px reduced motion',page.locator('.meridian-header').evaluate("el=>getComputedStyle(el).transitionDuration")=='0s' and page.evaluate('getComputedStyle(document.documentElement).scrollBehavior')=='auto')
  if width in (1440,768,390):capture(page,{1440:'homepage-desktop-1440.png',768:'homepage-tablet-768.png',390:'homepage-mobile-390.png'}[width])
  page.evaluate('window.scrollTo(0,300)');page.wait_for_timeout(50);check(f'{width}px header becomes solid',page.locator('.meridian-header').evaluate("el=>el.classList.contains('is-solid')"))
  page.evaluate('window.scrollTo(0,0)');page.get_by_role('button',name='Open menu').click();dialog=page.locator('#public-menu')
  check(f'{width}px modal opens with scroll lock',dialog.evaluate('el=>el.open') and page.evaluate('document.body.style.overflow')=='hidden')
  check(f'{width}px close button receives focus',page.evaluate("document.activeElement.getAttribute('aria-label')")=='Close menu')
  dialog.locator('.menu-bottom a').last.focus();page.keyboard.press('Tab');check(f'{width}px Tab wraps',page.evaluate("document.activeElement.getAttribute('aria-label')")=='Nexus Marine homepage')
  page.keyboard.press('Shift+Tab');check(f'{width}px reverse Tab wraps',page.evaluate('document.activeElement.textContent')=='Preview privacy')
  dialog.get_by_role('button',name='Browse fleet categories').click();check(f'{width}px category disclosure',dialog.get_by_role('link',name='Pilot boats',exact=True).is_visible())
  if width==390:page.screenshot(path=str(OUT/'mobile-menu-390.png'),animations='disabled')
  page.keyboard.press('Escape');page.wait_for_timeout(60);check(f'{width}px Escape restores focus and unlocks body',not dialog.evaluate('el=>el.open') and page.evaluate("document.activeElement.getAttribute('aria-label')")=='Open menu' and page.evaluate('document.body.style.overflow')=='')
  page.close()
  for route in ['/','/vessels','/catalogue','/catalogue/tenders-chase/1','/compare?m=1771&m=1771-carbon&m=tx18m-hf','/models/pilot-15','/research/tx18m-hf','/models/pilot-15/request','/support']:
   page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce');page.on('pageerror',lambda err:errors.append(str(err)))
   load(page,route); dims=page.evaluate('({doc:document.documentElement.scrollWidth,view:document.documentElement.clientWidth})');check(f'{width}px no horizontal overflow {route}',dims['doc']<=dims['view']+1,dims)
   if width==1440 and route=='/models/pilot-15':capture(page,'product-1551-desktop.png')
   if width==1440 and route=='/research/tx18m-hf':capture(page,'research-tx18m-hf-desktop.png')
   if width==390 and route=='/research/tx18m-hf':capture(page,'research-tx18m-hf-mobile.png')
   if dims['doc']>dims['view']+1:
    print(page.evaluate("[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&e.getBoundingClientRect().width>0).slice(0,12).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right])"),flush=True)
   page.close()
 page=b.new_page(viewport={'width':390,'height':844});html=snapshot('/');html=re.sub(r'<script>.*?</script>','',html,flags=re.S);page.set_content(html);page.locator('.mobile-nav summary').click();check('Static no-script mobile navigation fallback',page.locator('.mobile-nav nav').is_visible());page.close()
 b.close()
# Direct HTTP crawler (not a browser network bypass).
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.ids=set()
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if a.get('id'):self.ids.add(a['id'])
  if tag in ('a','img','source','script','link','track','video'):
   for k in ('href','src','srcset','poster'):
    if a.get(k):self.links.append(a[k])
seen=set();queue=['/'];broken=[];anchors=[];cache={}
while queue and len(seen)<250:
 route=queue.pop(0)
 if route in seen:continue
 seen.add(route)
 try:body,mime=get(route)
 except Exception as e:broken.append([route,str(e)]);continue
 if mime!='text/html':continue
 parsed=Parser();parsed.feed(body.decode());cache[route]=parsed.ids
 for link in parsed.links:
  u=urlsplit(urljoin(BASE+route,link))
  if u.netloc!=urlsplit(BASE).netloc:broken.append([route,'external '+link]);continue
  target=u.path+('?' + u.query if u.query else '')
  if target not in seen and target not in queue:queue.append(target)
  if u.fragment:anchors.append((route,target,u.fragment))
for route,target,fragment in anchors:
 if target in cache and fragment not in cache[target]:broken.append([route,target+'#'+fragment])
check('HTTP crawler: local routes, links and media',not broken and not queue,{'unique_resources':len(seen),'broken':broken,'remaining':len(queue)})
check('No JS errors during offline layout checks',not errors,errors)
(OUT/'offline-browser-results.json').write_text(json.dumps(results,indent=2))
print(f'{sum(x["pass"] for x in results)}/{len(results)} offline browser and crawl checks passed; {len(errors)} JS errors.',flush=True)
if not all(x['pass'] for x in results):sys.exit(1)
