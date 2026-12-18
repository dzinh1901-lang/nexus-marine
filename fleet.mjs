const catalogue = [
 ['tenders-chase','Tenders & chase','Ship to shore, from a host yacht or an independent berth.'],
 ['sportfishing','Sportfishing','Offshore and coastal recreational fishing with layout studies around the working cockpit.'],
 ['maritime-safety','Maritime safety & support','Unarmed civilian harbour support, inspection, safety and rescue roles.'],
 ['pilot-boats','Pilot boats','Harbour, coastal and offshore pilot transfer studies.'],
 ['harbour-cabin','Harbour & cabin','Port service, civilian response and sheltered cabin configurations.'],
 ['electric-towage','Electric towage','Concepts grounded in an operator shift and a practical charging window.'],
 ['research','Research','Development references only. No commercial requests.']
];

const modelRows = [
 ['1771','1771','tenders-chase','1771','7.10 m overall','Ship-to-shore transfer tender','05, 07–08','Single inboard diesel waterjet study'],
 ['1771-carbon','1771 Carbon','tenders-chase','1771 Carbon','8.50 m nominal overall','Guest tender','06, 07–08','Single inboard diesel waterjet study'],
 ['cb42','2424 Chase','tenders-chase','CB42','12.80 m hull only','Open chase boat','10–12','Twin outboard study'],
 ['fish-35','1357 Fisher','sportfishing','Fish 35','10.60 m concept length','Coastal fishing walkaround','15, 18–19','Twin outboard study'],
 ['sf38','8383 Sportfisher','sportfishing','SF38','11.58 m hull only','Offshore centre console','16, 18–19','Triple outboard study'],
 ['sf44','4444 Sportfisher','sportfishing','SF44','13.41 m hull only','Offshore centre console','17–19','Quad outboard study'],
 ['jt71-p','1717 Harbour Transfer','maritime-safety','JT71-P','7.10 m overall study','Civilian harbour transfer','23, 26–29','Single inboard diesel waterjet study'],
 ['p38','8383 Safety','maritime-safety','P38','11.58 m hull only','Civilian harbour support','24, 26–29','Twin outboard study'],
 ['p44','4444 Safety','maritime-safety','P44','13.41 m hull only','Civilian coastal support','25–29','Quad outboard study'],
 ['1414','1414','pilot-boats','1414','41 ft overall','Harbour and coastal pilot','33, 36–37','Twin diesel shafts study'],
 ['pilot-13','1331 Pilot','pilot-boats','Pilot 13','13.20 m bare hull','Harbour pilot','34, 36–37','Shaft or pod alternatives under study'],
 ['pilot-15','1551 Pilot','pilot-boats','Pilot 15','15.00 m bare hull','Channel and coastal pilot','35–37','Twin IPS baseline; shaft alternative under study'],
 ['pilot-18','1881 Pilot','pilot-boats','Pilot 18','17.50 m bare hull','Offshore pilot','38, 40–41','Twin inboards under study'],
 ['pilot-22','1212 Pilot','pilot-boats','Pilot 22','21.00 m nominal design length','Offshore pilot','39–41','Propulsion not released'],
 ['harbour-31','1313 Harbour','harbour-cabin','Harbour 31','9.45 m nominal length','Port inspection','45, 48–49','Outboard study'],
 ['service-36','6363 Service','harbour-cabin','Service 36','11.00 m study length','Port service','46, 48–49','Propulsion not released'],
 ['response-42','2424 Response','harbour-cabin','Response 42','12.80 m study length','Civilian rescue support','47–49','Propulsion not released'],
 ['cabin-42-wac','2424 Walkaround','harbour-cabin','Cabin 42 WAC','12.80 m study length','Walkaround cabin','50, 52–53','Propulsion not released'],
 ['cabin-42-fc','2424 Full Cabin','harbour-cabin','Cabin 42 FC','12.80 m study length','Extended cabin','51–53','Propulsion not released'],
 ['et26','2662 Electric Tug','electric-towage','ET26','26.0 m over fenders','Harbour tug development','54–57','Twin electric azimuths under study'],
 ['electric-foil','1331 Foil','research','Electric Foil','12.80 m study envelope','Sheltered-bay foil research','58–60','Electric twin-hull study'],
 ['tx18m-hf','TX18M HF','research','TX18M HF','18.00 m nominal overall','Electric hydrofoil passenger transfer','R04 exterior review','Twin electric pods; selection not released']
];

