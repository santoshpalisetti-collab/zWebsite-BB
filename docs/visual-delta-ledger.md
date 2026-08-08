# Visual Delta Ledger and Capture Contract

## Purpose and Authority

This document executes `P1-T10`. It defines the authoritative record format and evidence workflow for future pixel-compliance iterations against `Webpage.png`.

The reference is a 1440 × 7820 PNG with source coordinate origin `(0, 0)`. The reference remains authoritative when a render, implementation assumption, aggregate similarity score, or subjective review disagrees with it.

The required loop is:

**Reference → Implement → Render → Compare → Record delta → Correct → Repeat**

This file is a schema and blank ledger template. It does not claim that implementation renders or comparisons already exist.

## Evidence Classes

Every expected value and conclusion must use exactly one evidence class:

| Class | Meaning | Permitted use |
| --- | --- | --- |
| `Measured` | Derived from original-resolution pixels, edge/color analysis, or a deterministic render measurement. | Coordinates, dimensions, sampled colors, line boxes, and numeric deltas. |
| `Observed` | Visually unambiguous but not yet reduced to a final sampled value. | Provisional issue identification; cannot close a geometry delta. |
| `Inferred` | Interpreted ownership, behavior, or composition intent. | Explaining likely causes or responsive intent; must not replace a measured target. |
| `Assumed` | Reversible choice made because authoritative information is unavailable. | Temporary browser, tolerance, font, interaction, or deployment policy; must cite a `P-###` item. |

An implementation measurement never changes a reference measurement. Contradictions open a delta or a reference-remeasurement request; they are not silently normalized.

## Canonical Delta Record Schema

| Field | Required | Contract |
| --- | --- | --- |
| `delta_id` | Yes | Stable sequential ID `V-001`, never reused. |
| `opened_iteration` | Yes | Iteration `iNN`, beginning with `i01`. |
| `last_checked_iteration` | Yes | Most recent iteration with fresh evidence. |
| `viewport` | Yes | `width × height-policy @ device-scale`, for example `1440 × full @ 1`. |
| `browser` | Yes | Browser name, exact version, OS, and headless/headed mode. |
| `section_id` | Yes | Canonical section owner or `global`. |
| `measurement_id` | Conditional | Related stable measurement ID; `none` only when no geometry record applies. |
| `category` | Yes | One canonical comparison category from the category table below. |
| `evidence_class` | Yes | `Measured`, `Observed`, `Inferred`, or `Assumed`. |
| `reference` | Yes | Expected coordinate, dimensions, text metric, color, state, or appearance. |
| `reference_tolerance` | Yes | Numeric tolerance and unit, or `P-022 unresolved`; never an implicit tolerance. |
| `observed` | Yes | Rendered value or precise mismatch description. |
| `delta` | Yes | Signed numeric difference where measurable; otherwise a bounded factual description. |
| `severity` | Yes | `critical`, `high`, `medium`, `low`, or `noise`. |
| `root_cause` | Yes before correction | Specific implementation/token/asset/state cause, or `under investigation`. |
| `correction` | Yes before correction | Specific proposed change; “make closer” is invalid. |
| `owner_phase` | Yes | Phase and responsible workstream. |
| `status` | Yes | `open`, `in-progress`, `blocked`, `verified`, `accepted-exception`, or `regressed`. |
| `pending_ids` | Yes | Comma-separated `P-###` IDs or `none`. |
| `evidence` | Yes | Reference, render, overlay, diff, and measurement-log paths applicable to the record. |
| `verification_iteration` | Required to close | Fresh iteration proving the correction. |
| `regression_checks` | Required to close | Adjacent sections, full page, and applicable viewport/state checks. |
| `exception_approval` | Conditional | Owner, date, rationale, and evidence for `accepted-exception`. |
| `notes` | Optional | Bounded context; must not weaken required evidence. |

## Ledger Template

| Delta ID | Opened | Last checked | Viewport | Browser | Section | Measurement | Category | Class | Reference ± tolerance | Observed | Delta | Severity | Root cause | Correction | Owner | Status | Pending IDs | Evidence | Verification | Regression checks | Exception approval | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | No implementation evidence exists in Phase 1. |

## Exact Comparison Categories

