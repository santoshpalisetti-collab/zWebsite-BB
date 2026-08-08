# Phase 3 Typography and Surface Fidelity Workstream

## Workstream Authority

- **Owner:** Subagent 2 — Typography and Surface Fidelity Planner.
- **Exclusive planning file:** `docs/phase-3-workstreams/typography-and-surfaces.md`.
- **Phase 3 tasks:** `P3-T06`, `P3-T07`, and `P3-T08`.
- **Execution state:** Planning only. Phase 2 execution artifacts are absent: there is no application source, package manifest, installed font, computed-style report, deterministic render, overlay, diff, or runtime evidence to validate today.
- **Future entry condition:** These tasks become executable only after Phase 2 produces a valid 1440 baseline, centralized content, token styles, deterministic capture metadata, and an initial visual-delta ledger population.
- **Source truth:** `Webpage.png` at 1440 × 7820 and its Phase 1 authorities override implementation conventions, inferred tokens, font popularity, and aggregate image scores.

## Inputs Inspected

- `Webpage.png`
- `docs/plan.md`
- `docs/phase-1.md`
- `docs/phase-1-ledger.md`
- `docs/phase-1-validation.md`
- `docs/reference-measurements.md`
- `docs/content-typography-register.md`
- `docs/asset-manifest.md`
- `docs/component-architecture.md`
- `docs/design-tokens.md`
- `docs/responsive-matrix.md`
- `docs/visual-delta-ledger.md`
- `docs/pending.md`
- `docs/phase-2.md`
- `docs/phase-2-ledger.md`
- All six files under `docs/phase-2-workstreams/`
- `docs/phase-3-ledger.md`
- Current repository status, which confirms Phase 2 execution artifacts are absent

## Authority Inventory

### Content coverage

All 66 registered records remain owned by this workstream for typography, wrapping, text color, and text-surface comparison. Confidence is immutable unless owner evidence updates the register: 53 `Exact`, 11 `Probable`, and 2 `Unclear`. Probable and Unclear text may be rendered only as the centralized temporary transcription already recorded; visual matching must not promote it to canonical copy.

| Register group | IDs | Count | Fidelity responsibility |
| --- | --- | ---: | --- |
| Announcement | `C-ANN-001` | 1 | Compact sans metrics, centered one-line fit, separator treatment |
| Navigation | `C-NAV-001`–`C-NAV-007` | 7 | UI metrics, wordmark asset boundary, underline and no-wrap behavior |
| Hero | `C-HERO-001`–`C-HERO-003` | 3 | Display family, obscured three-line lockup, support copy, CTA label |
| Brand story | `C-STORY-001`–`C-STORY-003` | 3 | Editorial serif wrap, edge label, angled-pill text |
| Purpose | `C-PURPOSE-001`–`C-PURPOSE-014` | 14 | Serif lockup, body paragraphs, labels, vertical text, captions, CTA text |
| Ticker | `C-TICKER-001` | 1 | Single uninterrupted line and intentional edge clipping |
| Products | `C-PRODUCTS-001`–`C-PRODUCTS-005` | 5 | Segmented heading, tile label, two-line statement, CTA text |
| Testimonial | `C-TESTIMONIAL-001`–`C-TESTIMONIAL-003` | 3 | Quote, stars, attribution and centered vertical rhythm |
| Featured product | `C-FEATURE-001`–`C-FEATURE-002` | 2 | Three-line claim; asset-owned packshot lettering remains non-DOM |
| FAQ/community | `C-FAQ-001`–`C-FAQ-014` | 14 | Heading, questions, answers, numbering, controls and compact action labels |
| Footer | `C-FOOTER-001`–`C-FOOTER-013` | 13 | Wordmark boundary, navigation, contact/legal copy and small-label legibility |
| **Total** | **All registered IDs** | **66** | **No omission or confidence promotion permitted** |

### Typography roles

