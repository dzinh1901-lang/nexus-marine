# Nexus Marine R06 showroom review

## Scope

This draft adapts the public Meridian homepage for the Nexus fleet. It keeps the existing Node and SQLite application, Nexus media, catalogue and model-specific enquiry routes. The source mapping is in [SOURCE-BASIS-R06.md](SOURCE-BASIS-R06.md).

- The homepage links the 1551 Pilot and the fleet separately. Navigation changes on scroll, supports keyboard operation and offers a fallback without JavaScript.
- Search and both catalogue views cover 20 fleet concepts and two research entries. Comparison keeps 1771 and 1771 Carbon distinct.
- TX18M HF uses the R04 concept views and stays separate from 1331 Foil. Neither research entry accepts requests. The local enquiry flow stores synthetic review data only.
- This review includes no Meridian portal, private records, upstream Git history, deployment configuration or external communications.

## Checks on 17 December 2026

| Check | Result |
| --- | --- |
| Build and automated tests | Passed on Node 24.24.0, 20 of 20 tests |
| HTTP navigation and media | 119 resources, zero broken links or anchors |
| Source mapping | All 13 files matched the pinned signed commit |
| Desktop comparison | Live Meridian homepage and project page checked against R06 captures |
| Current end-to-end browser run | Pending because the local Chromium executable was unavailable |

## Review boundaries

Use a separate private Nexus repository and keep the change in a draft PR. Check the target branch and deployment integrations before pushing. Do not merge or deploy this review. The full browser test runs against an isolated local instance using synthetic data.

Before public release, verify product claims, engineering limits and media rights. Arrange managed authentication, durable storage, access controls, privacy terms, backups, monitoring and release approval. This review takes no orders or payments and sends no email.
