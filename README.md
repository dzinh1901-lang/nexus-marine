# Nexus Marine · Editorial showroom
R06 is a standalone concept showroom for Nexus Marine.

## Vercel
The Nexus Marine project serves static files from `public/` and sends page requests to `api/showroom.js`. The function uses the same page renderers as the local server. Fleet search and comparisons use the original query string. All pages retain the R06 noindex setting.

Public enquiry forms demonstrate the workflow entirely in the browser. Form posts are disabled and the deployment has no staff route or SQLite dependency. Use fictional details. The following queue instructions apply only to the local review server.

## Run locally
Requires Node 22.13+ with node:sqlite enabled (Node 22.16 used for R06 review).
No npm dependencies. Run:
```sh
npm run build
npm test
npm start
```
The app binds to localhost by default. Use sample data only. The staff queue is disabled until you set a unique `NM_STAFF_PASSWORD` of at least 12 characters in your environment, then restart. The local staff username is `staff`; open `/staff` in the same preview. For local environment files, use `node --env-file-if-exists=.env server.mjs`. The default review database is `.data/requests.sqlite`. Set `NM_DB_PATH` to use a separate test file. Nothing is emailed or routed to a CRM.

## Review journeys
- Homepage → Fleet → search with a new name or original project code → inspect model.
- Catalogue → scroll chapters or switch to individual spreads → open model → compare up to three models.
- 1551 Pilot, 1771 and 1357 Fisher have priority editorial detail. Others are still private concepts. ET26 and Electric Foil do not take requests.
- An interest request is not a quote, order, reservation, booking, or deposit. A successful database write returns a reference; retrying the same signed form does not duplicate the queue entry.
- R02 naming crosswalk is in `catalogue-names.csv`. Actual technical dimensions retain their original basis. Concept imagery is not approved survey or engineering evidence.

## Boundaries
This is the first working vertical slice. Local Basic authentication and SQLite are for private review only, not public deployment. Before collecting real enquiries, use managed authentication, TLS, tenant and staff access controls, durable managed database, notifications/outbox, rate limiting and approved privacy and data retention. Verify naming, catalogue claims, all approved media, operational staffing and separate deployment ownership. Quote approvals, a customer portal, formal order requests, owner registration, commerce, and production integrations are not part of this release. See BUILD-BRIEF.md for full intended scope. No external email or account action is enabled.

## R03 Meridian-based review
The reference is the live Meridian Yacht Atelier .info portfolio. This uses its editorial composition and section order, not its source code, copy, images or portal. The Nexus vessel database, catalogue IDs and enquiry routing remain independent. Primary navigation opens the fleet and live local model routes; the film remains an optional editorial story.

Review links: `/` → `/vessels` → `/models/pilot-15` → `/models/pilot-15/request`. Check `/catalogue`, `/compare?m=1771&m=1771-carbon` and `/research/electric-foil` as separate paths.

## R04 showroom update: TX18M HF
The owner confirmed TX18M HF exterior revision R04 as the concept design baseline on 17 December 2026. The public-facing review copy distinguishes design confirmation from technical approval. It makes no certification, performance, price or availability claim.

Review `/` → **TX18M HF** → `/research/tx18m-hf`; the separate 1331 Foil remains at `/research/electric-foil`. TX18M HF also appears in the Research catalogue and search. No sales intake route is enabled. The three WebPs derive from the R04 model, not sea trials. Editable naval design inputs are not part of this website package.

## R06 source integration

This is the complete R06 source tree. It includes the R05 assets and the applied R06 changes. Run the commands above directly from this directory. The local review starts at http://127.0.0.1:4173/.

See [SOURCE-BASIS-R06.md](SOURCE-BASIS-R06.md) for the 13 verified Meridian references and [PULL-REQUEST.md](PULL-REQUEST.md) for the draft review, validation results and remaining checks.