The six roles are `font-display`, `font-heading-serif`, `font-ui`, `font-body`, `font-label`, and asset-owned `font-brand-mark`. The first five require replaceable CSS family tokens and role/section metric tokens. `font-brand-mark` remains inside source artwork unless production brand typography and rights are supplied; it must not be approximated as live text merely to improve a diff.

### Surface authority

- Initial repeated-color candidates are white `#FFFFFF`, peach `#F0E3D6`, navy `#344768`, gold `#B59E6F`, display wash `#E0D0BA`, green `#62AD53`, star yellow `#E6C736`, social pink `#CA0088`, and near-black text.
- These are screenshot samples under `P-023`, not approved production tokens. Fully covered interior pixels—not anti-aliased edges—are the comparison source.
- No gradient is confirmed. A gradient must not be introduced unless a magnified reference sample proves continuous color change that cannot be explained by imagery, texture, alpha compositing, or rasterization.
- Pills use capsule ends, circular controls remain true circles, product/testimonial/story radii are reference-measured, and most depth comes from overlap rather than generic shadows.
- `shadow-none` is the default. A shadow or low-opacity edge effect requires measured evidence before adoption.

## Cause-Separation Rules

Every typography or surface mismatch must be classified before correction:

1. **Content cause:** wrong character, punctuation, capitalization, authored break, or confidence handling; link to `P-035` where canonical copy is unresolved.
2. **Container cause:** wrong parent width, padding, transform, or position; return it to the owning geometry task rather than distorting type.
3. **Family cause:** glyph width, x-height, cap height, contrast, serif shape, or condensation differs; correct the centralized family token under `P-001`/`P-002`.
4. **Metric cause:** weight, size, line height, letter spacing, word spacing, decoration offset, or baseline differs; correct a named role/section token under `P-003`.
5. **Surface-token cause:** fill, stroke, radius, rule, opacity, or shadow differs; correct the smallest semantic token or documented unique compliance value under `P-023`.
6. **Environment cause:** rasterization changes with browser, OS, device scale, font load, or GPU; retain under `P-021` and never label noise without unchanged geometry evidence.
7. **Tolerance-policy cause:** a measured residual cannot pass while `P-022` is unresolved; leave the delta open or obtain explicit owner exception approval.

Do not fix a wrong family with arbitrary per-element translation, transform scaling, width, or tracking. Do not fix a wrong container with font-size changes. Do not use font synthesis, browser-generated fake bold/italic, text converted to images, negative scale transforms, or invisible duplicate text as shortcuts. Unique values are allowed only when the reference demonstrates a section-specific metric and the value is centralized and documented.

## Dependency and Execution Order

`P3-T06 → P3-T07 → P3-T08` is mandatory. `P3-T06` may begin only after desktop global boundaries and owning text containers are stable enough that family comparison is meaningful. `P3-T07` begins only after all required font files are loaded deterministically or temporary families are explicitly recorded. `P3-T08` begins only after typography no longer causes broad reflow, because text geometry changes can invalidate rules, pills, cards, and sampled surface evidence.

Any font file, browser version, device scale, copy string, or major container-width change invalidates affected typography and surface evidence and requires a new iteration.

## P3-T06 — Typography Family and Font-Loading Calibration

