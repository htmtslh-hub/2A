# OFFCUT — Clothing Rail — QA v1.0.1

Standard WEB-CRAFT-2 / product-standards v2.0. Date2026-11-15. Windows, local HTTP/file. Technical checks pass within stated scope; commercial redistribution is pending.

| Check | Result | Evidence/scope |
|---|---|---|
| Q01 | PASS | Six mandatory files plus local media and vendor notices. Packager reads every entry back against source. |
| Q02 | PASS | 1440x900, 820x1180, 375x812, 320x740. No horizontal overflow; screenshots accompany checks.json. |
| Q03 | PASS | Native garment buttons, rail arrows and direct last/first wrap. Rapid open/close/open keeps the latest garment. Detail and nested enquiry dialogs trap/restore focus. Height/drape controls update illustrative fit arithmetic; native email-draft link submits no order. |
| Q04 | PASS | Skip link, Tab/Shift+Tab, hidden menu exclusion, Escape, focus return and independent modal probes. |
| Q05 | PASS | Landmarks, single h1, heading order, IDs, control names, SVG semantics and axe checked. |
| Q06 | PASS within scope | Generic DOM/axe and focus checks pass. Atlas is imagery rather than text; desktop/mobile screenshots and no-JS header/logo bounds reviewed. |
| Q07 | PASS | No-JS/no-font/offline file, zoom200%. Owner policy: motion starts ON regardless of OS preferences; explicit pause tested. |
| Q08 | PASS within scope | chromium 153.0.8010.12, firefox 155.0 on Windows; HTTP and file:// from extracted ZIP. Safari and physical mobile devices untested. |
| Q09 | PASS | Finite hover/product motion. Native and CSS/WAAPI-disabled fallback midframes, both wraps, rapid input and pause tested independently in16 contexts across Chromium153, Firefox155, Edge157 and CocCoc154. Firefox native transitions settled in isolated/final rechecks; initial transient observation retained. No console/non-font resource failures in the generic report. |
| Q10 | PARTIAL: release hold | Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Ten customer steps, twelve prompts, measured literal counts and font notices. Reference code/media redistribution rights unconfirmed; 15% creativity is not proof of licence. |
| Q11 | PASS — documented docs delta | Final: 324301 bytes (<1 MiB), SHA-256 4eda34c752940eb255ba8da2bb66e50cf9697296117fba36abc263d285e4851c. Browser suite used baseline ZIP 69816006ec9b88c73f6d30e298f3edf613bb670262fef62ac719dc324ecdaf5c. Only README.md and LICENCE.txt changed; all runtime bytes are identical. See final-package.json. |
| Q12 | LOCAL ONLY | t327, premium; version1.0.1, original tier retained. Local demo/posters and real14.966667s recording; selected manifest hash check passed. This row covers the original local QA; live deployment evidence is recorded below. No real purchase or email submission was tested. |
| Q13 | REVIEWED | Design results below. No numeric reference-fidelity certificate or ForgeScore100/100 asserted. |

## Interactions

| Surface | Actual result |
|---|---|
| Core controls | Native garment buttons, rail arrows and direct last/first wrap. Rapid open/close/open keeps the latest garment. Detail and nested enquiry dialogs trap/restore focus. Height/drape controls update illustrative fit arithmetic; native email-draft link submits no order. |
| Motion lifecycle | Finite hover/product motion. Native and CSS/WAAPI-disabled fallback midframes, both wraps, rapid input and pause tested independently in16 contexts across Chromium153, Firefox155, Edge157 and CocCoc154. Firefox native transitions settled in isolated/final rechecks; initial transient observation retained. |
| External submissions | No backend included; demo forms/enquiry copy disclose actual behaviour. |

## Design review

| Check | Result |
|---|---|
| D01 | Hero content and imagery identify the fictional product and lead to the main interaction. |
| D02 | Perspective garment rail from a clipped atlas; print-style ten-item ledger and large garment detail. |
| D03 | Rail, readable ten-product ledger, illustrative fit guide and stockist enquiry. |
| D04 | Shared CSS tokens and consistent control states. Font-role exceptions are disclosed below. |
| D05 | Four viewport screenshots and live state probes reviewed; no observed overflow or clipped controls in tested states. |
| D06 | Specific English demo copy. Fictional business details require replacement before customer launch. |
| D07 | README/LICENCE disclose fictional content. No fabricated certification or measured health result. Asset ownership remains unresolved. |
| D08 | Totals derive from displayed data. CUSTOMISE maps real literals; final occurrence counts checked. |

## Evidence, exceptions and limits

- [Browser checks of the runtime-identical baseline ZIP](reviews/1.0.1/checks.json); [asset provenance](reviews/1.0.1/ASSETS.json).
- Independent read-only evidence under `../../../../_design/motionsites-completion/`: independent-clothing/fix-verification.json; independent-clothing/fallback-motion/audit.json; independent-clothing/fallback-motion/firefox-native-final-recheck.json; reviews/1.0.1/nojs-final.json.
- Implementation exceptions: Four original font roles retained for the clothing-studio reference art direction; local atlas286512 bytes; no external runtime JS.
- DOM evidence: `../../../../_design/motionsites-completion/dom-current.json`. Static similarity is a heuristic, not proof of visual originality. The two initial flags are below45% without changing the threshold. Recompute after later source edits.
- No Safari, physical-device, production payment/download coverage or commercial-media ownership is claimed.
- [MotionSites terms](https://www.motionsites.ai/terms), checked2026-11-15, distinguish selling created websites/apps from redistributing prompts/source itself. No15% modification exemption is stated.

Final status: **technical local review passed; redistribution rights pending**. Production was not authorised during the original local review; the later deployment is documented below.

Final documentation evidence: [final-package.json](reviews/1.0.1/final-package.json). The historical browser report retains its original ZIP hash; the final archive differs only in the two stated customer notices.

## Production follow-up — 2026-11-16

The owner subsequently instructed production deployment. [Forge Zone](https://forgezone.store) is on deployment `dpl_EAivvBHxr9ooGvgacXvpuV1xThJd`, READY. Six final ZIPs were synced to existing Drive IDs/tiers and downloaded back with matching SHA-256. Live assets and previews match local bytes; two free API downloads match their final ZIPs, while four Premium IDs reject anonymous access. Six live store detail pages render the matching versioned preview. Browser smoke covers Chromium/Firefox, desktop/mobile; the two initial mobile Storybook selector errors were retested using its visible dots. Rights remain unverified; deployment authorisation is not a rights certificate.

Evidence: `../../../../_design/motionsites-completion/deployment/deployment-report.json`.
