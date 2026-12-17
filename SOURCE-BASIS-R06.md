# Nexus Marine R06 · authenticated public-source port

This source tree is for private Nexus review. Meridian remains read-only.

## Source and boundary
- Meridian: `dzinh1901-lang/meridian-yacht-atelier` (private; default branch `main`).
- Verified HEAD on 17 December 2026: `cf0d581764d327009ba9d958eca93b75c4a08ac0`.
- Git tree: `fa37658f8fa059bcdafb4ae0bac37882017feecf`.
- R05 archive SHA-256: `b2094e7018668c050694a3beea200a9818b0d19cead17b400749b4e611f4b601`.
- The authenticated GitHub API supplied the signed commit, its complete tree and the mapped source files. GitHub reported a verified signature. The local check reproduced the commit ID, verified all 497 tree hashes and compared all 13 mapped files byte for byte by Git blob ID in a sparse checkout. The checkout used a local cache because direct GitHub Git transport lacked credentials. The cache and its history are excluded from Nexus.
- On 17 December 2026 the live [homepage](https://www.meridianyachtatelier.info/) and [Meridian Explorer page](https://www.meridianyachtatelier.info/project/meridian-explorer-130m) were compared with existing R06 desktop captures. The homepages share a full-width hero, a lower-left heading, separate discovery and scroll actions, and a light project section. Meridian's header turned solid on scroll. Nexus retains its own navigation, local media and vessel detail pages. The 1551 Pilot page prioritises specifications and comparisons while Meridian opens with a full-width project image.
- R05 uses native Node/SQLite and server-generated HTML; keep this stack to retain the full catalogue, request validation and 17 regression tests. Translate React/Wouter navigation and public editorial geometry to local HTML, CSS and native JS. This is a deliberate compatibility decision, not a framework-level clone.
- No upstream assets, private project records, history, client portal, server/API modules, credentials, environment files, database, workflows, or deployment settings were imported. Existing R05 assets and local request backend remain intact.

## Component map (actual pinned Git blobs)
| Meridian path under `client/src/` | Blob SHA | Nexus adaptation |
|---|---|---|
| `pages/Home.tsx` | `032e3e6166e518bc3c34db098510e98ee1456193` | `shell.mjs` hero, grid, operations, research, perspective, process, enquiry, footer; no portal or floating client action |
| `components/Navigation.tsx` | `5a5550719f5e437f4cca579076277a7d413071b8` | `public-navigation.mjs`, `public/site.js`: >60px scroll threshold, cinematic/solid states, full-screen native modal, collapsible fleet links, Escape/close and focus restoration, no portfolio hook |
| `lib/dialogFocus.ts` | `4c366c44c2ca38b456af3f83a9252533b0d3ece4` | `public/site.js`: source keyboard containment logic adapted to native browser events |
| `components/sections/HeroSection.tsx` | `df1e78adf7266ab30d04182449ee8ac40bf6c4ec` | `shell.mjs`, `public/site.css`: explicit veil, low-left display type, independent vessel and scroll actions; original Nexus stills |
| `components/sections/ProjectsSection.tsx` | `5c3fc5a08d661e96f9e960546d708184bd0a34a4` | Retained R05 selected studies grid and local vessel links; aligned 1551 Pilot image with its homepage lead |
| `components/sections/StudioSection.tsx` | `84467681fff863c37ebf42c21deaf9c0d1fc358a` | `shell.mjs`: split operations section |
| `components/sections/PhilosophySection.tsx` | `1c25c4d12ad24e660172d7a40c4babdc6b946228` | `shell.mjs`, `public/site.css`: dark operating perspective with two principles and support link |
| `components/sections/ProcessSection.tsx` | `87c6595a2249a478498a2c237f93ce8f305e14c0` | `shell.mjs`, `public/site.css`: heading/action, phase rules and visible evidence qualification |
| `components/sections/DeferredContactSection.tsx` | `7812bf903a7cdceb14b22f4abe91eee60d06c700` | Retain local enquiry anchor and vessel-specific intake; no Meridian form or deferred API imported |
| `components/Footer.tsx` | `e257fa898ff93e22576020fed250c2785ac84271` | Retain R05 footer and inner-page operating-brief invitation; no client portal |
| `styles/app-design.css` | `9339e9ae605fd67bca218b6ca2893161490255f0` | Selective nav, modal, hero veil, responsive and focus rules ported to `public/site.css` |
| `components/public/public-pages.css` | `d117ebd8a2432f527fd01f68c593a039ea5bd736` | Selective editorial hierarchy, philosophy principles and process heading rules |
| `index.css` | `95655ff4a79d82add64207d0651be7922ebb1d44` | Existing local serif/sans system and reduced-motion rules; no new fonts or third-party requests |

## Verification

The complete R06 application passed the build and all 20 Node tests on Node 24.24.0. A fresh HTTP crawl found 119 distinct local resources and zero broken links or anchors. Synthetic enquiry submission and duplicate handling passed in the HTTP tests.

The earlier R06 report recorded 87 successful offline Chromium and HTTP checks. Those earlier screenshots use local assets embedded into server responses. This run could not repeat the full browser journey because the local Chromium executable was missing. Use the browser script on an isolated local test database for that separate check.