const editorial = {
 'tx18m-hf': {
  intro: 'An 18-metre electric hydrofoil monohull for passenger transfer. The R04 exterior pairs a descending forward sheer and reverse-raked stem with a low, tapered roof over the panoramic cabin.',
  entries: [
   ['R04 exterior baseline','Owner-confirmed for concept development. The forward deck line falls toward the stem and the front of the cabin roof sits lower. The lower V and foil and pod geometry carry over from R03.'],
   ['Passenger transfer layout','The model retains 18 passenger seats plus two crew positions, luggage stowage, a WC and the aft boarding deck. This is a layout basis, not a certified passenger capacity.'],
   ['Validation before release','Check loaded bow freeboard, helm sightlines, cabin headroom, stability and foil performance before setting operating limits. Specifications, build availability and lead times are not released.']
  ],
  facts: [
   ['Overall beam','5.00 m nominal model envelope','Concept model','TX18M HF R04 geometry check'],
   ['Passenger and crew layout','18 passenger seats + 2 crew positions; not a certified capacity','Concept arrangement','TX18M HF R03 arrangement retained in R04'],
   ['Foil arrangement','Main and aft foil geometry retained from R03','Concept model','TX18M HF R04 geometry check'],
   ['Exterior design','R04 reverse sheer, reverse-raked upper stem and tapered roof','Design direction confirmed','TX18M HF R04 exterior review']
  ]
 },
 'pilot-15': {
  intro: 'A 15-metre aluminium pilot launch study. The arrangement gives boarding, deck sightlines and a clear crew route equal weight with transit performance.',
  entries: [
   ['The boarding route','The paired boarding gates and continuous side access are concept features. Review alongside contact points, crew visibility, loading and recovery with the eventual operator.'],
   ['Transit and transfer are separate cases','Test channel, coastal and single-failure manoeuvres at representative loads. Passing a transit sea state does not establish a transfer limit.'],
   ['Propulsion and acceptance','The twin 750-class Volvo Penta IPS package is a study baseline, not an engine order. Compare an equivalent shaft-drive arrangement before selecting equipment.']
  ],
  facts: [
   ['Hull material','Welded marine aluminium','Study','Pilot 15 R02 design basis'],
   ['Beam','4.45 m study envelope; measurement basis to confirm','Study','Pilot 15 R02 design basis'],
   ['Speed target','30 kn, loaded calm-water study target','Target','Pilot 15 R02 acceptance work; not trial evidence']
  ]
 },
 '1771': {
  intro: 'A 7.1-metre aluminium transfer tender for ship-to-shore use. Separate transfer and day layouts share a low-profile inboard-waterjet platform.',
  entries: [
   ['The boarding route','Leave a clear route between working seats and the boarding area. Confirm mothership freeboard and alongside approach before finalising the interface.'],
   ['Garage and lifting checks','The garage opening, cradle, yacht crane reach and loaded lifting condition determine real compatibility. A length label alone is not a fit check.'],
   ['Transfer and day layouts','Review removable aft seating and clear stowage access for light stores. Capacity and operating limits stay pending until the arrangement is verified.']
  ],
  facts: [
   ['Hull material','Welded marine aluminium','Study','1771 DPB-01 Rev A'],
   ['Beam','2.65 m including fenders','Study','JT71 R01 design basis'],
   ['Engine rating','Pending commercial duty and installation review','Pending','1771 DPB-01 Rev A; no engine selected']
  ]
 },
 'fish-35': {
  intro: 'A 35-foot-class coastal fishing concept with a walkaround layout. The cockpit, access and working load govern the design before engine options are selected.',
  entries: [
   ['The working cockpit','Confirm crew movement around the console, gear stowage and catch handling before committing to a configuration.'],
   ['Loaded mission','Compare candidate propulsion on the same loaded duty. Do not infer range from engine power or an unverified test condition.'],
   ['Transport and launch','Check fendered beam, total loaded trailer mass and height against the intended route. Road transfer and owner towing are different use cases.']
  ],
  facts: [
   ['Beam','3.25 m concept width; transport envelope not verified','Study','Fish 35 R02 design basis'],
   ['Propulsion','Twin outboards are the baseline study','Study','Fish 35 R02 design basis'],
   ['Speed and range','No verified values','Pending','Loaded duty and trials not confirmed']
  ]
 },
 'et26': {
  intro: 'An electric harbour-tug design study. It asks whether one tug can meet an operator’s actual shift when the intended charge slot is missed.',
  entries: [
   ['Shift before specification','Use actual ship movements, peak power demand, standby and battery reserves to test fit to duty.'],
   ['Charging as a site interface','Verify berth access, utility supply and recharging windows separately from vessel equipment.'],
   ['Weight remains open','Do not present the options as validated operating limits or as a selected battery package.']
  ],
  facts: [['Installed battery capacity','Selection remains open; options not validated','Pending','Electric Fleet R02 / ET26 Emden development']]
 }
};