- **Task ID:** `P3-T06`
- **Name:** Typography-family and font-loading calibration
- **Purpose:** Establish deterministic, replaceable family assignments for all six typography roles without claiming unknown fonts as production identities.
- **Inputs:** `Webpage.png`; all 66 content records; six typography roles; Phase 2 centralized content and future token files; future computed-style/font-loading reports; `P-001`, `P-002`, `P-003`, `P-021`, and `P-035`.
- **Preconditions:** Phase 2 application and 1440 baseline exist; text containers and section boundaries have passed their current geometry gate; every DOM text node exposes its `C-...` ID; font loading can be observed; current browser/environment is pinned and recorded.
- **Exact actions:**
  1. Inventory every actually rendered font face, source URL/file, format, weight, style, loading status, fallback chain, and usage rights status; reject remote or silently failing fonts from acceptance captures.
  2. Keep family declarations centralized as role tokens. Separate `font-display` and `font-heading-serif` even if one temporary family initially serves both; separate `font-ui`, `font-body`, and `font-label` even if one sans initially serves all three.
  3. Select temporary candidates by occupied width/height, cap height, x-height, condensation, serif contrast, and weight before subjective resemblance. Record candidate, rationale, source, and pending ID; do not label it final.
  4. For each role, compare representative high-information records: `C-HERO-001`; `C-STORY-002`, `C-PURPOSE-002`, `C-PURPOSE-004`, `C-TESTIMONIAL-001`, `C-FEATURE-001`; navigation/CTA/FAQ UI records; long body records `C-PURPOSE-009`, `C-PURPOSE-010`, and FAQ answers; vertical/small labels and footer utility copy.
  5. Preserve deliberate authored `<br>` boundaries and confidence metadata while evaluating family metrics. Do not complete obscured `C-HERO-001` copy or normalize grammar/punctuation.
  6. Require `document.fonts.ready`, explicit `FontFaceSet.check()` results for every used face/weight, stable text rectangles across two animation frames, and a computed-family report before capture.
  7. Capture reference/render text crops at 100% for each role and record occupied boxes, cap/x-height proxies, line count, and fallback status. Use overlays and edge comparisons; aggregate similarity is supplementary only.
  8. If production fonts arrive, verify rights and checksums, replace only centralized face/token declarations, then invalidate and rerun every affected typography/wrap/surface regression.
- **Files/directories affected during future execution:** `public/assets/fonts/`; future font-face stylesheet; `src/styles/tokens.css`; `src/styles/index.css`; future typography audit scripts/reports; iteration evidence directories; `docs/visual-delta-ledger.md`. No files are changed by this planning task.
- **Outputs:** Deterministic font manifest; role-to-family matrix; loaded-face report; representative family comparison evidence; open/blocked deltas for unresolved identity or rights.
- **Validation commands or procedures:** Run the future build/runtime checks; load the exact 1440 capture environment; verify no font request/error/fallback; await `document.fonts.ready`; assert every expected family/weight with browser APIs; compare computed styles and text rectangles twice; capture role crops and edge overlays.
- **Visual evidence required:** 100%-scale paired crops and overlays for all six roles; full hero text crop; serif representatives from story, purpose, testimonial, and feature; UI/body/label contact sheets; font manifest and computed-style report tied to the capture iteration.
- **Dependencies:** Future Phase 2 implementation/evidence; stable desktop boundary and container work; deterministic capture contract. Blocks `P3-T07` and all later typography acceptance.
- **Related measurement IDs:** `M-HERO-025`, `M-ABOUT-024`, `M-PURPOSE-020`, `M-PURPOSE-025`, `M-PURPOSE-027`, `M-PRODUCTS-020`, `M-PRODUCTS-036`, `M-TESTIMONIALS-024`, `M-FEATURED-PRODUCT-027`, `M-FAQ-021`, `M-FAQ-023`, `M-FOOTER-021`–`M-FOOTER-024`; all 93 remain regression scope because font reflow can move downstream geometry.
- **Related content IDs:** All 66; representative records are named in the exact actions.
- **Related asset keys:** Font files introduced later; brand-mark/logo and product-label asset keys only as exclusion boundaries for `font-brand-mark`. No raster asset is edited.
- **Related pending IDs:** `P-001`, `P-002`, `P-003`, `P-021`, `P-035`.
- **Related visual-delta categories:** `typography`, `wrap`, `size`, `position`, `spacing`, with downstream `page-height` and `section-boundary` regression.
- **Responsive viewports affected:** Primary calibration at 1440; family-load and fallback smoke checks at 1280, 1024, 768, 390, and 320. Responsive size/reflow policy belongs to the responsive workstream.
- **Failure/recovery behavior:** If a font fails, capture is invalid—do not accept fallback evidence. Revert to the last deterministic centralized family, log the failure, and keep the relevant pending/delta open. If no candidate preserves hierarchy without implausible metrics, stop family tuning and mark it blocked by `P-001`/`P-002`; do not scatter compensations.
- **Regression requirements:** Full 1440 page, all 11 sections, all 66 text records, hard section transitions, CTA fit, product 4–3–4 geometry, FAQ baseline state, and six-width overflow checks after any face/file/family change.
- **Completion criteria:** Every live text role has a deterministic loaded face or an explicitly pending temporary substitute; no browser-synthesized or accidental fallback face remains; role evidence exists; all 66 records retain confidence and ownership; no unresolved family is called final.