| Category | Required comparison | Minimum evidence |
| --- | --- | --- |
| `page-height` | Full document height, top/bottom alignment, and overflow. | Full-page reference/render, measured heights, overlay. |
| `section-boundary` | Section starts/ends, full-width transitions, ownership overlaps. | Boundary coordinates, section crop, edge overlay. |
| `position` | Element `x/y`, anchor, alignment, and relative offset. | Reference/render coordinates and local overlay. |
| `size` | Width, height, aspect ratio, and occupied bounds. | Reference/render rectangles and signed deltas. |
| `typography` | Family assumption, weight, size, line height, tracking, baseline, and occupied box. | Text crops, metric record, overlay; pending font IDs where applicable. |
| `wrap` | Line count, deliberate breaks, word distribution, widow/orphan behavior. | Paired text crops and line-by-line record. |
| `spacing` | Padding, margin, grid gaps, vertical rhythm, and inter-element distances. | Measured gap pairs and local overlay. |
| `crop` | Visible source region, focal point, clipping, contamination, and object position. | Manifest key, source/display bounds, paired crops. |
| `scale` | Asset rendered scale and subject size inside its display box. | Visible subject bounds and scale ratio. |
| `color` | Flat surfaces, text, borders, gradients, and repeated color roles. | Raw sampled RGB/alpha points with sample coordinates. |
| `border` | Border width, style, color, and edge treatment. | Magnified paired crops and sampled thickness. |
| `radius` | Corner shape and radius on cards, pills, tiles, and images. | Corner crops and measured/fitted radius. |
| `shadow` | Offset, blur, spread, opacity, and compositing footprint. | Clean-background crop, sampled extent, overlay. |
| `decoration` | Illustration, texture, edge ingredient, rule, badge, and ornament placement. | Section crop, layer/asset ID, overlay. |
| `layering` | Z-order, overlap, clipping, and stacking-context behavior. | Paired overlap crop and layer ownership IDs. |
| `interaction-state` | Reference-supported default/open/active states and control visibility. | Deterministic state capture and state declaration. |
| `responsive-overflow` | Horizontal overflow, collision, clipping, and essential-content loss. | Width-specific full-page crop and scroll-width measurement. |

Aggregate image similarity may supplement these categories but cannot pass or close any category by itself.

## Deterministic 1440 Capture Baseline

### Canonical environment

| Setting | Canonical value | Evidence class | Pending handling |
| --- | --- | --- | --- |
| Viewport width | `1440` CSS px | `Measured` from reference | None |
| Page height | Full document content; expected target `7820` px only after implementation geometry settles | `Measured` target | Deltas recorded under `page-height` |
| Device scale factor | `1` | `Assumed` | `P-021` |
| Browser | Pinned stable Chromium available when implementation starts | `Assumed` | Record exact executable/version under `P-021` before first accepted capture |
| Browser chrome | Excluded | `Assumed` | Capture page content only |
| Zoom | `100%` | `Assumed` | Record in run manifest |
| Color scheme | `light` | `Observed` from reference | Record forced media setting |
| Locale | `en-IN` | `Assumed` | Record in run manifest |
| Time zone | `Asia/Kolkata` | `Assumed` | Record even if static content is unaffected |
| Scrollbar | One fixed policy; preferably overlay/hidden for canonical geometry | `Assumed` | Lock before `i01`; changing it invalidates coordinate comparison |
| Reduced motion | `reduce`; animations/transitions disabled for captures | `Assumed` | Separate motion QA from pixel baseline |
| Network | Offline/local visual assets only | `Assumed` | Any remote fallback invalidates acceptance evidence |
| State | Nav closed; declared FAQ default; first confirmed testimonial; no hover/focus | `Assumed` | Cite interaction pending IDs when state is unresolved |

### Capture readiness gate

A capture is valid only when all conditions are recorded as passing:

1. Exact browser version, OS version, device scale, viewport, zoom, locale, time zone, color scheme, scrollbar policy, and capture mode are written to the iteration run manifest.
2. `document.fonts.ready` has resolved and the final computed font families are logged.
3. Every visible image is complete with non-zero natural dimensions; no remote request, fallback image, or decode error remains.
4. Application loading indicators are absent and document height remains unchanged across two consecutive animation frames after readiness.
5. Animations, transitions, blinking cursors, autoplay, parallax, and auto-advancing carousels are disabled.
6. Scroll position is `(0, 0)` before full-page capture; section crops use source-coordinate-aligned bounds.
7. Interaction state matches the declared baseline; hover and focus are absent except in dedicated state evidence.
8. No browser extension, devtools docking, browser chrome, selection highlight, or cursor contaminates the page image.
9. Output is lossless PNG with an accompanying text/JSON run manifest and no post-capture resizing.
10. The source reference checksum is matched before comparisons begin.

Any failed readiness item invalidates the capture and prohibits delta closure.

## Evidence Naming Contract

Use lowercase ASCII kebab case. Iterations are two digits (`i01`); viewport width is explicit; section IDs match the canonical architecture.

| Artifact | Filename pattern | Example |
| --- | --- | --- |
| Source copy | `reference-1440-full.png` | `reference-1440-full.png` |
| Reference section crop | `reference-1440-<section>.png` | `reference-1440-purpose.png` |
| Full render | `render-1440-full-iNN.png` | `render-1440-full-i01.png` |
| Section render | `render-1440-<section>-iNN.png` | `render-1440-purpose-i01.png` |
| 50% overlay | `overlay-1440-<scope>-iNN.png` | `overlay-1440-purpose-i01.png` |
| Absolute diff | `diff-1440-<scope>-iNN.png` | `diff-1440-full-i01.png` |
| Edge diff | `edge-diff-1440-<scope>-iNN.png` | `edge-diff-1440-hero-i01.png` |
| Heatmap | `heatmap-1440-<scope>-iNN.png` | `heatmap-1440-products-i01.png` |
| Measurement log | `measurements-1440-<scope>-iNN.json` | `measurements-1440-footer-i01.json` |
| Run manifest | `capture-manifest-1440-iNN.json` | `capture-manifest-1440-i01.json` |

For non-reference widths, replace `1440` with `1280`, `1024`, `768`, `390`, or `320`. Never overwrite an earlier iteration. Evidence storage location is selected during implementation, but all ledger paths must remain repository-relative or artifact-run-relative and reproducible.

## Overlay and Diff Methodology

1. Verify both images have identical pixel dimensions and no scaling. If heights differ, record `page-height` first and compare aligned top bands/sections rather than stretching either image.
2. Align at reference origin `(0, 0)`. Section crops use registered source section bounds, not implementation-derived crop bounds.
3. Produce a 50% opacity overlay with reference and render on separate named layers or channels. Inspect hard transitions, container edges, type baselines, dominant image silhouettes, CTAs, and section-local decorations.
4. Produce an absolute per-channel difference image and a contrast-enhanced heatmap. Retain unenhanced diff data for numerical sampling.
5. Produce an edge comparison for geometry-sensitive regions so color differences do not conceal displacement.
6. Measure each material mismatch in its native category. Record signed coordinate/size/color deltas and the measurement method.
7. Review the full page and every canonical section independently. Tall-page aggregate statistics may hide local failures.
8. Separate anti-aliasing/rasterization fringes from geometry by checking edge displacement, occupied bounds, and repeated behavior at multiple nearby pixels.
9. Open one record per independently correctable root cause. A shared token defect may own several affected evidence locations if all are enumerated.
10. After correction, create a new iteration; never edit prior evidence to resemble the corrected state.

## Severity Policy

Numerical acceptance tolerances remain unresolved under `P-022`. Severity is therefore based on structural impact and material visibility until owner-approved thresholds exist.

| Severity | Classification rule | Release/phase effect |
| --- | --- | --- |
| `critical` | Missing/wrong section; gross document-height drift; broken DOM/content; unreadable essential content; essential interaction unavailable; horizontal overflow that loses content; invalid capture baseline. | Blocks affected phase acceptance immediately. |
| `high` | Material section-boundary error; dominant image, primary heading, or primary CTA displaced/scaled; wrong line wrap changing hierarchy; major crop/layering error; broad incorrect surface color. | Must be corrected or owner-approved as an explicit exception. |
| `medium` | Local spacing, secondary typography, card geometry, crop, icon, or decoration mismatch that is clearly visible at 100%. | Correct before final fidelity acceptance unless explicitly excepted. |
| `low` | Minor effect, border, shadow, small icon alignment, or isolated small offset that does not alter hierarchy. | Track and correct after higher priorities; cannot be silently ignored. |
| `noise` | Rasterization or anti-aliasing variation with no measurable geometry, wrap, color-role, or hierarchy impact. | May be closed only with evidence identifying it as environment noise under `P-021`/`P-022`. |