const byCategory = new Map(catalogue.map(([key,label,description]) => [key,{key,label,description}]));
export const categories = Object.freeze([...byCategory.values()]);
export const models = Object.freeze(modelRows.map(([slug,name,category,legacy,length,role,pages,propulsion]) => Object.freeze({
 slug,name,category,categoryName:byCategory.get(category).label,legacy,length,role,pages,propulsion,
 research:category==='research',
 canEnquire:slug!=='et26' && category!=='research',
 track:category === 'research' ? 'research' : 'fleet',
 previewStatus: slug === 'tx18m-hf' ? 'R04 exterior concept confirmed' : slug === 'et26' || category === 'research' ? 'Research study' : 'Concept',
 revision:slug==='tx18m-hf'?'TX18M HF R04 exterior':'R04 study'
})));
const modelMap = new Map(models.map(m => [m.slug,m]));
export const findModel = slug => modelMap.get(slug);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href = m => m.track === 'research' ? '/research/' + m.slug : '/models/' + m.slug;
const groupModels = key => models.filter(m => m.category === key);
const brief = m => editorial[m.slug]?.intro || m.role + ' concept. Review the intended duty, loading and approval route before fixing the layout or specifying equipment.';
const evidence = m => m.slug==='tx18m-hf' ? 'TX18M HF R04 exterior review' : m.slug==='pilot-22' ? '1212 Pilot 21 m design brief; legacy 22 m pages are historical' : 'Fleet Catalogue R04 pp. '+m.pages;
const pill = s => '<span class="badge">'+esc(s)+'</span>';
const crumbs = (extra='') => '<p class="breadcrumbs"><a href="/">Nexus Marine</a> / '+extra+'</p>';
const action = (to,label,style='dark') => '<a class="button '+style+'" href="'+esc(to)+'">'+esc(label)+'</a>';
const titleBlock = (sub,title,desc,crumb='') => '<section class="inner-hero section"><div class="shell">'+crumb+'<p class="kicker">'+esc(sub)+'</p><h1>'+esc(title)+'</h1><p class="lead">'+esc(desc)+'</p></div></section>';
const catalogueDisclaimer = 'Concept catalogue. Lengths retain their original reference basis; all technical values are provisional unless explicitly released.';

