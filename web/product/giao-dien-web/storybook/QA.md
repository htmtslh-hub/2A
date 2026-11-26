# Little Lantern — Storybook — QA v1.0.1

Standard WEB-CRAFT-2 / product-standards v2.0. Date2026-11-15. Windows, local HTTP/file. Technical checks pass within stated scope; commercial redistribution is pending.

| Check | Result | Evidence/scope |
|---|---|---|
| Q01 | PASS | Six mandatory files plus local media and vendor notices. Packager reads every entry back against source. |
| Q02 | PASS | 1440x900, 820x1180, 375x812, 320x740. No horizontal overflow; screenshots accompany checks.json. |
| Q03 | PASS | Open/close book, four spread dots, next/back; edition enquiry dialog traps focus and restores its opener. Copy URL reports actual clipboard success/failure. File mode uses Canvas2D with working controls. |
| Q04 | PASS | Skip link, Tab/Shift+Tab, hidden menu exclusion, Escape, focus return and independent modal probes. |
| Q05 | PASS | Landmarks, single h1, heading order, IDs, control names, SVG semantics and axe checked. |
| Q06 | PASS within scope | Generic DOM/axe and focus checks. Actual canvas glyph pixel measurements per spread: minimum9.85,11.45,10.68,6.50, all above4.5; see reviews/1.0.1/canvas-contrast.json. |
| Q07 | PASS | No-JS/no-font/offline file, zoom200%. Owner policy: motion starts ON regardless of OS preferences; explicit pause tested. |
| Q08 | PASS within scope | chromium 153.0.8010.12, firefox 155.0 on Windows; HTTP and file:// from extracted ZIP. Safari and physical mobile devices untested. |
| Q09 | PASS | Finite renderer and settling intro. Native video callbacks only on active visible spread; inactive/hidden callbacks cancel. Eight repeated switches probed independently. No console/non-font resource failures in the generic report. |
| Q10 | PARTIAL: release hold | Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Ten customer steps, twelve prompts, measured literal counts and font notices. Reference code/media redistribution rights unconfirmed; 15% creativity is not proof of licence. |
| Q11 | PASS — documented docs delta | Final: 925253 bytes (<1 MiB), SHA-256 25ebc5af3654cada2071f8672acddec65572a6d3c0f1d8f6aea0ba0a65df855c. Browser suite used baseline ZIP 507455ab66849846a505563f43926f1ae2d72c03f1625888bfc6e66dc993ff60. Only README.md and LICENCE.txt changed; all runtime bytes are identical. See final-package.json. |
| Q12 | LOCAL ONLY | t326, free; version1.0.1, original tier retained. Local demo/posters and real14.966667s recording; selected manifest hash check passed. This row covers the original local QA; live deployment evidence is recorded below. No real purchase or email submission was tested. |
| Q13 | REVIEWED | Design results below. No numeric reference-fidelity certificate or ForgeScore100/100 asserted. |

## Interactions

| Surface | Actual result |
|---|---|
| Core controls | Open/close book, four spread dots, next/back; edition enquiry dialog traps focus and restores its opener. Copy URL reports actual clipboard success/failure. File mode uses Canvas2D with working controls. |
| Motion lifecycle | Finite renderer and settling intro. Native video callbacks only on active visible spread; inactive/hidden callbacks cancel. Eight repeated switches probed independently. |
| External submissions | No backend included; demo forms/enquiry copy disclose actual behaviour. |

## Design review

| Check | Result |
|---|---|
| D01 | Hero content and imagery identify the fictional product and lead to the main interaction. |
| D02 | Illustrated book with curved3D page turns; handwritten typography, paper texture and a contrasting archive layout. |
| D03 | Book/story, edition archive, studio and enquiry each serve a distinct visitor question. |
| D04 | Shared CSS tokens and consistent control states. Font-role exceptions are disclosed below. |
| D05 | Four viewport screenshots and live state probes reviewed; no observed overflow or clipped controls in tested states. |
| D06 | Specific English demo copy. Fictional business details require replacement before customer launch. |
| D07 | README/LICENCE disclose fictional content. No fabricated certification or measured health result. Asset ownership remains unresolved. |
| D08 | Totals derive from displayed data. CUSTOMISE maps real literals; final occurrence counts checked. |

## Evidence, exceptions and limits

- [Browser checks of the runtime-identical baseline ZIP](reviews/1.0.1/checks.json); [asset provenance](reviews/1.0.1/ASSETS.json).
- Independent read-only evidence under `../../../../_design/motionsites-completion/`: independent-storybook/audit.json; independent-storybook/callback-fix-intro.json.
- Implementation exceptions: User approved local Three.js to retain3D; MIT included. Four original font families serve separate interface, book and annotation roles, retained for this illustrated reference brief.
- DOM evidence: `../../../../_design/motionsites-completion/dom-current.json`. Static similarity is a heuristic, not proof of visual originality. The two initial flags are below45% without changing the threshold. Recompute after later source edits.
- No Safari, physical-device, production payment/download coverage or commercial-media ownership is claimed.
- [MotionSites terms](https://www.motionsites.ai/terms), checked2026-11-15, distinguish selling created websites/apps from redistributing prompts/source itself. No15% modification exemption is stated.

Final status: **technical local review passed; redistribution rights pending**. Production was not authorised during the original local review; the later deployment is documented below.

Upload incident: an earlier development candidate was accidentally sent by the legacy packager. It was reverted byte-for-byte to the original remote ZIP (21842 bytes, SHA-256 aac2e6728a06793327a6c109e212457b2679f2263508afe22fc09a3f351b1696). Evidence: `../../../../_design/motionsites-completion/drive-rollback.json`. All subsequent packaging used `--no-drive`; the final package above is local.

Final documentation evidence: [final-package.json](reviews/1.0.1/final-package.json). The historical browser report retains its original ZIP hash; the final archive differs only in the two stated customer notices.

## Production follow-up — 2026-11-16

The owner subsequently instructed production deployment. [Forge Zone](https://forgezone.store) is on deployment `dpl_EAivvBHxr9ooGvgacXvpuV1xThJd`, READY. Six final ZIPs were synced to existing Drive IDs/tiers and downloaded back with matching SHA-256. Live assets and previews match local bytes; two free API downloads match their final ZIPs, while four Premium IDs reject anonymous access. Six live store detail pages render the matching versioned preview. Browser smoke covers Chromium/Firefox, desktop/mobile; the two initial mobile Storybook selector errors were retested using its visible dots. Rights remain unverified; deployment authorisation is not a rights certificate.

Evidence: `../../../../_design/motionsites-completion/deployment/deployment-report.json`.