## P3-T07 — Typography Metrics and Exact Wrapping

- **Task ID:** `P3-T07`
- **Name:** Typography metrics and exact wrapping
- **Purpose:** Match the reference’s line count, word distribution, baselines, occupied bounds, control fit, rotations, and text decorations after family loading is stable.
- **Inputs:** Valid `P3-T06` font manifest; all 66 content records and source rectangles; typography-role evidence; section/container measurements; deterministic 1440 render; current typography/wrap deltas; `P-003`, `P-021`, `P-022`, and `P-035`.
- **Preconditions:** `P3-T06` passes; exact strings and confidence are sourced centrally; owner geometry confirms text-container width/padding; baseline capture readiness passes.
- **Exact actions:**
  1. Produce a 66-row typography audit containing content ID, confidence, owner, rendered string hash, family, weight, size, line height, letter spacing, word spacing, alignment, writing mode/rotation, text decoration, line count, DOM rectangle, line rectangles, and pending IDs.
  2. Compare content correctness before metrics. Exact records render verbatim; Probable and Unclear records retain markers and `P-035`; asset-owned lettering is not duplicated merely for visual matching.
  3. Match in this order: authored breaks and line count; container measure; family; font size/cap height; line height/baselines; weight; letter spacing; word spacing; decoration. A lower-order correction may not conceal an unresolved higher-order cause.
  4. Preserve desktop no-wrap records, deliberate multi-line compositions, the hero’s obscured third line, story’s six-line statement, purpose lockups and paragraphs, ticker’s uninterrupted clipped line, segmented `What / We / Bake`, product statement, testimonial quote, feature claim, three open FAQ answers, and footer line structure.
  5. Validate vertical labels using writing direction, transform origin, occupied bounds, and baseline orientation; do not treat their rotated screenshot rectangle as an ordinary horizontal text box.
  6. Fit CTA/control text without changing measured control geometry. Underlines, underline offsets/thickness, reversed tokens, star spacing, and symbol rows receive independent measurements.
  7. Create section/role metric tokens. Allow a documented unique compliance token when repeated semantic tokens cannot reproduce measured geometry; prohibit anonymous inline overrides and transform-based text scaling.
  8. Open one `V-###` record per independently correctable cause. Record signed width/height/baseline/line-count differences and `P-022 unresolved`; no implicit ±1/±2 tolerance may close a delta.
  9. Rerender after each coherent role/section batch. Review the owning text crop, section, adjacent sections, full page, and overflow at every supported width.
