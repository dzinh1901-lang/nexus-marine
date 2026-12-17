# Nexus Marine R05 · Meridian public-source adaptation

R05 adapts selected components inspected through the authenticated connector on the
private Meridian repository's default branch. This is not a full Git clone or a
fork of Meridian. R05 carries no Meridian assets, client or project data, portal,
secrets, hosting configuration, workflows or upstream history.

## Source evidence
- `client/src/pages/Home.tsx` · Git blob `032e3e6166e518bc3c34db098510e98ee1456193`
- `client/src/components/sections/HeroSection.tsx` · Git blob `df1e78adf7266ab30d04182449ee8ac40bf6c4ec`
- `client/src/components/sections/ProjectsSection.tsx` · Git blob `5c3fc5a08d661e96f9e960546d708184bd0a34a4`
- `client/src/components/Footer.tsx` · Git blob `e257fa898ff93e22576020fed250c2785ac84271`
- `client/src/styles/app-design.css` · Git blob `9339e9ae605fd67bca218b6ca2893161490255f0`

## Mapped behavior
- Hero: a dedicated 1551 Pilot lead link and a separate fleet-scroll control,
  policy-safe concept caption and original Nexus media.
- Selected projects becomes vessel studies with a catalogue entry point,
  lead study and paired smaller cards.
- Footer invitation becomes a Nexus operating-brief link, without portal access.
- Existing fleet catalogue, enquiries, intake boundaries and TX18M HF R04
  research status are unchanged.

## Verification
Node 24: build checks passed; 17/17 automated tests passed. No production deploy.
The remote Nexus repository is not visible through the connector. Confirm a
private target with no automatic deployment before opening the draft review PR.