Severity may increase after full-page or responsive regression review. It may decrease only with fresh measured evidence and a recorded rationale.

## Correction Order

Within each iteration, correct in this order unless a lower item is the proven root cause of a higher one:

1. Capture validity and global page height.
2. Hard section boundaries and full-width surfaces.
3. Section containers, major coordinates, and overlap/layer ownership.
4. Primary typography metrics and line wrapping.
5. Dominant imagery crop, visible bounds, and scale.
6. CTA coordinates, dimensions, and control text alignment.
7. Grid/card geometry, local spacing, and secondary typography.
8. Colors, borders, radii, and shadows.
9. Decorative assets, textures, badges, and minor icons.
10. Browser-rasterization noise review.

Re-render after each coherent correction batch. Do not compensate for an upstream geometry error with downstream local offsets.

## Status, Closure, and Regression Rules

- `open`: mismatch is evidenced and awaits work.
- `in-progress`: a named correction is being applied; original evidence remains immutable.
- `blocked`: correction depends on a named pending item or unavailable asset; affected acceptance remains unpassed.
- `verified`: a fresh deterministic render proves the target within the explicit tolerance and required regressions pass.
- `accepted-exception`: owner explicitly accepts a remaining measured mismatch; approval, rationale, pending ID, and evidence are mandatory.
- `regressed`: a previously verified item fails in a later iteration or viewport and re-enters correction order at its current severity.

A record may become `verified` only when:

1. The correction appears in a new iteration later than `opened_iteration`.
2. Capture readiness passes for that iteration.
3. Paired reference/render evidence and overlay or diff evidence exist.
4. The expected and observed values are freshly measured.
5. The result is inside a stated tolerance; `P-022 unresolved` is not itself a passing tolerance.
6. Full-page alignment, the owning section, adjacent sections, and applicable responsive widths/states show no material regression.
7. `verification_iteration` and `regression_checks` are complete.

Changing a browser version, device scale, font file, scrollbar policy, image master, or capture tool creates a new baseline. All affected verified records require regression evidence; prior proof cannot be carried forward automatically.

## Handling P-021 and P-022

### P-021 — Unknown reference rendering environment

- The Phase 1 fallback is a pinned current stable Chromium at 1440 CSS px, device scale `1`, with every environment detail recorded.
- This is `Assumed` under `P-021`, not a fact about the source screenshot.
- Before the first acceptance iteration, the lead/implementation agent must record exact browser build, OS, headed/headless mode, GPU policy, text antialiasing context where knowable, and scrollbar policy.
- If owner evidence identifies a different target environment, establish a new baseline and rerun all affected typography, color, shadow, and noise comparisons.
- Environment-sensitive differences cannot be labeled `noise` without showing unchanged geometry and localized rasterization-only variance.

### P-022 — Undefined numerical tolerance and exception policy

- No universal pass percentage or implicit ±pixel allowance is authorized in Phase 1.
- Until owner-approved thresholds exist, every material mismatch must be corrected or entered as `accepted-exception` with explicit owner evidence.
- Measurement records may carry feature-specific uncertainty, but reference measurement uncertainty is not permission for implementation drift.
- Aggregate similarity is diagnostic only. Category-level evidence, line wraps, hard boundaries, and dominant coordinates remain mandatory.
- Proposed thresholds, if later approved, must define geometry, color, rasterization, typography, and exception-signoff separately and must not retroactively close records without a fresh comparison.

## P1-T10 Self-Validation

| Requirement | Result | Evidence |
| --- | --- | --- |
| Every master-plan comparison category is representable. | Pass | Exact Comparison Categories includes dimensions, boundaries, coordinates, typography, wrapping, spacing, crop, scale, color, borders, radii, shadows, decoration, layering, state, and overflow. |
| Deterministic 1440 capture contract exists. | Pass | Canonical environment and ten-item readiness gate. |
| Evidence filenames and iterations are deterministic. | Pass | Evidence Naming Contract. |
| Overlay/diff process is defined without relying on aggregate similarity. | Pass | Overlay and Diff Methodology. |
| Five required severity classes are defined. | Pass | Severity Policy. |
| Correction ordering is explicit. | Pass | Correction Order. |
| Closure requires fresh evidence and regression checks. | Pass | Status, Closure, and Regression Rules. |
| Rendering/tolerance uncertainty cites pending authority. | Pass | Handling `P-021` and `P-022`; `P-029` remains relevant to later browser-support/deployment acceptance. |