- **Files/directories affected during future execution:** Centralized content/data files only if correcting implementation divergence from the register; `src/styles/tokens.css`; typography/section style modules; future metric extraction scripts and reports; versioned evidence; `docs/visual-delta-ledger.md`.
- **Outputs:** Complete 66-record computed typography matrix; line-by-line wrap report; baseline/occupied-box evidence; centralized metric tokens; corrected or explicitly open typography/wrap deltas.
- **Validation commands or procedures:** Assert 66 unique content IDs and confidence values; compare rendered-string hashes to the register; collect DOM/client and line rectangles after font readiness; compare line counts and signed boxes to reference records/crops; inspect overlays at 100%; query inline styles/arbitrary transforms to detect scattered compensation; rerun build, runtime, console, and overflow checks.
- **Visual evidence required:** Paired 100%-scale crops for every text block, grouped contact sheets by section, baseline/line-box annotations for multiline records, edge overlays, full-page render, and machine-readable 66-row audit tied to one iteration.
- **Dependencies:** `P3-T06`; stable owner containers from desktop fidelity tasks; deterministic capture; centralized content from Phase 2.
- **Related measurement IDs:** `M-HERO-025`, `M-ABOUT-024`, `M-ABOUT-025`, `M-PURPOSE-020`, `M-PURPOSE-025`, `M-PURPOSE-027`, `M-TICKER-020`, `M-PRODUCTS-020`, `M-PRODUCTS-036`, `M-TESTIMONIALS-024`, `M-FEATURED-PRODUCT-027`, `M-FAQ-021`, `M-FAQ-023`, `M-FOOTER-021`–`M-FOOTER-024`, and CTA text-bearing records; all 93 are downstream regression scope.
- **Related content IDs:** All 66: `C-ANN-001`; `C-NAV-001`–`007`; `C-HERO-001`–`003`; `C-STORY-001`–`003`; `C-PURPOSE-001`–`014`; `C-TICKER-001`; `C-PRODUCTS-001`–`005`; `C-TESTIMONIAL-001`–`003`; `C-FEATURE-001`–`002`; `C-FAQ-001`–`014`; `C-FOOTER-001`–`013`.
- **Related asset keys:** Brand wordmarks and product artwork containing asset-owned text are comparison/exclusion references only; no asset mutation is authorized.
- **Related pending IDs:** `P-001`, `P-002`, `P-003`, `P-021`, `P-022`, `P-035`.
- **Related visual-delta categories:** `typography`, `wrap`, `size`, `position`, `spacing`, `interaction-state`, `responsive-overflow`, with regression review of `page-height` and `section-boundary`.
- **Responsive viewports affected:** 1440 is the exact wrapping source truth; 1280, 1024, 768, 390, and 320 require independent readable reflow and overflow regression but do not inherit desktop line breaks blindly.
- **Failure/recovery behavior:** When a wrap misses, verify string, authored breaks, container, and family before metrics. Revert a batch if it regresses a higher-priority record or section boundary. If canonical copy or tolerance is required, retain the delta as `blocked`/`awaiting approval` under `P-035`/`P-022`; do not rewrite copy or declare visual equivalence.
- **Regression requirements:** All 66 records; all 11 sections; full page height; hard transitions; CTA dimensions; ticker clipping; exact 11-product desktop geometry; FAQ baseline; footer bottom; six-width line/overflow/legibility checks.
- **Completion criteria:** Every content record has current metrics and visual evidence; desktop line counts and word distribution are measured against the reference; no scattered compensation exists; every residual has a delta, pending ID, and non-passing status unless an explicit owner-approved tolerance/exception exists.

## P3-T08 — Colors, Borders, Radii, Gradients, Shadows, and Opacity

