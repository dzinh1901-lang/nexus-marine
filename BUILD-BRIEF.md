# NEXUS MARINE | DIGITAL SHOWROOM
## Full-stack website plan · R02 · Internal review

### 1. What to build

A separate Nexus Marine vessel showroom and buying workspace. Nexus Group remains the corporate and cross-business site; Meridian Yacht Atelier stays separate. Use a dedicated repository, deployment and hostname once naming, ownership and deployment access are verified. Link back to Nexus Group, but do not copy the Group’s content or use the Aurelean workspace as the vessel backend.

**Design idea: The Working Deck.** Let the visitor experience a design from its point of work: boarding on a pilot launch, lifting a yacht tender, handling catch on a sportfisher, or making the charging window on an electric harbour tug. The film earns attention; the model page answers engineering and buying questions. Lead copy direction: **“Vessels designed around the work.”** Describe what each model is designed to do, not what has already been delivered or approved.

**One catalogue dataset, three ways to use it:**
1. **Finder:** sortable category grid, text search, URL-backed filters and compare up to three models. Fast path for operators, procurement and returning buyers.
2. **Scroll catalogue:** an editorial HTML catalogue with linked chapters and individual product links, optional scroll progress, plain headings and normal back/forward behaviour. Default catalogue view, not an embedded PDF.
3. **Page-by-page catalogue:** navigable spreads at stable URLs, with a contents index, previous/next, current spread count, keyboard/touch support and a return-to-finder link. Use paired image and specification spreads on desktop, one page at a time on phones. Keep a revisioned accessible PDF as a download, not the primary interface. No forced flip animation, PDF-gated content, or swipe-only controls.

### 2. Reference review and application

