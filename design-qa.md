# R03 editorial implementation review

Reference: https://www.meridianyachtatelier.info/ (homepage, section hierarchy and computed typography captured in browser). The derivative is a rebrand, not a pixel-identical export: the reference's portfolio geometry, header position, type scale, warm/dark section sequence and editorial pacing carry over. Nexus uses its own concept media and original commercial copy. No Meridian source code, images, logos, client portal or private material is bundled.

- Desktop Chrome: image foreground and contrast, low-left two-line masthead, in-page fleet jump, selected model and finder links. Tested loading the self-hosted display font and same-origin imagery.
- Narrow Chrome frame: 390px nominal / 375px content with scrollbar, no horizontal overflow; art-directed mobile hero source. Native menu opened and Escape closed it, with focus restored. This is a viewport check, not a physical-device or WCAG audit.
- Walked 1771 Carbon → register interest → synthetic receipt in an isolated database. No messages, quote or commercial commitment were sent. Automated tests cover legacy aliases, all model routes, both catalogue modes, navigation and identity, storage, replay and staff access.
- No app errors were observed in the checked browser paths; browser-extension metadata logs are unrelated. No public release or hosted production acceptance was tested.

Final result: passed for local design review. Production hosting and services remain out of scope.

### R04 TX18M HF
Verified in desktop browser from the homepage through the new TX18M study and out to the full 1700-pixel broadside. The 390 px nominal mobile frame had 375 px available width and no page overflow; vessel image loaded and no model-order links were present. Sixteen tests passed, including the separate 1331 Foil identity, finder search, catalogue, asset loading, comparison and fail-closed commercial intake for TX18M.