- **Task ID:** `P3-T08`
- **Name:** Surface and effect fidelity calibration
- **Purpose:** Reproduce measured flat surfaces, text/control colors, rules, strokes, radii, opacity, and evidenced effects without inventing gradients or generic elevation.
- **Inputs:** Valid `P3-T06`/`P3-T07` render; design-token evidence; 93 geometry records; all 66 content records; asset manifest boundaries; deterministic environment; surface-related deltas; `P-021`, `P-022`, and `P-023`.
- **Preconditions:** Typography no longer causes broad reflow; full-width boundaries and component rectangles are stable; reference and render are unscaled, origin-aligned, lossless, and captured under the same recorded environment.
- **Exact actions:**
  1. Build a surface inventory by semantic role and unique compliance location: full-width fields, text, CTA fills, outlined controls, product tiles, cards, rules, underlines, badges, stars, social dots, focus states, and opacity-bearing decorations.
  2. Sample reference interiors at recorded coordinates and compare raw RGB/alpha values to render samples. Exclude anti-aliased edges, photographic pixels, texture, and compositing fringes from flat-token decisions.
  3. Start with the measured repeated candidates in `docs/design-tokens.md`; cluster genuine repeated roles while preserving distinct semantic tokens that currently share a value. A one-off measured value remains documented locally rather than being forced into a global palette.
  4. Prove any gradient with multi-coordinate samples and a continuous change model. Otherwise retain a flat fill and classify apparent variation as asset texture, opacity, or rasterization.
  5. Measure borders/rules by magnified perpendicular scans: width, style, color, length, edge softness, and underline offset. Preserve section-specific FAQ rules and title/control strokes.
  6. Fit radii from corner tangents and component bounds. Validate capsule semicircles, true circles, all 11 shared product-tile corners, testimonial card, and story media independently; do not infer one universal card radius.
  7. Measure shadow/effect offset, blur, spread, color, alpha, and compositing footprint only on clean backgrounds. Keep `none` where overlap/color contrast explains depth. Do not add a generic framework shadow.
  8. Compare opacity by compositing against the known underlying surface and sample multiple interior points. Never lower opacity to hide a wrong source color or contaminated asset.
  9. Keep focus/hover/pressed-state surfaces separate from the no-hover 1440 baseline. Accessibility-required visible states receive dedicated captures; any visible source-truth deviation is delta-ledgered rather than silently folded into baseline tokens.
  10. Open or update atomic `V-###` rows for `color`, `border`, `radius`, and `shadow`; use `decoration`, `layering`, or `interaction-state` when the root cause belongs there. No row passes solely on a score or while its tolerance is implicit.
- **Files/directories affected during future execution:** `src/styles/tokens.css`; global/section/component style files; future surface sampling and report tooling; versioned reference/render/overlay/diff evidence; `docs/visual-delta-ledger.md`. Asset files remain untouched by this task.
- **Outputs:** Surface-token inventory; coordinate-based color sample report; border/rule/radius/shadow/opacity report; corrected centralized values; explicit no-gradient/no-shadow findings; current atomic deltas and regressions.
- **Validation commands or procedures:** Verify reference checksum and identical image dimensions; sample raw pixels at stored coordinates; run edge/perpendicular scans for strokes and corners; generate 100% and magnified paired crops, overlays, absolute diffs, edge diffs, and machine-readable reports; inspect computed styles; rerun build/runtime/console and all viewport overflow checks.
- **Visual evidence required:** Full-page surface map; hard-transition crops; representative flat-color sample mosaics; every pill/circle/card corner montage; FAQ rule and underline crops; testimonial edge/shadow crop; CTA/state contact sheet; reference/render coordinate report.
- **Dependencies:** `P3-T06`, `P3-T07`; stable desktop geometry; deterministic capture; asset workstream boundaries for photographic/decorative pixels.
- **Related measurement IDs:** Surface/boundary records `M-ANNOUNCEMENT-001`, `M-ANNOUNCEMENT-002`, `M-ANNOUNCEMENT-010`, `M-TICKER-001`, `M-TICKER-010`, `M-TICKER-020`, `M-PRODUCTS-001`, `M-PRODUCTS-010`, `M-PRODUCTS-021`–`M-PRODUCTS-032`, `M-TESTIMONIALS-021`, `M-FAQ-022`, `M-FAQ-024`–`M-FAQ-026`, `M-FOOTER-001`–`M-FOOTER-003`, `M-FOOTER-010`, `M-FOOTER-020`, `M-FOOTER-026`, plus all measured CTA/control envelopes; all 93 remain full regression scope.
- **Related content IDs:** All 66 for text color, decoration, control fit, and text-surface contrast; asset-owned `font-brand-mark` records remain bounded exclusions.
- **Related asset keys:** CSS-native surface/decorative keys and asset boundaries from the 56-record manifest; this task changes CSS-native treatment only and does not crop or alter screenshot-derived assets.
- **Related pending IDs:** `P-001`, `P-002`, `P-003`, `P-021`, `P-022`, `P-023`, `P-035`.
- **Related visual-delta categories:** Primary `color`, `border`, `radius`, `shadow`; coupled `typography`, `decoration`, `layering`, `interaction-state`, `section-boundary`, and `responsive-overflow`.
- **Responsive viewports affected:** Exact surface matching at 1440; token/state consistency and corner/stroke integrity at 1280, 1024, 768, 390, and 320. Responsive component geometry remains owned by the responsive workstream.
- **Failure/recovery behavior:** If sampling conflicts, verify crop alignment, pixel ownership, alpha compositing, and environment before changing tokens. Revert any token batch that regresses a verified section. Leave environment/tolerance/token uncertainties open under `P-021`–`P-023`; do not average contradictory samples into a false global value.
- **Regression requirements:** Full-page and every section at 1440; hard boundaries; all repeated token uses; 11 product tiles; all CTA/control states; FAQ and testimonial states; six-width contrast, radius, border, clipping, and overflow review after every shared-token change.
- **Completion criteria:** Every visible surface/effect role has measured or explicitly pending treatment and evidence; no unsupported gradient or generic shadow exists; repeated values are centralized; unique values are documented; every residual mismatch is corrected, blocked, awaiting approval, or explicitly excepted with fresh evidence.

