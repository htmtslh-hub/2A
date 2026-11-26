# olla — Stack-smart Kitchenware — QA v1.0.1

Standard WEB-CRAFT-2 / product-standards v2.0. Date:2026-11-16. Windows, local HTTP/file. Technical checks pass within stated scope; commercial redistribution is pending.

| Check | Result | Evidence/scope |
|---|---|---|
| Q01 | PASS | Six mandatory files plus local media and vendor notices. Packager reads every entry back against source. |
| Q02 | PASS | 1440x900, 820x1180, 375x812, 320x740. No horizontal overflow; screenshots accompany checks.json. |
| Q03 | PASS | Category menu works with hover, click, keyboard, Escape, links, outside click and resize; closed menu is inert. Scroll moves/folds the grill both directions. Planner tests min/max and eight-to-nine-piece boundary; dialog traps/restores focus and explicitly submits no order. |
| Q04 | PASS | Skip link, Tab/Shift+Tab, hidden menu exclusion, Escape, focus return and independent modal probes. |
| Q05 | PASS | Landmarks, single h1, heading order, IDs, control names, SVG semantics and axe checked. |
| Q06 | PASS within scope | Generic DOM/axe/pixel contrast and2px focus checks pass. Kitchen caption has an opaque cream backplate and is visible only in its landed state; independent375/820 images show complete readable text. |
| Q07 | PASS | No-JS/no-font/offline file, zoom200%. Owner policy: motion starts ON regardless of OS preferences; explicit pause tested. |
| Q08 | PASS within scope | chromium 153.0.8010.12, firefox 155.0 on Windows; HTTP and file:// from extracted ZIP. Safari and physical mobile devices untested. |
| Q09 | PASS | Sixteen baseline contexts across Chromium153.0.8010.12,Firefox155,Edge157.0.4341.46,CocCoc154.0.8037.106: native/disabledCSS-WAAPI and1440/375; bidirectional,rapidscroll/resize,settle0RAF,hidden/offscreen. All48 atlas frames have different pixels; sampled scene hashes match on reverse travel. Final narrow pause retest stops WAAPI/CSS transitions afteroneframe on both engines, including delayed caption; RAF0 and video paused. No console/non-font resource failures in the generic report. |
| Q10 | PARTIAL: release hold | Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Review notices in README/LICENCE explicitly cover unconfirmed reference-derived code and media rights. Ten customer steps, twelve prompts, measured literal counts and font notices. Reference code/media redistribution rights unconfirmed; 15% creativity is not proof of licence. |
| Q11 | PASS — documented docs delta | Final: 771080 bytes (<1 MiB), SHA-256 cde7021ea364967967c1bfe31f57263052d8d1ff3ffc37c412246934941c4804. Browser suite used baseline ZIP 6859f2c097297f5c1b4d2490024d899c4ea7c4eeb5c503f183062f44fbb958c5. Only README.md and LICENCE.txt changed; all runtime bytes are identical. See final-package.json. |
| Q12 | LOCAL ONLY | t329, free; version1.0.1, original tier retained. Local demo/posters and real14.966667s recording; selected manifest hash check passed. This row covers the original local QA; live deployment evidence is recorded below. No real purchase or email submission was tested. |
| Q13 | REVIEWED | Design results below. No numeric reference-fidelity certificate or ForgeScore100/100 asserted. |

## Interactions

| Surface | Actual result |
|---|---|
| Core controls | Category menu works with hover, click, keyboard, Escape, links, outside click and resize; closed menu is inert. Scroll moves/folds the grill both directions. Planner tests min/max and eight-to-nine-piece boundary; dialog traps/restores focus and explicitly submits no order. |
| Motion lifecycle | Sixteen baseline contexts across Chromium153.0.8010.12,Firefox155,Edge157.0.4341.46,CocCoc154.0.8037.106: native/disabledCSS-WAAPI and1440/375; bidirectional,rapidscroll/resize,settle0RAF,hidden/offscreen. All48 atlas frames have different pixels; sampled scene hashes match on reverse travel. Final narrow pause retest stops WAAPI/CSS transitions afteroneframe on both engines, including delayed caption; RAF0 and video paused. |
| External submissions | No backend included; demo forms/enquiry copy disclose actual behaviour. |

## Design review

| Check | Result |
|---|---|
| D01 | Hero content and imagery identify the fictional product and lead to the main interaction. |
| D02 | Balloon-supported grill crosses from blue night sky to a photographed kitchen counter; a yellow native-video product panel contrasts the two scenes. Two font families. |
| D03 | Scroll hero/counter story, explicitly illustrative shelf planner, sample collection and design notes. |
| D04 | Shared CSS tokens and consistent control states. Font-role exceptions are disclosed below. |
| D05 | Four viewport screenshots and live state probes reviewed; no observed overflow or clipped controls in tested states. |
| D06 | Specific English demo copy. Fictional business details require replacement before customer launch. |
| D07 | README/LICENCE disclose fictional content. No fabricated certification or measured health result. Asset ownership remains unresolved. |
| D08 | Totals derive from displayed data. CUSTOMISE maps real literals; final occurrence counts checked. |

## Evidence, exceptions and limits

- [Browser checks of the runtime-identical baseline ZIP](reviews/1.0.1/checks.json); [asset provenance](reviews/1.0.1/ASSETS.json).
- Independent read-only evidence under `../../../../_design/motionsites-completion/`: independent-balloon/summary.json; independent-balloon/final-delta/audit.json; independent-balloon/final-pause/audit.json.
- Implementation exceptions: Forty-eight pre-keyed480px frames in three local atlases, each below300KB, replace runtime video-seeking/pixel-keying. Planner dimensions are stated assumptions rather than measured product performance; product previews create no reservation/payment/delivery..
- DOM evidence: `../../../../_design/motionsites-completion/dom-current.json`. Static similarity is a heuristic, not proof of visual originality. The two initial flags are below45% without changing the threshold. Recompute after later source edits.
- No Safari, physical-device, production payment/download coverage or commercial-media ownership is claimed.
- [MotionSites terms](https://www.motionsites.ai/terms), checked2026-11-15, distinguish selling created websites/apps from redistributing prompts/source itself. No15% modification exemption is stated.

Final status: **technical local review passed; redistribution rights pending**. Production was not authorised during the original local review; the later deployment is documented below.

Final documentation evidence: [final-package.json](reviews/1.0.1/final-package.json). The historical browser report retains its original ZIP hash; the final archive differs only in the two stated customer notices.

## Production follow-up — 2026-11-16

The owner subsequently instructed production deployment. [Forge Zone](https://forgezone.store) is on deployment `dpl_EAivvBHxr9ooGvgacXvpuV1xThJd`, READY. Six final ZIPs were synced to existing Drive IDs/tiers and downloaded back with matching SHA-256. Live assets and previews match local bytes; two free API downloads match their final ZIPs, while four Premium IDs reject anonymous access. Six live store detail pages render the matching versioned preview. Browser smoke covers Chromium/Firefox, desktop/mobile; the two initial mobile Storybook selector errors were retested using its visible dots. Rights remain unverified; deployment authorisation is not a rights certificate.

Evidence: `../../../../_design/motionsites-completion/deployment/deployment-report.json`.
