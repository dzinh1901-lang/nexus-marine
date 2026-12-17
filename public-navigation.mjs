// Adapted from Meridian client/src/components/Navigation.tsx at cf0d5817.
// Native HTML/JS replaces React/Wouter; no portfolio hook, portal or external data.
const items = [
  ['Fleet','/vessels'], ['Catalogue','/catalogue'], ['Compare','/compare'],
  ['Approach','/build-and-delivery'], ['Support','/support']
];
const fleetLinks = [
  ['View all vessels','/vessels'], ['Pilot boats','/vessels/pilot-boats'],
  ['Tenders &amp; chase','/vessels/tenders-chase'], ['Sportfishing','/vessels/sportfishing'],
  ['Research','/vessels/research']
];
const current = (path,href) => path === href || (href === '/vessels' && /^\/(vessels|models|research)\//.test(path)) || (href === '/catalogue' && path.startsWith('/catalogue/'));
const link = (label,href,path,klass='') => `<a href="${href}"${klass?` class="${klass}"`:''}${current(path,href)?' aria-current="page"':''}>${label}</a>`;
const mark = '<a class="brand wordmark" href="/" aria-label="Nexus Marine homepage"><span>NEXUS</span> MARINE</a>';
const arrow = ' <span aria-hidden="true">↗</span>';
export function navigation({isHome=false,path=''}={}) {
 const enquiry=isHome?'#enquiry':'/#enquiry';
 const links=items.map(([name,href])=>link(name,href,path)).join('');
 return `<a class="skip-link" href="#main">Skip to content</a>
 <header class="site-header meridian-header ${isHome?'is-cinematic':'is-solid'}" data-public-navigation>
  <div class="shell header-inner">${mark}<nav class="top-nav" aria-label="Main navigation">${links}</nav>
   <div class="public-nav-actions"><a href="${enquiry}" class="nav-cta enquiry-link">Enquiry${arrow}</a>
    <button type="button" class="button menu-trigger" aria-label="Open menu" aria-expanded="false" aria-controls="public-menu" aria-haspopup="dialog" hidden>Menu <span aria-hidden="true">☰</span></button>
    <details class="mobile-nav"><summary class="button">Menu</summary><nav aria-label="Mobile navigation">${links}<a href="${enquiry}">Enquiry</a></nav></details>
   </div>
  </div>
 </header>
 <dialog id="public-menu" class="public-menu" aria-label="Navigation menu">
  <div class="shell menu-header">${mark}<button type="button" class="button menu-close" aria-label="Close menu" autofocus>Close <span aria-hidden="true">×</span></button></div>
  <div class="shell menu-content"><p class="eyebrow">Explore Nexus Marine</p>
   <div class="menu-fleet-row">${link('Fleet','/vessels',path,'menu-major')}<button type="button" class="button menu-fleet-toggle" aria-expanded="false" aria-controls="menu-fleet-links" aria-label="Browse fleet categories"><span aria-hidden="true">+</span></button></div>
   <nav id="menu-fleet-links" class="menu-fleet-links" aria-label="Fleet categories" hidden>${fleetLinks.map(([label,href])=>link(label,href,path)).join('')}</nav>
   <nav class="menu-major-links" aria-label="Showroom navigation">${items.slice(1).map(([label,href])=>link(label+arrow,href,path,'menu-major')).join('')}</nav>
   <div class="menu-bottom"><p>Vessels designed around the work.<br>Private concept review.</p><a href="${enquiry}">Enquiry${arrow}</a><a href="/privacy">Preview privacy</a></div>
  </div>
 </dialog>`;
}