## Evidence and Delta Contract

- Use the canonical loop: **Reference → Implement → Render → Compare → Record delta → Correct → Repeat**.
- Valid evidence requires reference checksum verification, exact viewport/device scale, pinned browser/OS, `document.fonts.ready`, decoded local images, stable document height, disabled motion, no hover/focus in the baseline, and lossless unscaled PNGs.
- Use canonical categories exactly: `typography`, `wrap`, `color`, `border`, `radius`, and `shadow`, plus coupled `position`, `size`, `spacing`, `section-boundary`, `page-height`, `decoration`, `layering`, `interaction-state`, and `responsive-overflow` where root cause/effect demands.
- Each correction receives a new immutable iteration and fresh paired crop, overlay/diff, signed measurement, root cause, correction, pending IDs, and regressions. Never overwrite earlier evidence.
- `P-021` means rasterization differences remain environment-sensitive. They may be classified as noise only when edge displacement, occupied bounds, wrapping, and semantic color are unchanged and localized fringe evidence proves rasterization-only variance.
- `P-022` means there is no silent universal threshold. Existing provisional tolerances in Phase 1 are measurement guidance, not Phase 3 pass authority. A delta remains open until an explicit tolerance or owner-approved exception is recorded.
- Aggregate similarity may help triage but cannot pass any record, category, text block, or token.

## Assumptions

1. Phase 2 will preserve one DOM owner and one centralized content record for each of the 66 IDs.
2. Phase 2 will expose centralized family/metric/surface tokens rather than hardcoding values throughout components.
3. A pinned current Chromium at device scale 1 is only a reversible future baseline under `P-021`, not evidence of the screenshot’s original environment.
4. Temporary fonts can support structural matching, but production identity and rights remain unresolved under `P-001`/`P-002`.
5. Desktop authored wraps are source-truth targets at 1440; responsive widths derive deliberate reflow rather than preserving every desktop break.
6. No gradient is present unless future pixel sampling proves otherwise.
7. Brand/product lettering inside imagery remains asset-owned unless authoritative accessible/live-text requirements change that boundary.

## Dependencies, Conflicts, and Blockers

### Dependencies

