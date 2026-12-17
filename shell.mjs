const escape=(s)=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
import { navigation } from './public-navigation.mjs';
const typeName='The Working Deck';
export function wrap(title,html,path=""){
 const isHome=title===typeName;
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+escape(title)+' | Nexus Marine</title><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/catalogue-editorial.css"><script defer src="/site.js"></script></head><body'+(isHome?' class="meridian-home"':'')+'>'+navigation({isHome,path})+'<main id="main" tabindex="-1">'+html+'</main><footer class="site-footer meridian-footer">'+(isHome?'':'<div class="shell footer-invitation"><p class="kicker">Project enquiries</p><a href="/#enquiry">Bring us your operating brief. <span aria-hidden="true">↗</span></a></div>')+'<div class="shell footer-grid"><div class="footer-signature"><a class="brand" href="/">NEXUS MARINE</a><p>Vessels designed around the work.</p></div><div><p class="kicker">Fleet</p><a href="/vessels">Vessel finder</a><a href="/catalogue">Catalogue</a><a href="/compare">Compare</a><a href="/research/electric-foil">Research</a></div><div><p class="kicker">Information</p><a href="/build-and-delivery">Build &amp; delivery</a><a href="/resources">Resources</a><a href="/support">Support</a><a href="/privacy">Preview privacy</a><a href="/accessibility">Accessibility</a></div></div><div class="shell footer-note-wrap"><p class="footnote">Private review · Concept material · No stock, operating approval or production commitment</p></div></footer></body></html>';
}
export const home={
 title:typeName,
 html:`<section id="portfolio-hero" class="meridian-hero" aria-labelledby="home-title">
 <picture class="hero-still"><source media="(max-width: 640px)" srcset="/media/pilot-coastal-mobile.webp"><img src="/media/pilot-coastal-hero.webp" alt="Side profile of a pilot launch concept in coastal water" fetchpriority="high" width="2320" height="1305"></picture>
 <div class="hero-veil" aria-hidden="true"></div>
 <div class="shell meridian-hero-inner">
  <div class="hero-editorial"><p class="eyebrow">NEXUS MARINE / THE WORKING DECK</p><h1 id="home-title"><span>Vessels designed</span><span>around the work.</span></h1><div class="hero-bottom"><p>Commercial craft, yacht tenders<br>and marine research.</p><a class="editorial-link hero-discover" href="/models/pilot-15">Discover 1551 Pilot <span aria-hidden="true">↗</span></a></div></div>
  <p class="hero-media-label">1551 Pilot / Concept illustration</p>
 </div>
 <a class="hero-scroll" href="#fleet-selection" aria-label="Explore the fleet"><span aria-hidden="true">↓</span></a>
 </section>
 <section class="meridian-work" id="fleet-selection">
  <div class="shell">
   <div class="editorial-heading"><p class="eyebrow">01 / THE FLEET</p><h2>Vessel studies</h2><div class="fleet-intro"><p class="editorial-intro">A working collection of pilot boats, tenders, fishing and specialist craft. Start with the task the vessel needs to do.</p><a class="editorial-link" href="/catalogue">View the catalogue <span aria-hidden="true">↗</span></a></div></div>
   <article class="editorial-work-feature">
    <a class="editorial-frame" href="/models/1771-carbon" aria-label="View the 1771 Carbon vessel study"><img src="/media/tender-carbon-quarter.webp" alt="Concept illustration of a carbon-fibre tender underway beside a rocky coastline" width="1700" height="870" loading="lazy"></a>
    <div class="editorial-work-caption"><div><p class="eyebrow">01 / TENDER STUDY</p><h3><a href="/models/1771-carbon">1771 Carbon</a></h3></div><p>An open tender study shaped by the boarding route, garage envelope and deck use.</p></div>
   </article>
   <div class="editorial-work-pair">
    <article><a class="editorial-frame" href="/models/pilot-15" aria-label="View the 1551 Pilot vessel study"><img src="/media/pilot-coastal-hero.webp" alt="Side-profile concept illustration of 1551 Pilot in coastal waters" width="2320" height="1305" loading="lazy"></a><div class="editorial-work-caption"><div><p class="eyebrow">02 / PILOTAGE STUDY</p><h3><a href="/models/pilot-15">1551 Pilot</a></h3></div><p>Boarding access, visibility and the route define the working brief.</p></div></article>
    <article><a class="editorial-frame" href="/models/1771" aria-label="View the 1771 vessel study"><img src="/media/tender-1771-quarter.webp" alt="Concept illustration of the 1771 tender with an open day deck" width="1250" height="639" loading="lazy"></a><div class="editorial-work-caption"><div><p class="eyebrow">03 / TRANSFER STUDY</p><h3><a href="/models/1771">1771</a></h3></div><p>A low-profile diesel-jet tender concept for transfers and day use.</p></div></article>
   </div>
   <div class="editorial-index"><p>Also in the catalogue: <a href="/models/fish-35">5353 Fisher</a> and other specialist craft.</p><a class="editorial-link" href="/vessels">Open the vessel finder <span aria-hidden="true">↗</span></a></div>
  </div>
 </section>
 <section class="meridian-studio" id="operations"><div class="shell meridian-split"><div class="editorial-copy"><p class="eyebrow">02 / APPROACH</p><h2>Start at the waterline.</h2><p>We begin with the work: the people coming aboard, the waters they operate in and the spaces the boat must fit. Those constraints inform the layout before equipment or a build route is fixed.</p><a href="/build-and-delivery" class="editorial-link">Design and delivery <span aria-hidden="true">↗</span></a></div><figure class="studio-figure"><div class="editorial-frame"><img src="/media/tender-carbon-profile.webp" alt="Side-elevation concept artwork of 1771 Carbon" width="1450" height="660" loading="lazy"></div><figcaption>1771 Carbon — concept elevation, not a construction drawing</figcaption></figure></div></section>
 <section class="meridian-research" aria-labelledby="featured-research-title"><div class="shell meridian-split">
  <div class="editorial-copy"><p class="eyebrow">RESEARCH NOTE / R04</p><h2 id="featured-research-title">TX18M HF</h2><p>The exterior design of our hydrofoil transfer concept is confirmed for the concept stage. The study records the design direction and what needs to be verified before engineering can progress.</p><a class="editorial-link" href="/research/tx18m-hf">Explore the research study <span aria-hidden="true">↗</span></a><p class="research-status">Concept only. No production approval, hydrofoil certification or order availability.</p></div>
  <figure class="research-figure"><div class="editorial-frame"><img src="/media/tx18m-hf-r04-quarter.webp" alt="Quarter-view concept rendering of the TX18M HF research vessel" loading="lazy" decoding="async"></div><figcaption>R04 exterior concept · Not sea-trial imagery</figcaption></figure>
 </div></section>
 <section class="meridian-perspective" id="operating-perspective"><div class="shell meridian-split"><div class="editorial-copy"><p class="eyebrow">03 / OPERATING PERSPECTIVE</p><h2>Read the trip from the deck.</h2><p>On a pilot route, the approach, the transfer and the working deck each ask something different of the vessel. Follow those questions through the 1551 Pilot concept.</p><a class="editorial-link" href="/stories/the-pilot-run">The Pilot Run <span aria-hidden="true">↗</span></a></div><figure><div class="editorial-frame"><img src="/media/pilot-story-detail.webp" alt="Concept diagram calling out the pilot launch wheelhouse, boarding zone and service access" width="1280" height="720" loading="lazy"></div><figcaption>Illustrative working-deck study, not a survey drawing</figcaption></figure></div><div class="shell perspective-principles"><article><span class="process-number">01</span><h3>Access &amp; visibility</h3><p>Review boarding routes, helm sightlines and working-deck clearance for the intended duty.</p></article><article><span class="process-number">02</span><h3>Serviceability</h3><p>Consider equipment access, maintenance intervals and handover documentation during configuration review.</p></article><a class="editorial-link" href="/support">Customer support <span aria-hidden="true">↗</span></a></div></section>
 <section class="meridian-process" id="build-process"><div class="shell"><div class="editorial-heading process-heading"><div><p class="eyebrow">04 / BUILD AND DELIVERY</p><h2>From brief to handover</h2></div><a class="editorial-link" href="/build-and-delivery">How the build process works <span aria-hidden="true">↗</span></a></div><ol class="process-list">
 <li><span class="process-number" aria-hidden="true">01</span><h3>Define the duty</h3><p>Agree the operating waters, people, payload and access.</p></li><li><span class="process-number" aria-hidden="true">02</span><h3>Check the fit</h3><p>Review the layout, equipment assumptions and the approval route.</p></li><li><span class="process-number" aria-hidden="true">03</span><h3>Set the scope</h3><p>Qualify the yard and settle the evidence needed before a quote.</p></li><li><span class="process-number" aria-hidden="true">04</span><h3>Plan handover</h3><p>Specify acceptance, documentation, training and service.</p></li></ol><p class="process-note">Concept specifications, approvals, performance and build readiness remain subject to engineering and commercial review.</p></div></section>
 <section class="meridian-enquiry" id="enquiry"><div class="shell meridian-split"><div class="editorial-copy"><p class="eyebrow">05 / ENQUIRIES</p><h2>What does your boat need to do?</h2></div><div class="enquiry-copy"><p>Choose a concept that fits your brief, then register your interest on its vessel page. Tell us where it will operate and what it needs to carry or accommodate.</p><a class="editorial-link" href="/vessels">Find a vessel to discuss <span aria-hidden="true">↗</span></a><p class="enquiry-disclaimer">Concept review only. An enquiry does not reserve a vessel or commit you to a purchase.</p></div></div></section>`
};
const utility={
 '/build-and-delivery':['Build & delivery','From operating brief to verified handover.','No concept on this site is offered with an approved delivery date or production slot.',[
  ['Define the duty','Agree operating waters, crew, payload, boarding, transport and the target approval pathway.'],
  ['Confirm the configuration','Review engineering evidence, equipment, class or survey requirements, and the yard’s build capability.'],
  ['Agree the commercial scope','A qualified project may progress to an actual quote. Registering interest does not create a reservation or contract.'],
  ['Prepare handover','Define acceptance trials, training, service coverage, manuals and spare-parts responsibilities.']
 ]],
 '/support':['Support','Plan service before delivery.','Service coverage is assessed against the installation, operating region and final agreement. This is not an emergency contact point.',[
  ['Documentation','Published release records and verified manuals will be made available through the appropriate project channel.'],
  ['Spares and commissioning','Work out parts, commissioning, maintenance and training responsibilities as part of the commercial brief.']
 ]],
 '/resources':['Resources','How to read the fleet.','The private HTML catalogue is the reference for this preview. It does not replace approved engineering documents.',[
  ['Read the length basis','Hull-only, bare hull, overall and over-fender figures are not interchangeable. Model numbers indicate a size class, not an exact length.'],
  ['Read the evidence status','Catalogue reference, target and pending figures are not survey-approved values.']
 ]],
 '/privacy':['Preview privacy','Use sample details only.','This is a private development review, not a live sales channel. Do not submit confidential or personal data for testing.',[
  ['What the preview stores','A test request and a local reference may be stored in the preview database so the enquiry workflow can be tested. No outbound notification is sent.'],
  ['Staff access','The test queue requires a configured staff credential. Production privacy and retention terms have not been approved.']
 ]],
 '/accessibility':['Accessibility','Use the showroom without animation.','The review uses a standard page order, keyboard links, native form controls and labelled illustrations.',[
  ['Navigation','Use the skip link or the menu. The HTML catalogue and specifications do not require animation, hovering or video.'],
  ['Review status','Accessibility testing is in progress; the preview does not claim conformance.']
 ]]
};
export function renderUtility(path){
 const page=utility[path];if(!page)return null;
 const [title,h,lead,items]=page;
 return {title,html:'<section class="section page-intro"><div class="shell"><p class="kicker">NEXUS MARINE / '+title+'</p><h1>'+h+'</h1><p class="lead">'+lead+'</p></div></section><section class="section shell"><div class="grid feature-grid">'+items.map(([a,b])=>'<article class="card"><h2>'+a+'</h2><p>'+b+'</p></article>').join('')+'</div><p class="actions"><a class="button solid" href="/vessels">Find a vessel</a><a class="button secondary" href="/catalogue">Open the catalogue</a></p></section>'};
}
