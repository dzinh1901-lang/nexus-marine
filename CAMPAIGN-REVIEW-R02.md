# Nexus Marine | The Pilot Run / R02
Standalone private campaign, model 1551 Pilot. Entry: /stories/the-pilot-run. Linked from home, globally via Pilot story, and from the 1551 Pilot model. Existing fleet and request paths remain intact.

## Selected reference
- [Design walkthrough at 6:11](https://www.youtube.com/watch?v=RGWXVbkrYKM&t=371s): Mammut imagery chapter and catalogue integration.
- [Build in Amsterdam — Expedition Baikal](https://www.buildinamsterdam.com/case/expedition-baikal): the original studio's description of a shoppable expedition, media narrative and product technology detail.
- [Awwwards — scroll navigation](https://www.awwwards.com/inspiration/mammut-expedition-baikal) and [story/film elements](https://www.awwwards.com/inspiration/mammut-promotional-site-siberia-expedition-storytelling): supporting references. The original microsite was not available through the research tool; this is an adaptation of the documented and demonstrated sequence, not a clone or an assertion of parity with hidden components.

| Reference mechanism | Nexus adaptation |
|---|---|
| Full-bleed expedition cover and oversized editorial type | Atmospheric harbour cover, oversized title and original marine illustration |
| Scrolling, progressively closer product story and highlight text | Three chapters: the approach, the transfer and the working deck; timed image dissolve, light zoom, chapter navigation and ordinary scroll |
| Expedition clips and optional sound | Original 15-second composite animation, user-started, muted by default, with optional synthetic ambience, captions and visual transcript |
| Product-in-use stills and closer hardware details | Three concept scenes with an accessible keyboard-operated gallery. Illustrative only, not a boat handover, trial or geometry record |
| Close technical story | Annotated wheelhouse, boarding zone and service access, with verification questions; the model page remains the source for spec basis |
| Shoppable product connection | Real model link and local non-binding register-interest form. No add-to-cart or payments for a concept |
| Intro/loading motion | Light artwork movement only; no simulated preloader or locked scrolling. Pause and reduced-motion behaviour retained |
| Mobile reading | Stills above each chapter, tactile native links, and no horizontal story navigation required |

## Evidence and gates
13 automated checks (campaign + existing showroom). Browser verified native chapter switch, gallery increase/next/Escape, film playback starting muted, manual motion pause, and link from the campaign to the 1551 Pilot model. Conformance and multi-device browser testing are still separate release work. No approved production video, photography or class validation implied. WebM and MP4 are served locally with range support. Nothing published or sent externally.

Regenerate the original stills/film with scripts/make-campaign-media.py; the packaged site can run without the media toolchain. Use Node 22.13+ with node:sqlite. Run npm test and npm start. Do not include private database or credentials in export. This is an additive private review and does not replace the R01 archive or Nexus Group/Aurelean.