- Phase 2 implementation, centralized content/tokens, font-loading setup, deterministic baseline, and initial deltas—all currently absent.
- Desktop geometry work must stabilize text containers before family/metric closure.
- Asset/decor work must identify pixels that belong to photography, texture, or transparency rather than CSS surfaces.
- Responsive and interaction workstreams consume these centralized tokens and must rerun their own viewport/state evidence after changes.
- Validation/handoff workstream owns final multi-viewport capture and closure audit.

### Conflicts requiring lead reconciliation

1. Phase 1 token tables contain provisional numeric tolerances, while `P-022` forbids an implicit Phase 3 pass tolerance. Resolution proposed: use provisional values to measure/prioritize, but do not close a delta without explicit Phase 3 tolerance or owner exception.
2. The register reports 66 records and confidence totals of 53 Exact, 11 Probable, and 2 Unclear; naive prefix parsing can undercount because one record uses a nonstandard/asset-owned presentation. Resolution proposed: the authoritative summary and explicit register rows govern; implementation validation must count stable `C-...` IDs, not infer count from prefix parsing.
3. Some text-related geometry is owned by desktop layout tasks. Resolution proposed: this workstream diagnoses and tunes type only after container ownership is confirmed; container corrections return to the desktop owner rather than being compensated here.

### Current blockers

- No Phase 2 runtime, font files, computed styles, screenshots, or deltas exist, so none of `P3-T06`–`P3-T08` can be visually executed or accepted now.
- Production font identities/rights remain open (`P-001`, `P-002`).
- Exact metrics remain open (`P-003`).
- Original rendering environment and numerical tolerance/exception authority remain open (`P-021`, `P-022`).
- Source design tokens remain unapproved (`P-023`).
- Some canonical copy remains unresolved (`P-035`).

These blockers do not prevent a decision-complete plan; they prevent future fidelity closure where explicitly linked.

## Acceptance Evidence for Lead Validation

This planning workstream is ready for lead validation when the lead confirms:

- exactly three proposed tasks cover `P3-T06`–`P3-T08` in dependency order;
- all 66 content records and their 53/11/2 confidence split are explicitly governed;
- all six typography roles are covered, including the asset-owned brand-mark boundary;
- `P-001`, `P-002`, `P-003`, `P-021`, `P-022`, `P-023`, and `P-035` remain explicit and unresolved;
- family, container, metric, content, surface, environment, and tolerance causes cannot be silently conflated;
- no scattered compensation, font synthesis, silent tolerance, unsupported gradient, or generic shadow is authorized;
- typography, wrap, colors, borders, radii, shadows, opacity, evidence, rollback, and regression are covered;
- future entry gates are clearly distinguished from currently absent Phase 2 evidence;
- no implementation, package, asset, pending-ledger, visual-delta-ledger, Phase 3 master, Phase 3 ledger, or other workstream file was edited.

## Return Summary

- **Files changed:** `docs/phase-3-workstreams/typography-and-surfaces.md` only.
- **Proposed task count:** 3 (`P3-T06`, `P3-T07`, `P3-T08`).
- **Content IDs:** All 66 registered records; 53 Exact, 11 Probable, 2 Unclear.
- **Measurement IDs:** Direct type/surface IDs listed per task; all 93 remain regression scope.
- **Asset keys:** Font files to be registered later; CSS-native surface/decorative keys and brand/product artwork boundaries only; no asset changes.
- **Pending IDs:** `P-001`, `P-002`, `P-003`, `P-021`, `P-022`, `P-023`, `P-035`.
- **Primary delta categories:** `typography`, `wrap`, `color`, `border`, `radius`, `shadow`.
- **Coupled categories:** `page-height`, `section-boundary`, `position`, `size`, `spacing`, `decoration`, `layering`, `interaction-state`, `responsive-overflow`.
- **Acceptance evidence:** Planning coverage matrix, task gates, cause-separation rules, immutable evidence contract, and regression requirements; no execution evidence is claimed.