const deps = {
 pilot: 'M20 90h303l38-18 20 5-40 34H63L25 103zM94 89l33-12 13-30h105l52 42zM154 48l10-13h81l11 13M191 35V16m-19 7h38',
 tender: 'M19 89q54-3 90-18l218 2 40-14 15 4-32 43h-270L34 102zM111 73l25-23h85l32 23m-88-24 15-12h58m44 37v-10h28v10',
 fishing: 'M20 85l94-10 186 2 58-21 23 8-37 45-118 4-151-7-44-10zM160 77l11-26h69l14 26m-65-26 7-17h57l17 6m-5 0-3 36m-93-28-12-10h102m-137 38v-13h25',
 tug: 'M21 87h298l37-12h24l-28 30-58 12H83L28 104zM27 84V67l29-3h155v20m-89-15V35h88l34 33m-114-33V26h86l9 9m-61-9V10m-18 5h35',
 cabin: 'M20 89l95-15h185l58-13 24 9-41 38-73 6H96L27 101zM147 76l14-36h74l35 36m-104-39h67m-58 14h52m12 0 19 22',
 foil: 'M19 83h334l29-13-24 27H42l-18-5m80-10 22-25h110l26 25m-95 14-14 25h92l-15-25m-110 28h174'
};
const profileOf = cat => ({'tenders-chase':'tender',sportfishing:'fishing','pilot-boats':'pilot','electric-towage':'tug',research:'foil'})[cat] || 'cabin';
const mediaByModel = {
 'tx18m-hf':'/media/tx18m-hf-r04-quarter.webp',
 '1771':'/media/tender-1771-quarter.webp',
 '1771-carbon':'/media/tender-carbon-quarter.webp',
 'pilot-15':'/media/pilot-coastal-hero.webp',
 'fish-35':'/media/fish-35.svg',
};
const mediaURL = m => mediaByModel[m.slug] || null;
const mediaAltByModel = {
 'tx18m-hf':'Forward-quarter view of TX18M HF with its lowered cabin roof, reverse-raked stem, and fore and aft foils.',
 '1771':'Quarter-view concept illustration of the open 1771 transfer tender.',
 '1771-carbon':'Quarter-view concept illustration of 1771 Carbon underway.',
 'pilot-15':'Side-profile concept illustration of 1551 Pilot in coastal waters.',
 'fish-35':'Illustrative profile of the 1357 Fisher concept.'
};
const vesselArt = (m,large=false) => {
 const s=profileOf(m.category);
 const photo=mediaURL(m);
 return '<figure class="fleet-art '+(large?'fleet-art--large':'')+(m.slug==='tx18m-hf'?' fleet-art--tx18':'')+'"><div class="vessel-stage">'+
 '<svg viewBox="0 0 400 144" aria-hidden="true" focusable="false"><path d="M8 36h384M8 65h384M8 94h384M8 124h384M54 16v119m74-119v119m74-119v119m74-119v119m74-119v119" stroke="currentColor" opacity=".22" stroke-width=".5"/><path d="'+deps[s]+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 115h384" stroke="currentColor" opacity=".6" stroke-width=".7" stroke-dasharray="6 5"/></svg>'+
 (photo?'<img class="vessel-photo" src="'+photo+'" '+(large?'fetchpriority="high"':'loading="lazy"')+' alt="'+esc(mediaAltByModel[m.slug]||m.name+' concept illustration')+'" width="1200" height="760">':'')+
 '</div><figcaption>'+(photo?(photo.endsWith('.webp')?'Concept visualisation / not a photograph of a delivered vessel':'Concept illustration / not a certified drawing'):'Illustrative family profile / not to scale')+'</figcaption></figure>';
};
const modelCard = m => '<article class="card fleet-card"><a class="fleet-card-art" href="'+href(m)+'" aria-label="Open '+esc(m.name)+'">'+vesselArt(m)+'</a><div class="fleet-card-body"><p class="kicker">'+esc(m.categoryName)+'</p><h3><a href="'+href(m)+'">'+esc(m.name)+'</a></h3><p>'+esc(m.role)+'</p><p class="meta">'+esc(m.length)+'</p>'+pill(m.previewStatus)+'</div></article>';
const wrapGrid = ms => '<div class="grid fleet-grid">'+ms.map(modelCard).join('')+'</div>';
const marketGate = m => !m.canEnquire ? '<p class="muted">'+(m.slug==='tx18m-hf'?'In development. Exterior confirmation is not engineering or production approval.':'Research only.')+' No quote, reservation or order request is offered.</p>' : '<div class="actions">'+action(href(m)+'/request','Register interest','solid')+action('/compare?m='+m.slug,'Compare models')+(m.slug==='pilot-15'?action('/stories/the-pilot-run','Watch the pilot story'):'')+'</div>';
const chapterMenu = (selected='',base='/vessels') => '<nav class="chapter-nav" aria-label="Vessel families">'+(base==='/vessels'?'<a href="/vessels"'+(!selected?' aria-current="page"':'')+'>All families</a>':'')+
 categories.map(c=>'<a href="'+(base==='/catalogue'?'#'+c.key:base+'/'+c.key)+'"'+(selected===c.key?' aria-current="page"':'')+'>'+esc(c.label)+'</a>').join('')+'</nav>';