## Phase 2 Observed Delta Ledger

Iteration `i06` is the first structurally valid measured desktop baseline after correction of the comparison-tool alpha-channel defect. Its reference and render hashes differ, every comparison scope is non-identical, and changed-pixel counts are diagnostic only. Numerical pass tolerances remain `P-022 unresolved`; all records below remain open or blocked and require fresh later evidence.

| Delta ID | Opened | Viewport | Section | Measurement | Categories | Class | Reference | Observed / signed delta | Severity | Root cause | Correction | Owner | Status | Pending IDs | Evidence | Verification | Regression checks | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| V-001 | i06 | 1440 × full @ 1 | global | none | typography, wrap, spacing | Observed | Source glyph envelopes and line boxes | Widespread occupied-width and line-box disagreement | high | Production fonts unavailable | Load/identify fonts, then retune centralized metrics | Phase 3 typography | blocked | P-001, P-002, P-003, P-022 | `artifacts/phase-2/overlays/i06/overlay-1440-full-i06.png` | none | Full page; all sections | Copy remains authoritative |
| V-002 | i06 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-023 | position, size, decoration | Measured | Right-baker reference rectangle | i06 annotation resolved near document top; corrected owner reports exact `(304,6400,706,148)` in i07 | critical | Incorrect measurement owner | Bound ID to positioned foreground composition owner | Phase 2 section integration | verified | P-006, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json` | i07 | Feature and full page passed structural regression | Visual feature fidelity remains open separately |
| V-003 | i06 | 1440 × full @ 1 | products | M-PRODUCTS-001 | section-boundary, size | Measured | One-pixel transition at y=3711 | Corrected to exact `(0,3711,1440,1)` trace in i07 | high | Boundary ID was on container | Moved ID to transparent 1440×1 trace | Phase 2 section integration | verified | P-022, P-023 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json` | i07 | Products/ticker/full page passed | Visual transition and annotation now correct |
| V-004 | i06 | 1440 × full @ 1 | about | M-ABOUT-001 | section-boundary, size | Measured | One-pixel transition at y=1176 | Corrected to exact `(0,1176,1440,1)` trace in i07 | high | Boundary ID was on surface | Moved ID to transparent 1440×1 trace | Phase 2 section integration | verified | P-022, P-023 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json` | i07 | About/hero/full page passed | Visual transition and annotation now correct |
| V-005 | i06 | 1440 × full @ 1 | brand-ticker | M-TICKER-001 | section-boundary, size | Measured | One-pixel transition at y=3650 | Corrected to exact `(0,3650,1440,1)` trace in i07 | medium | Boundary ID was on section | Moved ID to transparent 1440×1 trace | Phase 2 section integration | verified | P-022, P-023 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json` | i07 | Purpose/ticker/products passed | Visual transition and annotation now correct |
| V-006 | i06 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-020 | position, size, layering | Observed | Complete feature composition envelope `(286,5800,849,744)` | i07 owner is the full section: left −286px, top −10px, width +591px, height +66px | high | Envelope measurement is bound to a section-sized owner rather than the visible composition union | Bind the measurement to a non-layout composition trace without moving subjects | Phase 2 section integration | open | P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Atomic envelope record; individual subjects are V-015–V-019 |
| V-007 | i06 | 1440 × full @ 1 | faq | M-FAQ-020 | position, size | Observed | FAQ content union `(210,6559,1125,848)` | i07 owner is the section inner: left −210px, top +41px, width +315px, height −34px | high | Content-envelope annotation is bound to the full inner canvas | Add a non-layout union trace; preserve section geometry and overlaps | Phase 2 section integration | open | P-019, P-022, P-032 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-faq-i07.png` | none | FAQ/footer/full page | All three disclosures remain open; heading and list are V-020–V-022 |
| V-008 | i06 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-020 | position, size | Observed | Testimonial composition union `(107,5188,1226,466)` | i07 owner is the section: left −107px, top −43px, width +214px, height +179px | high | Composition measurement is bound to the full section instead of the visible union | Add a non-layout composition trace; do not alter the canonical section band | Phase 2 section integration | open | P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png` | none | Products/testimonials/feature | Card, fragments, copy, and controls are separated below |
| V-009 | i06 | 1440 × full @ 1 | products | M-PRODUCTS-034 | position, size, crop | Observed | Left oats `(0,4143,268,641)` | i07 begins 97px low and is 46px wider | medium | Contaminated temporary crop and local clipping | Replace/refine oats crop, then retune its independent wrapper and focal point | Phase 3 assets | blocked | P-005, P-007, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-products-i07.png` | none | Products/full page | Red grain is tracked separately as V-029 |
| V-010 | i06 | 1440 × full @ 1 | site-header | M-SITE-HEADER-022 | position, size | Measured | Header Order Now link `(1110,126,105,27)` | i07 left +48.53125px, top −18px, width −38.53125px; height exact | medium | Link wrapper geometry and alignment differ independently of glyph metrics | Correct wrapper position and occupied width while retaining truthful inert behavior | Phase 2 header geometry | open | P-009, P-010, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-site-header-i07.png` | none | Header/hero/full page | Typography is tracked separately as V-014 |
| V-011 | i06 | 1440 × full @ 1 | site-footer | M-FOOTER-021 | position, size | Observed | Footer content union `(203,7444,1028,283)` | i07 measurement wrapper is exact, but visible internal content does not occupy the reference union | high | Structural wrapper was sized to target while its children remain undersized/displaced | Retune child occupancy without moving exact outer bands or container | Phase 3 desktop | open | P-013, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-site-footer-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-footer-i07.png` | none | FAQ/footer/full page | Brand, navigation, legal/social, and pattern causes are V-030–V-033 |
| V-012 | i06 | 1440 × full @ 1 | global | none | crop, scale, decoration, layering | Observed | Clean isolated source visuals | Temporary imagery contaminated or silhouette-shifted in multiple sections | high | Screenshot-derived placeholders and unavailable masters | Replace by stable manifest key; preserve measured wrappers | Phase 3 assets | blocked | P-004, P-005, P-006, P-007, P-008, P-022, P-033 | `artifacts/phase-2/reports/asset-final-regression-i04.md` | none | Every affected section/viewport | `about.granola.scatter` remains composite-only |
| V-013 | i07 | 1440 × full @ 1 | about | M-ABOUT-026 | position, size | Measured | Angled About Us control `(1071,1514,225,126)` | i07 left +3.975px, top −0.552px, width −0.951px, height −5.896px; maximum edge delta 6.448px | low | Rotated control’s untransformed height and origin produce a short/right envelope | Retune the isolated control geometry; require a fresh capture before closure | Phase 2 about geometry | open | P-022, P-032 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-about-i07.png` | none | About/hero/purpose/full page | Source correction exists after i07; no i08 verification is claimed |
| V-014 | i07 | 1440 × full @ 1 | site-header | M-SITE-HEADER-022 | typography, wrap | Observed | Reference Order Now glyph envelope inside the measured link bounds | i07 fallback glyphs occupy only 66.469px of the 105px reference width | medium | Production UI font and weight are unavailable | Load/identify UI font, then tune size, weight, tracking, and underline metrics | Phase 3 typography | blocked | P-003, P-009, P-010, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-site-header-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-header-i07.png` | none | Header/hero/full page | Geometry is tracked separately as V-010 |
| V-015 | i07 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-021 | position, size, crop, scale | Observed | Upper tilted jar `(514,5815,350,363)` | i07 left +45px, top −19px, width +7px, height +59px | high | Temporary jar crop includes contaminated bounds and mismatched focal scale | Replace clean jar asset, then retune only its wrapper and object position | Phase 3 assets | blocked | P-005, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Independent of the feature envelope record |
| V-016 | i07 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-022 | position, size, crop, scale | Observed | Lower upright jar `(527,6150,278,327)` | i07 left +33px and width +43px; top and height exact | high | Temporary lower-jar crop/focal width differs | Replace clean jar asset, then retune only its wrapper width and x-position | Phase 3 assets | blocked | P-005, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Foreground nut-bed annotation remains verified under V-002 |
| V-017 | i07 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-024 | position, size, decoration | Observed | Circular badge `(399,5932,163,163)` | i07 left +43px, top −19px, width/height +15px | medium | Temporary badge and local overlap geometry are oversized/displaced | Replace clean badge, then retune its independent circle wrapper | Phase 3 assets | blocked | P-004, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Does not alter jar wrappers |
| V-018 | i07 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-025 | position, size, crop, scale | Observed | Left baker `(330,6113,181,337)` | i07 left +3px, top +70px, width +54px, height −77px | high | Temporary illustration silhouette and wrapper scale differ | Replace clean illustration, then retune only left-baker placement and scale | Phase 3 assets | blocked | P-006, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Right baker is V-019 |
| V-019 | i07 | 1440 × full @ 1 | featured-product | M-FEATURED-PRODUCT-026 | position, size, crop, scale | Observed | Right baker `(823,6270,254,262)` | i07 left +28px, top +45px, width +4px; height exact | high | Temporary illustration silhouette and local offset differ | Replace clean illustration, then retune only right-baker placement | Phase 3 assets | blocked | P-006, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-featured-product-i07.png` | none | Feature/full page | Left baker is V-018 |
| V-020 | i07 | 1440 × full @ 1 | faq | M-FAQ-021 | position, size | Observed | Heading/underline `(215,6645,580,60)` | i07 left −6px, top −65px, width +35px, height −21px | high | Heading wrapper geometry and boundary overlap disagree with the recorded target | Reconcile target overlap against the source image, then retune wrapper without changing FAQ state | Phase 2 FAQ geometry | open | P-015, P-022, P-035 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-faq-i07.png` | none | FAQ/featured-product/footer | Typography remains V-021; measurement/reference conflict must not be guessed closed |
| V-021 | i07 | 1440 × full @ 1 | faq | M-FAQ-021 | typography, wrap | Observed | Reference heading glyph and underline occupancy | i07 fallback heading is visibly undersized and uses different occupied-width metrics | high | Production UI/display font and exact punctuation are unresolved | Confirm copy/font, then tune font size, weight, tracking, line height, and underline thickness | Phase 3 typography | blocked | P-002, P-003, P-015, P-022, P-035 | `artifacts/phase-2/overlays/i07/overlay-1440-faq-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-faq-i07.png` | none | FAQ/full page | Geometry remains V-020 |
| V-022 | i07 | 1440 × full @ 1 | faq | M-FAQ-023 | position, size, spacing, wrap | Observed | FAQ list union `(215,6719,949,401)` | i07 left +2px, top −43px, width +33px, height +99px | high | Fixed row heights and broad list wrapper do not match the source union | Retune list top/width and per-row/rule/panel spacing after copy metrics are authoritative | Phase 3 desktop/type | blocked | P-014, P-015, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-faq-i07.png` | none | FAQ/footer/full page | Preserve three-open reference state and disclosure behavior |
| V-023 | i07 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-021 | position, size, radius, shadow | Measured | White card `(221,5213,991,416)` | i07 measurement rectangle is exact, but raster edge/radius/shadow treatment differs in the section diff | medium | Wrapper geometry is exact while local radius/shadow rendering remains approximate | Tune radius and shadow against edge evidence without moving the card | Phase 3 desktop | open | P-016, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png`; `artifacts/phase-2/diffs/i07/edge-diff-1440-testimonials-i07.png` | none | Products/testimonials/feature | Independent of composition-owner V-008 |
| V-024 | i07 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-022 | position, size, crop, scale | Observed | Left brownie `(109,5188,235,208)` | i07 left +62px, top +87px, width −45px, height −9px | high | Temporary brownie crop and local placement differ | Replace clean fragment, then retune only the left decoration | Phase 3 assets | blocked | P-005, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png` | none | Testimonials/full page | Right fragment is V-025 |
| V-025 | i07 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-023 | position, size, crop, scale | Observed | Right brownie `(1095,5222,238,205)` | i07 left +16px, top +70px, width −69px, height −14px | high | Temporary brownie crop and local placement differ | Replace clean fragment, then retune only the right decoration | Phase 3 assets | blocked | P-005, P-008, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png` | none | Testimonials/full page | Left fragment is V-024 |
| V-026 | i07 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-024 | typography, wrap, spacing, size | Observed | Quote/rating/attribution union `(385,5314,664,219)` | i07 top −4px and height −33.219px; visible glyph metrics and spacing differ | high | Production fonts and final testimonial copy are unavailable | Confirm copy/fonts, then tune quote, rating, attribution, and internal gaps | Phase 3 typography | blocked | P-001, P-003, P-016, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png` | none | Testimonials/full page | Controls are independent V-027 |
| V-027 | i07 | 1440 × full @ 1 | testimonials | M-TESTIMONIALS-025 | size, interaction-state, decoration | Observed | Two-control union `(1019,5504,123,62)` | i07 x/y/width exact; height −3px and source control artwork differs | medium | CSS fallback circles replace unavailable control artwork; behavior policy remains unresolved | Preserve two visible disabled controls; replace artwork and tune 62px union after policy confirmation | Phase 3 interaction/assets | blocked | P-017, P-022, P-034 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-testimonials-i07.png` | none | Testimonials/full page; keyboard state | No behavior change is authorized by this record |
| V-028 | i07 | 1440 × full @ 1 | products | M-PRODUCTS-035 | position, size, crop | Observed | Right red grain `(1134,4090,306,702)` | i07 left +20px, top +55px, width −20px; right edge and height exact | medium | Contaminated temporary crop and right-edge clipping | Replace/refine grain crop, then retune its independent wrapper and focal point | Phase 3 assets | blocked | P-005, P-007, P-022 | `artifacts/phase-2/reports/runtime-validation-1440-i07.json`; `artifacts/phase-2/overlays/i07/overlay-1440-products-i07.png` | none | Products/full page | Left oats remain V-009 |
| V-029 | i07 | 1440 × full @ 1 | site-footer | M-FOOTER-022 | typography, size, position, logo | Observed | Brand/contact column `(203,7444,347,277)` | i07 wrapper is exact; wordmark and contact content are visibly undersized/displaced | high | Full production logo, body font, and confirmed contact copy are unavailable | Replace logo/copy sources, then retune only brand/contact internals | Phase 3 typography/assets | blocked | P-004, P-013, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-site-footer-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-footer-i07.png` | none | Footer/full page | Outer bands and column wrapper remain fixed |
| V-030 | i07 | 1440 × full @ 1 | site-footer | M-FOOTER-023 | typography, size, position, spacing | Observed | Navigation column `(639,7465,143,250)` | i07 wrapper is exact; link glyph scale and vertical occupancy differ | medium | UI font and final navigation labels/destinations are unresolved | Confirm labels/font, then retune navigation line metrics and gaps | Phase 3 typography | blocked | P-003, P-009, P-010, P-013, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-site-footer-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-footer-i07.png` | none | Footer/header navigation/full page | Brand/contact and legal/social are separate records |
| V-031 | i07 | 1440 × full @ 1 | site-footer | M-FOOTER-024 | typography, size, position, spacing | Observed | Legal/social column `(878,7518,353,194)` | i07 wrapper is exact; legal, registration, social, email, and phone content remain undersized/displaced | high | Final legal/contact copy, URLs/icons, and font metrics are unavailable | Confirm sources, then retune only legal/social internals | Phase 3 typography/assets | blocked | P-012, P-013, P-022, P-034 | `artifacts/phase-2/overlays/i07/overlay-1440-site-footer-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-footer-i07.png` | none | Footer/full page | Preserve truthful pending links |
| V-032 | i07 | 1440 × full @ 1 | site-footer | M-FOOTER-025 | decoration, crop, opacity | Observed | Botanical field `(0,7580,1440,172)` | i07 wrapper is exact; temporary/fallback botanical artwork differs from the reference raster | medium | Clean botanical master is unavailable | Replace pattern through the stable asset key, then tune repeat/crop/opacity without moving its envelope | Phase 3 assets | blocked | P-007, P-022 | `artifacts/phase-2/overlays/i07/overlay-1440-site-footer-i07.png`; `artifacts/phase-2/diffs/i07/diff-1440-site-footer-i07.png` | none | Footer/full page | Navy field and closing strip remain exact |