I revisited the chapter and transcript notes for [Codex Community’s design walkthrough](https://www.youtube.com/watch?v=RGWXVbkrYKM). This is a transcript/chapter-based review, not a frame-by-frame audit. Use patterns, not copied design or media:
- **Lusion 0:00 and KPR 2:55:** depth through composed layers. Use real water, hull and working gear layers around a stable silhouette. No continuous pointer tracking or oversized WebGL entrance.
- **Mana 1:35 and Mammut 6:11:** imagery and movement should demonstrate the product. Show a pilot transfer layout or tender boarding sequence, then let visitors inspect a still, profile or layout. Do not imitate scroll locking.
- **Wix Studio 4:35, Chugi Yoo 7:54 and Synchronized 10:58:** clear grid, editorial pacing and a distinct typography hierarchy. Use shifts in light/dark sections, much quieter page transitions and a consistent label system.
- **Prometheus Fuels 9:09, Pioneer 11:57 and Noomo 13:13:** use narrative and interactive inspection where the outcome is useful. Let a user choose the deck or technical overlay; leave scrolling in their control and show all information without animation.
- **Crescente 15:14:** go directly from a product to the next useful action. Nexus Marine should put **Request a quote** or **Register interest** beside each relevant model, never a generic retail cart.

Market references: [Damen](https://www.damen.com/vessels) for mission-based categories and lifecycle service; [Axopar](https://www.axopar.com/) for sibling variants, configuration and sea-trial enquiries; [Artemis EF-12 Pilot](https://www.artemistechnologies.co.uk/ef-12-pilot/) for explaining electric operation alongside specifications and use cases. Do not borrow names, performance claims, trade dress or logos.

### 3. Catalogue map and individual product pages

Private input: Nexus Marine Fleet Catalogue R04, pp. 3 and 61–62. It contains **20 vessel concepts plus one Electric Foil research entry**. These are review records, not a public order book. Seed individual private routes first. One model identity can appear in multiple navigation paths but should have one canonical product page.


| Category | Previous name | New display name | Length reference | Naming basis |
|---|---|---|---|---|
| Tenders & chase | 1771 | **1771** | 7.10 m overall | Legacy signature; 7.1 m family origin |
| Tenders & chase | 1771 Carbon | **1771 Carbon** | 8.50 m nominal overall | Retain family name; not a 7.1 m hull |
| Tenders & chase | CB42 | **2424 Chase** | 12.80 m hull only | 42 ft class |
| Sportfishing | Fish 35 | **1357 Fisher** | 10.60 m concept length | 35 ft class |
| Sportfishing | SF38 | **8383 Sportfisher** | 11.58 m hull only | 38 ft class |
| Sportfishing | SF44 | **4444 Sportfisher** | 13.41 m hull only | 44 ft class |
| Maritime safety & support | JT71-P | **1717 Harbour Transfer** | 7.10 m overall study | 7.1 m → 71 decimetres; repeat reversed 71 |
| Maritime safety & support | P38 | **8383 Safety** | 11.58 m hull only | 38 ft class |
| Maritime safety & support | P44 | **4444 Safety** | 13.41 m hull only | 44 ft class |
| Pilot boats | 1414 | **1414** | 41 ft overall | Legacy signature; 41 ft class. Display role as Pilot. |
| Pilot boats | Pilot 13 | **1331 Pilot** | 13.20 m bare hull | 13 m class |
| Pilot boats | Pilot 15 | **1551 Pilot** | 15.00 m bare hull | 15 m class |
| Pilot boats | Pilot 18 | **1881 Pilot** | 17.50 m bare hull | 18 m class |
| Pilot boats | Pilot 22 (legacy) | **1212 Pilot** | 21.00 m nominal design length | 21 m class |
| Harbour & cabin | Harbour 31 | **1313 Harbour** | 9.45 m nominal length | 31 ft class |
| Harbour & cabin | Service 36 | **6363 Service** | 11.00 m study length | 36 ft class |
| Harbour & cabin | Response 42 | **2424 Response** | 12.80 m study length | 42 ft class |
| Harbour & cabin | Cabin 42 WAC | **2424 Walkaround** | 12.80 m study length | 42 ft class |
| Harbour & cabin | Cabin 42 FC | **2424 Full Cabin** | 12.80 m study length | 42 ft class |
| Electric towage | ET26 | **2662 Electric Tug** | 26.0 m over fenders | 26 m class; same record in both catalogues |
| Research | Electric Foil | **1331 Foil** | 12.80 m study envelope | 13 m class; research only |

## Private electric development crosswalk
ET26 is already **2662 Electric Tug**, so do not create a second entity. The following are working names only. Electric Fleet R02 confirms these study IDs and types, not all lengths. Do not publish an inferred length from a study ID.

| Study ID | Working name | Basis |
|---|---|---|
| EW16 | **1661 Electric Utility** | 16 m class working proposal |
| EC20 | **2002 Electric Cargo** | 20 class suggested by study ID; length to verify |
| EM12 | **1221 Electric Mooring** | 12 class suggested by study ID; length to verify |
| EP15 | **1551 Electric Pilot** | 15 class suggested by study ID; length to verify; not 1551 Pilot |
| ES24 | **2442 Electric Service** | 24 class suggested by study ID; length to verify |
| EF30 | **3003 Electric Ferry** | 30 class suggested by study ID; length to verify |

Use the new display name on every high-level surface and the immutable working slug for lookup. The accompanying register is authoritative for labels and aliases. Lead with 1551 Pilot, 1771 and 1357 Fisher for three different buyer journeys; this is a private review, not a decision about commercial availability. Prove the find → understand evidence → submit → receipt → staff queue path with a duplicate-retry check before optional portal, dealer or registration features.

### 4. Routes and navigation

- **Public:** /, /vessels, /vessels/[category], /models/[slug], /compare, /catalogue, /catalogue/[chapter]/[spread], /technology, /build-and-delivery, /support, /resources, /news, /events, /dealers, /contact, /about, /privacy, /terms, /accessibility. Empty dealer/event/stock lists communicate no verified entries; no dummy addresses, inventory or lead times. Research under /research/[slug].
- **Product flows:** /models/[slug]/configure, /models/[slug]/request/[intent]. Intent = interest, quote, demo, or order-request, validated against model revision and market. URLs may prefill model/variant and intent, never personal information.
- **Optional authenticated buyer portal:** /account/requests, /account/requests/[reference], /account/vessels and /account/registration. Guest browsing and enquiry never require login. Owner registration is distinct from registering interest and needs secure ownership/serial verification after delivery.
- **Staff:** draft/review/publish models and assets, lead triage, quote and order-request queues, service records and audit views. No public access to these routes, even in preview.
- Desktop header Fleet, Catalogue, Technology, Support, Contact. Mobile compact menu, optional single model CTA when the page footer or modal is not in view. Search and comparison remain reachable without animation.

### 5. Model page and media system

Order: breadcrumb and status → approved model hero/art label → short mission statement → headline figures with basis → deck/gallery inspection → variants → technical tables → limits/validation → build & support → revisioned downloads → related models → model-specific CTA. Tabs can enhance anchor links; specs must remain HTML, searchable and printable.

**Specs:** dimension basis (moulded, overall, incl. fenders, with propulsion where applicable); displacement/load condition; hull/material; engine/drive options and rating basis; payload and occupancy; speed/range/endurance with load, consumption, reserve and test conditions; transport and haul-out envelope; electrical system; application limits; survey/class applicability; options; conditional lead time and tolerances from approved build documents only. Display verified, target, illustrative, or pending at row level. A stated hull length is not converted into a claimed overall length. Never invent stock, running cost, approvals, ratings or build dates. Keep engineering-only data private.

**Visual design:** Nexus family petrol #091923, chalk #F8F7F3, sea glass #DCE8E8 and amber #EFB372, plus muted graphite. Large restrained serif for editorial headings, neutral sans for UI, mono for datums and revision labels. Glass buttons retain high-contrast fills and bevels. Use 12/8/4 columns, eight-pixel spacing base, fluid typography, wide photography, and 44 px project touch-target baseline.

**Media per model:** hero wide + phone-safe crop, profile, bow/stern quarter, overhead deck, relevant working detail, one primary GA or simplified layout if cleared, reference-based configuration variants, film poster, captions and transcript. Hotspots have an equivalent numbered list and work via touch/keyboard. Examples: gate/sightlines on pilots, garage and lift packaging on 1771, deck/catch handling on fishing boats, berth/energy diagram for ET26. No fictional sea trial, delivery, named partner or verified geometry from a concept render. A true orthographic view must come from approved drawings, not a perspective crop.

**Motion:** subtle authored SVG or silent 6–10 s ambient sequence on showroom landing, static poster by default on small screens/reduced motion/data saver as feasible. One 35–60 s user-started film per priority model after rights/approvals; do not load all films on entry. Animate clip/opacity occasionally, never content position or scroll speed. Native controls, captioned audio, transcript, pause, aspect-ratio reservation and responsive formats. Optional 3D viewer later, on demand only, for approved public meshes. Provide no-WebGL and no-JS still/HTML alternatives. Media register: asset ID, model revision, view/crop, alt text, caption, provenance, rights, expiry, review owner, placeholder/development/public status.

### 6. Real enquiry, registration and order-request flow

| Intent | User action | Commercial consequence |
|---|---|---|
| Register interest | Contact, market, model and intended use | Marketing permission optional and separate; no purchase, hold or queue position |
| Request a quote | Model/revision, variant, duty, quantity, delivery region and required window | Qualification then human-issued, revisioned quote, subject to availability |
| Request a demo/sea trial | Availability preference, market and model | Hide where no verified opportunity exists. Submission does not confirm a booking |
| Submit order request | Sign in or verify email; reference current quote; reconfirm exact model, configuration, delivery market and nominated contact | Non-binding request unless and until the applicable contract is signed. No deposit, e-signature, charge or production slot by default |
| Register delivered vessel | Secure portal: serial/hull identifier, owner verification and purchase proof if needed | Staff verifies entitlement; no authority submission, warranty activation or ownership change by default |

Progressive form: choose route → confirm configuration or mission → contact and permission → review → receipt. Show only mission-relevant fields: pilotage requires duty/operating waters; tender requires host yacht and approximate garage/lift context; fishery requires intended use; electric requires shift and charging access. Do not accept sensitive attachments in public forms. Invite scoped private upload only after staff qualification. Allow optional session-only shortlist/configuration and email-verified draft resume; no personal information in URLs or analytics.

Status machine: received → under review → clarification → qualified/not proceeding → quote draft → quote issued → expired, superseded or order requested → commercial review → separately contracted. Separate service cases and post-delivery registration. Immutable snapshot of submitted revision, configuration and consent; staff approval before changes that affect price or availability. An idempotent browser retry returns the same reference after durable persistence. A failed notification never invents a receipt or loses the request. Non-binding language appears beside submit and in the acknowledgement.

### 7. Proposed technical stack and operations

- **Web:** current stable Next.js App Router + TypeScript on a separate Vercel project; pin versions after checking official docs at build time. Pre-render public catalogue and model pages from revisioned data; server-render account/ops. API route handlers for requests and portal actions. Static fallback and print layouts.
- **Data/auth:** Postgres, with managed Auth and private object storage (Supabase is the default candidate). Scoped RLS, staff SSO/MFA, least privilege; service credentials server-only. No public anonymous lookup that reveals personal or quote history. Private staging access plus noindex; noindex alone is not access control.
- **Entities:** category, model, model_revision, spec_evidence, variant, option/compatibility, approved_asset, catalogue_edition/spread, market/availability, contact, organisation/member, request + sealed request_snapshot, quote/revision, status_event, registration, service case, consent event, attachment, outbox and audit. Unique model identity; immutable published revision; explicit current pointer; archive and redirect superseded slugs without breaking shared links.
- **API examples:** GET /api/catalogue; POST /api/requests; GET /api/account/requests/[reference]; POST /api/requests/[reference]/order after ownership and current-quote validation. Server owns all variant, revision, intent, price and permissions checks. Return validation error, conflict, rate limit or unavailable states as such. Use a transactional outbox and verified webhook/notification retries; no real CRM or external mail in review mode. Categorise leads by region and intent; staff owns response. CRM integration adapter, separate consent for marketing, no PII in telemetry. No customer pricing logic leaked into public JavaScript.
- **Governance:** editorial review → technical approval → legal/rights check → publish. Redact export-sensitive and controlled documentation. Sales and edit access distinct from customer access. Add rate limiting, sanitised filenames and private upload quarantine, retention/deletion, backups and restore drill, monitoring and incident ownership. Segment jurisdiction, currency/tax and translations to approved markets; do not advertise service territory until staffed. Public SEO uses canonical URLs, sitemap only for approved pages and factual metadata; do not markup concepts as purchasable offers.

### 8. Delivery plan and stop/go gates

1. **Intake and identity:** import and reconcile the 20 + 1 records; agree nomenclature, evidence status and private versus public scope. Mark latest controlled technical data separately from R04 narrative.
2. **Design and seeded review:** build both catalogues, filters, comparison, two or three representative deep pages, and template-driven private pages for all mapped concepts. Add actual prototype motion and placeholders. Test phone and desktop, keyboard and motion preference.
3. **Transactional staging:** real database, account and staff roles, non-binding enquiry/order, private registration workflow, request receipts and retry/outbox. Isolate test environment from live staff and customers.
4. **Release preparation:** approved first models/assets, qualified demonstrator data, approved pricing/lead time rules, legal copy, receiver and staff queues, operator acceptance and rollback rehearsal. Publish only individually cleared model revisions. No payment/deposit until separately authorised and contract process, taxes, refunds, provider and finance controls are signed off.
5. **Expansion:** service case tracking, manuals and spares, product passport, approved dealer locator and demo inventory, localisation, fleet procurement packages, vetted 3D viewers. Give dormant features explicit flags and no misleading buttons.

**Acceptance:** 20 distinct canonical private seed pages + 1 distinct research entry; ET26 not duplicated; both catalogues resolve the same revision; filtered compare never mixes measurement basis silently; every model shows correct intent gates; request and portal isolation tested; no exposure of drafts/assets/customer data; no duplicate receipt on retry; keyboard and reduced-motion tests; no forced autoplay, empty page or dead CTA; browser journeys at 390/768/1440 px; core page no horizontal overflow. Target WCAG 2.2 AA subject to testing and maintain performance budgets (e.g. 250 KB compressed JS, 350 KB hero still, no film preload as project targets; measure, report and remedy misses). Release documentation includes staging demo evidence, migrations, seed/export, runbook, asset/claims register, known gaps, and rollback steps. A functioning private preview is not commercial launch approval.