const normalised = value => String(value).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const matchModel = (m,query) => {
 const hay = normalised([m.name,m.legacy,m.slug,m.slug==='fish-35'?'5353 Fisher':'',m.role,m.categoryName,m.length,m.propulsion].join(' '));
 return normalised(query).split(/\s+/).every(t => hay.includes(t));
};

function finder(url, ckey) {
 const category = ckey ? byCategory.get(ckey) : undefined;
 if(ckey&&!category)return null;
 const q = (url.searchParams.get('q')||'').slice(0,100);
 const sort = url.searchParams.get('sort')||'family';
 let shown = models.filter(m => ckey ? m.category===ckey : (m.track!=='research'||Boolean(q.trim()))).filter(m=>matchModel(m,q));
 if(sort==='name')shown=shown.toSorted((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
 const labels=ckey?category.label:'Vessel finder';
 const intro=ckey?category.description:'Search by mission, vessel family or model. Compare development records by their stated measurement basis.';
 const base=ckey?'/vessels/'+ckey:'/vessels';
 return {title:labels,html:titleBlock('The fleet',labels,intro,crumbs(ckey?'<a href="/vessels">Vessels</a> / '+esc(labels):'Vessels'))+
 '<section class="section"><div class="shell">'+chapterMenu(ckey)+
 '<form action="'+base+'" method="get" class="finder-form"><label for="fleet-query">Find by model or mission<input id="fleet-query" name="q" type="search" maxlength="100" placeholder="e.g. 1551, harbour or 1771" value="'+esc(q)+'"></label><label for="fleet-sort">Sort<select id="fleet-sort" name="sort"><option value="family"'+(sort!=='name'?' selected':'')+'>Catalogue order</option><option value="name"'+(sort==='name'?' selected':'')+'>Model name</option></select></label><button type="submit" class="button dark">Apply filters</button>'+(q||sort==='name'?action(base,'Clear filters'):'')+'</form>'+
 '<div class="finder-line"><p>'+shown.length+' '+(shown.length===1?'study':'studies')+'</p>'+action('/compare','Compare models')+'</div>'+
 (shown.length?wrapGrid(shown):'<div class="card"><h2>No matching vessels</h2><p>Try a model code or a broader term.</p>'+action(base,'Reset search')+'</div>')+
 '<p class="muted catalogue-note">'+esc(catalogueDisclaimer)+'</p></div></section>'};
}

function scrollCatalogue() {
 const chapters=categories.map((c,i)=>'<section class="section catalogue-chapter" id="'+c.key+'"><div class="shell"><p class="kicker">Chapter '+String(i+1).padStart(2,'0')+'</p><h2>'+esc(c.label)+'</h2><p>'+esc(c.description)+'</p>'+action('/catalogue/'+c.key+'/1','Read chapter page by page')+wrapGrid(groupModels(c.key))+'</div></section>').join('');
 return {title:'Fleet catalogue',html:titleBlock('Catalogue / R04 basis','Fleet catalogue','One full scroll or one spread at a time. Both modes open the same model studies.',crumbs('Catalogue'))+
 '<div class="shell"><p class="muted catalogue-note">'+esc(catalogueDisclaimer)+'</p>'+chapterMenu('','/catalogue')+'</div>'+chapters};
}

const sequence=categories.flatMap(c=>groupModels(c.key).map((m,n)=>({m,c,n:n+1})));
const spreadURL = s => '/catalogue/'+s.c.key+'/'+s.n;
function spread(ckey,raw) {
 if(!/^[1-9][0-9]*$/.test(raw))return null;
 const index=sequence.findIndex(s=>s.c.key===ckey&&s.n===Number(raw));
 if(index<0)return null;
 const s=sequence[index],{m,c,n}=s;
 const prev=sequence[index-1],next=sequence[index+1];
 return {title:m.name+' / catalogue spread',html:titleBlock('Catalogue / spread '+(index+1)+' of '+sequence.length,m.name,m.role,crumbs('<a href="/catalogue">Catalogue</a> / '+esc(c.label)))+
 '<section class="section"><div class="shell"><nav class="spread-nav" aria-label="Catalogue spread navigation">'+(prev?action(spreadURL(prev),'← Previous'):'<span>First spread</span>')+action('/catalogue#'+c.key,'Chapter index')+(next?action(spreadURL(next),'Next →'):'<span>Last spread</span>')+'</nav>'+
 '<div class="spread-grid">'+vesselArt(m,true)+'<article class="card"><p class="kicker">'+esc(c.label)+' / '+n+'</p>'+pill(m.previewStatus)+'<h2>At a glance</h2><p>'+esc(brief(m))+'</p><dl><dt>Length reference</dt><dd>'+esc(m.length)+'</dd><dt>Propulsion basis</dt><dd>'+esc(m.propulsion)+'</dd></dl>'+action(href(m),'Open vessel study','solid')+'</article></div><p class="muted catalogue-note">'+esc(catalogueDisclaimer)+'</p></div></section>'};
}

function comparative(url) {
 let ids=url.searchParams.getAll('m').slice(0,8).flatMap(x=>x.slice(0,96).split(','));
 ids=[...new Set(ids.filter(x=>modelMap.has(x)))].slice(0,3);
 const selected=ids.map(id=>modelMap.get(id));
 const options=index => '<option value="">Select a vessel</option>'+models.map(m=>'<option value="'+m.slug+'"'+(ids[index]===m.slug?' selected':'')+'>'+esc(m.name+' / '+m.categoryName)+'</option>').join('');
 const rows=[
  ['Study state',m=>m.previewStatus],
  ['Mission',m=>m.role],
  ['Length as stated',m=>m.length],
  ['Propulsion basis',m=>m.propulsion],
  ['Evidence',evidence]
 ];
 return {title:'Compare vessels',html:titleBlock('Fleet tools','Compare vessel studies','Place up to three records side by side. A hull length and an overall length are not directly interchangeable.',crumbs('<a href="/vessels">Vessels</a> / Compare'))+
 '<section class="section"><div class="shell"><form method="get" action="/compare" class="finder-form"><fieldset><legend>Select up to three vessels</legend><div class="compare-choices">'+[0,1,2].map(i=>'<label for="compare-'+i+'">Vessel '+(i+1)+'<select id="compare-'+i+'" name="m">'+options(i)+'</select></label>').join('')+'</div><div class="actions"><button type="submit" class="button dark">Update comparison</button>'+action('/compare','Clear')+'</div></fieldset></form>'+
 (selected.length?'<div class="table-scroll" tabindex="0" role="region" aria-label="Vessel comparison table"><table class="spec-table"><caption>Nominal or study data; no performance ranking.</caption><thead><tr><th scope="col">Catalogue field</th>'+selected.map(m=>'<th scope="col"><a href="'+href(m)+'">'+esc(m.name)+'</a></th>').join('')+'</tr></thead><tbody>'+rows.map(([k,format])=>'<tr><th scope="row">'+esc(k)+'</th>'+selected.map(m=>'<td>'+esc(format(m))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p class="muted">Select vessels above to create a shareable comparison.</p>')+
 '</div></section>'};
}

const tx18Views = `<section class="section tx18-detail-views" id="exterior-views"><div class="shell"><p class="kicker">R04 / Exterior views</p><h2>Review the new profile</h2><p>Both views come from the same editable concept model. Select an image for the full view.</p><div class="tx18-view-grid">
 <figure><a href="/media/tx18m-hf-r04-side.webp" aria-label="Open full R04 broadside"><img src="/media/tx18m-hf-r04-side.webp" width="1700" height="726" loading="lazy" alt="Orthographic broadside showing the descending forward sheer and lower forward roof."></a><figcaption>01 / True broadside</figcaption></figure>
 <figure><a href="/media/tx18m-hf-r04-plan.webp" aria-label="Open full R04 plan view"><img src="/media/tx18m-hf-r04-plan.webp" width="1700" height="741" loading="lazy" alt="Orthographic top view showing the forward deck, enclosed cabin and aft boarding deck."></a><figcaption>02 / Exterior plan</figcaption></figure>
 </div></div></section>`;

function detail(m) {
 const product=editorial[m.slug]||{};
 const facts=[
  ['Length reference',m.length,'Study',evidence(m)],
  ['Propulsion concept',m.propulsion,m.propulsion==='Propulsion not released'?'Pending':'Study',m.slug==='tx18m-hf'?evidence(m):'Fleet Catalogue R04 and catalogue planning basis'],
  ...(product.facts||[]),
  ['Operating limits, conformity and lead time','Not released','Pending','Requires engineering, market and production review']
 ];
 const entries=product.entries||[
  ['Working arrangement','Confirm the operator’s duty, loading condition and work area before a specific layout is fixed.'],
  ['Technical evidence','Use the source labels and stated measurement basis. An indicative layout is not evidence of testing.']
 ];
 return {title:m.name,html:titleBlock(m.categoryName,m.name,brief(m),crumbs('<a href="/vessels">Vessels</a> / <a href="/vessels/'+m.category+'">'+esc(m.categoryName)+'</a> / '+esc(m.name)))+
 '<section class="section vessel-detail"><div class="shell"><div class="product-spread"><div>'+vesselArt(m,true)+'</div><div class="product-brief"><p class="kicker">'+esc(m.role)+'</p>'+pill(m.previewStatus)+'<p class="length-display">'+esc(m.length)+'</p><p class="muted">Catalogue reference / not a verified dimension</p>'+marketGate(m)+'</div></div>'+
 '<nav class="chapter-nav model-index" aria-label="About this model">'+(m.slug==='tx18m-hf'?'<a href="#exterior-views">Exterior views</a>':'')+'<a href="#arrangement">Arrangement</a><a href="#specifications">Specifications</a><a href="#model-limitations">Release status</a></nav></div></section>'+
 '<section class="section" id="arrangement"><div class="shell"><p class="kicker">Design intent</p><h2>Inspect the working arrangement</h2><div class="grid vessel-details">'+entries.map(([h,t],i)=>'<details class="card"'+(i===0?' open':'')+'><summary>'+esc(h)+'</summary><p>'+esc(t)+'</p></details>').join('')+
 '</div></div></section>'+(m.slug==='tx18m-hf'?tx18Views:'')+'<section class="section" id="specifications"><div class="shell"><p class="kicker">Engineering evidence</p><h2>Model specifications</h2><div class="table-scroll" tabindex="0" role="region" aria-label="Model specification table"><table class="spec-table"><caption>Study and target values are not certified results.</caption><thead><tr><th scope="col">Field</th><th scope="col">Value and basis</th><th scope="col">Status</th><th scope="col">Source</th></tr></thead><tbody>'+
 facts.map(([k,v,s,p])=>'<tr><th scope="row">'+esc(k)+'</th><td>'+esc(v)+'</td><td>'+pill(s)+'</td><td>'+esc(p)+'</td></tr>').join('')+'</tbody></table></div></div></section>'+
 '<section class="section" id="model-limitations"><div class="shell"><p class="kicker">Development record</p><h2>Release status</h2><p>'+esc(catalogueDisclaimer)+'</p><p>Legacy reference: '+esc(m.legacy)+'. Display name is not a new engineering identifier.</p>'+marketGate(m)+'</div></section>'+
 (groupModels(m.category).length>1?'<section class="section"><div class="shell"><p class="kicker">Same family</p><h2>Related vessel studies</h2>'+wrapGrid(groupModels(m.category).filter(x=>x!==m).slice(0,3))+'</div></section>':'')};
}

export function renderFleet(url){
 const path=url.pathname.replace(/\/+$/,'')||'/';
 if(path==='/vessels')return finder(url);
 if(path==='/catalogue')return scrollCatalogue();
 if(path==='/compare')return comparative(url);
 let match=path.match(/^\/vessels\/([a-z0-9-]+)$/);
 if(match)return finder(url,match[1]);
 match=path.match(/^\/catalogue\/([a-z0-9-]+)\/([0-9]+)$/);
 if(match)return spread(match[1],match[2]);
 match=path.match(/^\/(models|research)\/([a-z0-9-]+)$/);
 if(match){
  const m=modelMap.get(match[2]);
  if(!m||href(m)!==path)return null;
  return detail(m);
 }
 return null;
}
