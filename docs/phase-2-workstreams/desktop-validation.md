# Phase 2 Desktop Pixel-Validation Workstream

## Purpose and Authority

This workstream defines `P2-T17` through `P2-T19`: the first deterministic 1440-pixel render, exhaustive measurement and image comparison, and initial visual-delta ledger population. It is a planning artifact only. `Webpage.png` at 1440 × 7820 is authoritative; `docs/reference-measurements.md` owns geometry, and `docs/visual-delta-ledger.md` owns comparison categories, evidence fields, severity, status, closure, and regression policy.

Phase 2 proves that the complete structural desktop implementation can be rendered and measured. It does not claim final Phase 4 pixel sign-off. “Visually similar,” an aggregate similarity percentage, or a clean-looking full-page thumbnail cannot pass this workstream.

## Governing Invariants

- Capture the implementation at exactly 1440 CSS pixels wide, device scale factor `1`, with full-page height determined by the rendered document.
- Compare against the immutable 1440 × 7820 reference in source-pixel coordinates with origin `(0, 0)` and half-open rectangles.
- Preserve all eleven canonical sections and exactly eleven product tiles in the measured 4–3–4 arrangement.
- Validate every one of the 93 unique `M-###` records by exact record or by an exhaustive group whose members are enumerated below.
- Validate all 17 canonical delta categories independently; an aggregate score is diagnostic only.
- Preserve per-record reference tolerances as measurement uncertainty, not permission for implementation drift. `P-022` remains unresolved.
- Treat the pinned Chromium environment as a reversible baseline assumption under `P-021`, not evidence of the original screenshot environment.
- Never overwrite evidence. Every correction produces a new immutable iteration.
- Never compensate for upstream page or section drift with downstream local offsets.
- A delta closes only with a fresh later render, fresh measurements, paired evidence, and regression checks.

## Dependencies and Entry Gate

Execution may begin only after:

1. The Phase 2 application scaffold, tokens, content/configuration, semantic asset registration, eleven-section DOM, desktop section reconstruction, and reference-supported interactions are implemented.
2. All temporary fonts and images report loaded before capture; missing resources and console/runtime errors are zero.
3. The deterministic FAQ state shows all three answers visible, and testimonial arrows are visible but disabled when only one confirmed testimonial is present.
4. The implementation exposes stable section IDs matching the canonical architecture and stable selectors or test IDs for all 93 measurement targets.
5. The capture implementation can record the exact browser build, OS, headless/headed mode, viewport, device scale, color scheme, reduced-motion state, scrollbar policy, font inventory, asset completion, URL/commit identity, and capture timestamp.
6. The source checksum is verified as `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.

Dependencies on other planned tasks are `P2-T01`–`P2-T16`; `P2-T18` depends on `P2-T17`, and `P2-T19` depends on `P2-T18`.

## Deterministic 1440 Capture Contract

### Environment manifest

Each iteration writes `capture-manifest-1440-iNN.json` before screenshots are accepted. It records:

- exact Chromium executable and version;
- OS/version, headed or headless mode, GPU policy, locale, timezone, color scheme, reduced-motion setting, and scrollbar behavior;
- viewport width `1440`, device scale `1`, zoom `100%`, and full-page height policy;
- application URL, Git/worktree identity if available, build/dev-server mode, and capture command;
- loaded font family/file list and completion state;
- loaded asset manifest keys and natural dimensions;
- deterministic UI state, including all three FAQ answers open and the single testimonial selected;
- document `scrollWidth`, `clientWidth`, `scrollHeight`, and body/root computed dimensions;
- reference filename, dimensions, and checksum;
- capture start/end timestamps and readiness-gate results.

The first implementation run pins the currently resolved Chromium build and documents it under `P-021`. A changed browser, device scale, font, scrollbar policy, image master, capture tool, or rendering mode creates a new baseline and invalidates inherited visual verification for affected records.

### Readiness gate

The capture script must fail without producing acceptance evidence when any condition is false:

1. viewport width is 1440 CSS pixels and device scale is `1`;
2. zoom is 100% and no browser UI changes content width;
3. `document.fonts.ready` has resolved and every required face is loaded;
4. all relevant images are complete with non-zero natural dimensions;
5. animations, transitions, caret blinking, autoplay, and non-deterministic motion are disabled;
6. deterministic interaction state is applied;
7. the page starts at scroll origin `(0, 0)`;
8. no loading overlays, focus rings caused only by automation, or transient states remain;
9. console errors, uncaught exceptions, failed requests, and hydration/runtime warnings are zero;
10. `scrollWidth === clientWidth === 1440` and no essential element is clipped by accidental horizontal overflow;
11. section IDs and all required measurement selectors resolve exactly once, except explicitly grouped product tiles which resolve exactly eleven times;
12. the source checksum and dimensions match the authority.

### Required capture set

For iteration `i01` and every correction iteration, create:

- one full-page render;
- eleven section renders cropped to the registered reference section bounds, never implementation-derived bounds;
- one 50% source/render overlay for the full page and each section;
- one unenhanced absolute per-channel diff plus one contrast-enhanced heatmap for the full page and each section;
- edge-diff images for the full page and all geometry-sensitive sections;
- one machine-readable full-page measurement log and one per-section measurement log;
- one run manifest and one capture-readiness report.

The full render must retain its actual rendered height. For section comparison, pad or crop only in derived comparison artifacts while preserving the raw render; never resize either source or render to force dimensions to agree.

## Evidence Naming and Storage Contract

Use lowercase ASCII kebab case, two-digit immutable iterations, canonical section IDs, and the Phase 1 filename patterns:

| Artifact | Required pattern |
| --- | --- |
| Reference full page | `reference-1440-full.png` |
| Reference section | `reference-1440-<section>.png` |
| Render | `render-1440-<scope>-iNN.png` |
| Overlay | `overlay-1440-<scope>-iNN.png` |
| Absolute diff | `diff-1440-<scope>-iNN.png` |
| Edge diff | `edge-diff-1440-<scope>-iNN.png` |
| Heatmap | `heatmap-1440-<scope>-iNN.png` |
| Measurement log | `measurements-1440-<scope>-iNN.json` |
| Readiness report | `readiness-1440-iNN.json` |
| Run manifest | `capture-manifest-1440-iNN.json` |

Scopes are `full`, `announcement`, `site-header`, `hero`, `about`, `purpose`, `brand-ticker`, `products`, `testimonials`, `featured-product`, `faq`, and `site-footer`. Evidence paths must be reproducible and repository-relative or artifact-run-relative. Prior iterations are immutable.

## Image Comparison Method

For each scope:

1. Preserve the reference pixels and raw render without resampling, normalization, color correction, or stretching.
2. Align both images at source origin `(0, 0)`; derive section crops from canonical reference bounds.
3. Generate a 50% opacity overlay with separately identifiable source/render layers or channels.
4. Generate an unenhanced absolute per-channel diff and retain its underlying values.
5. Generate a contrast-enhanced heatmap only as a locator; it is not pass/fail evidence.
6. Generate an edge comparison to distinguish displacement from color/rasterization differences.
7. Measure each mismatch in its native category and record signed coordinate, size, color, or metric deltas where possible.
8. Inspect at 100% scale, then inspect the full-page overview. Local evidence overrides a reassuring aggregate view.
9. Separate antialiasing noise from geometry using edge displacement, occupied bounds, and repeated neighboring-pixel behavior.
10. Open one delta per independently correctable root cause. A shared token defect may own multiple locations only when every affected record is listed.

## All 17 Delta Categories

Every first-render audit must explicitly return `pass`, `delta opened`, or `blocked by pending ID` for each category:

1. `page-height` — actual document height, canvas alignment, bottom extent, and overflow.
2. `section-boundary` — section starts/ends, hard transitions, inferred ownership boundaries, and overlaps.
3. `position` — `x/y`, anchor, alignment, and relative offset.
4. `size` — width, height, aspect ratio, and occupied bounds.
5. `typography` — family assumption, weight, size, line height, tracking, baseline, and occupied box.
6. `wrap` — line count, deliberate breaks, word distribution, and hierarchy-changing wraps.
7. `spacing` — padding, margins, gaps, rhythm, and inter-element distances.
8. `crop` — source region, focal point, clipping, contamination, and object position.
9. `scale` — rendered asset and visible-subject scale.
10. `color` — surfaces, text, border, gradient, and repeated color roles using raw samples.
11. `border` — width, style, color, and edge treatment.
12. `radius` — cards, pills, tiles, and image corners.
13. `shadow` — offset, blur, spread, opacity, and compositing footprint.
14. `decoration` — illustration, texture, ingredient, rule, badge, and ornament placement.
15. `layering` — z-order, overlap, clipping, and stacking contexts.
16. `interaction-state` — all screenshot-supported default/open/visible/disabled states.
17. `responsive-overflow` — at Phase 2, the 1440-width overflow/collision/essential-content-loss check; later widths remain Phase 3 ownership.

No category may be omitted because another category appears correct. Aggregate similarity may be recorded as supplemental diagnostics but cannot pass a category, lower severity, verify a record, or close a delta.

## Exhaustive Ownership of All 93 Measurement Records

The measurement harness must emit expected rectangle, observed rectangle, signed edge/size deltas, selector, capture scope, evidence paths, and applicable visual categories for every ID below. Group membership is exhaustive and totals 93 unique records.

| Validation group | Count | Exact measurement ownership | Mandatory checks |
| --- | ---: | --- | --- |
| Announcement | 4 | `M-ANNOUNCEMENT-001`, `M-ANNOUNCEMENT-002`, `M-ANNOUNCEMENT-010`, `M-ANNOUNCEMENT-020` | Canvas top, gold/white transition at y=60, section band, announcement action text. |
| Site header | 4 | `M-SITE-HEADER-010`, `M-SITE-HEADER-020`, `M-SITE-HEADER-021`, `M-SITE-HEADER-022` | Section ownership, navigation container, logo, header Order Now link. |
| Hero | 8 | `M-HERO-010`, `M-HERO-020`, `M-HERO-021`, `M-HERO-022`, `M-HERO-023`, `M-HERO-024`, `M-HERO-025`, `M-HERO-026` | Section band, headline, jar, nut bed, composition union, vegetarian mark, support line, CTA. |
| About | 9 | `M-ABOUT-001`, `M-ABOUT-010`, `M-ABOUT-020`, `M-ABOUT-021`, `M-ABOUT-022`, `M-ABOUT-023`, `M-ABOUT-024`, `M-ABOUT-025`, `M-ABOUT-026` | Hard y=1176 transition, section band, story envelope, badge, media, icon grid, belief copy, edge CTA, angled About control. |
| Purpose | 11 | `M-PURPOSE-001`, `M-PURPOSE-010`, `M-PURPOSE-020`, `M-PURPOSE-021`, `M-PURPOSE-022`, `M-PURPOSE-023`, `M-PURPOSE-024`, `M-PURPOSE-025`, `M-PURPOSE-026`, `M-PURPOSE-027`, `M-PURPOSE-028` | Hard y=1709 transition, section band, title composition, three dominant tiles, both CTAs, principle copy, lower compositions. |
| Brand ticker | 3 | `M-TICKER-001`, `M-TICKER-010`, `M-TICKER-020` | Hard y=3650 transition, exact 61-pixel section/surface, horizontal clipping. |
| Products | 19 | `M-PRODUCTS-001`, `M-PRODUCTS-010`, `M-PRODUCTS-020`, `M-PRODUCTS-021`, `M-PRODUCTS-022`, `M-PRODUCTS-023`, `M-PRODUCTS-024`, `M-PRODUCTS-025`, `M-PRODUCTS-026`, `M-PRODUCTS-027`, `M-PRODUCTS-028`, `M-PRODUCTS-029`, `M-PRODUCTS-030`, `M-PRODUCTS-031`, `M-PRODUCTS-032`, `M-PRODUCTS-034`, `M-PRODUCTS-035`, `M-PRODUCTS-036`, `M-PRODUCTS-037` | Hard y=3711 transition, section/lockup/grid, eleven individual tiles in 4–3–4 order, edge decorations, statement, CTA. |
| Testimonials | 7 | `M-TESTIMONIALS-010`, `M-TESTIMONIALS-020`, `M-TESTIMONIALS-021`, `M-TESTIMONIALS-022`, `M-TESTIMONIALS-023`, `M-TESTIMONIALS-024`, `M-TESTIMONIALS-025` | Inferred y=5145 ownership, composition/card, both fragments, testimonial copy, visible arrow pair and deterministic disabled state. |
| Featured product | 9 | `M-FEATURED-PRODUCT-010`, `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-021`, `M-FEATURED-PRODUCT-022`, `M-FEATURED-PRODUCT-023`, `M-FEATURED-PRODUCT-024`, `M-FEATURED-PRODUCT-025`, `M-FEATURED-PRODUCT-026`, `M-FEATURED-PRODUCT-027` | Inferred y=5790 ownership, complete composition, jars, nuts, character illustrations, badge, claim, decorative placement/layering. |
| FAQ/community | 9 | `M-FAQ-010`, `M-FAQ-020`, `M-FAQ-021`, `M-FAQ-022`, `M-FAQ-023`, `M-FAQ-024`, `M-FAQ-025`, `M-FAQ-026`, `M-FAQ-027` | Inferred y=6600 ownership, title/list, 41-pixel upward FAQ-pill overlap, three-answer state, three lower controls, baker illustration. |
| Footer | 11 | `M-FOOTER-001`, `M-FOOTER-002`, `M-FOOTER-003`, `M-FOOTER-010`, `M-FOOTER-020`, `M-FOOTER-021`, `M-FOOTER-022`, `M-FOOTER-023`, `M-FOOTER-024`, `M-FOOTER-025`, `M-FOOTER-026` | Hard y=7414 and y=7752 transitions, bottom y=7820, section/navy/gold bands, logo, content groups, registration/legal region, botanical decoration. |

The total is `4 + 4 + 8 + 9 + 11 + 3 + 19 + 7 + 9 + 9 + 11 = 93`. The harness must reject duplicate IDs, missing IDs, unexpected IDs, non-unique selectors, and measurements outside the 1440 × 7820 reference coordinate space.

## Mandatory High-Value Checks

The first-render report must call out these results separately even though they also appear in the 93-record matrix:

- actual page height versus 7820 and canvas top/bottom alignment;
- hard transitions at y=60, 1176, 1709, 3650, 3711, 7414, and 7752;
- inferred shared-peach ownership boundaries at y=5145, 5790, and 6600 with their registered uncertainty;
- every dominant image/composition rectangle in hero, about, purpose, testimonials, featured product, FAQ, and footer;
- all 13 CTA/control coordinate references from the Phase 1 CTA register;
- product-grid envelope and each of the eleven tile rectangles, preserving rows 4–3–4;
- testimonial composition/card, food fragments, copy, and visible arrow pair;
- featured-product composition, product stack, illustrations, badge, claim, and overlaps;
- FAQ envelope, title/list, all-three-open state, upward pill overlap, controls, and baker;
- footer start, navy information field, gold closing strip, and canvas ending;
- `scrollWidth === clientWidth === 1440`, with no accidental clipping or lost essential content.

## Measurement Log Schema

Each `measurements-1440-<scope>-iNN.json` contains:

- iteration, viewport, browser/build, scope, reference checksum, render/evidence paths, and readiness status;
- measurement ID, section ID, selector/test ID, expected rectangle, reference tolerance, evidence class, parent anchor, alignment, and layer;
- observed rectangle, signed `left/top/right/bottom/width/height` deltas, and measurement method;
- applicable categories and asset/content identifiers where relevant;
- crop/overlap notes, interaction state, pending IDs, severity candidate, and delta ID if opened;
- duplicate/missing/out-of-bounds diagnostics;
- group and global reconciliation totals.

Text records additionally capture occupied box, line count, line boxes, baselines where measurable, computed family/weight/size/line-height/tracking, and deliberate-break agreement. Images additionally capture display box, visible-subject bounds, object-fit/object-position, clipping box, natural dimensions, and manifest key.

## First-Render Acceptance Gate

Iteration `i01` may pass the Phase 2 first-render gate only when:

- readiness passes and all required raw/derived evidence exists;
- the implementation renders all eleven canonical sections in order;
- the full-page measurement log contains exactly 93 unique expected IDs with observed evidence or an explicit blocking record;
- all 17 categories have an explicit result for every applicable scope;
- all eleven product tiles exist in the measured 4–3–4 arrangement;
- all required content, controls, dominant imagery, and layer owners exist;
- FAQ and testimonial deterministic states match the Phase 1 handoff;
- no runtime/console/resource error or accidental horizontal overflow exists;
- every material mismatch is entered into the delta ledger with evidence, severity, root-cause status, owner, and pending IDs;
- critical capture, missing-section, missing-element, product-count, DOM-order, runtime, or overflow failures are corrected before Phase 2 can complete.

The gate does not require every high/medium/low visual delta to be fixed. It requires those deltas to be measured, evidenced, classified, and handed to Phase 3. A blocked delta must cite an existing pending ID and cannot be represented as passed.

## Correction Priority and Iteration Policy

Apply corrections in this order unless a lower-level defect is proven to be the root cause of a higher-level one:

1. Capture validity, reference identity, and global page height.
2. Hard section boundaries and full-width surfaces.
3. Section containers, major coordinates, ownership, overlap, clipping, and layering.
4. Primary typography metrics and line wrapping.
5. Dominant imagery crop, visible bounds, and scale.
6. CTA/control coordinates, dimensions, and text alignment.
7. Product grid/card geometry, local spacing, and secondary typography.
8. Colors, borders, radii, and shadows.
9. Decorative assets, textures, badges, and minor icons.
10. Browser-rasterization noise review.

Batch only corrections sharing a demonstrated root cause. Re-render after each coherent batch. Record the old and new iterations; never mutate old screenshots or logs. Upstream corrections require regression of every downstream section whose absolute y-position can change.

## Visual-Delta Ledger Population

The future execution updates the implementation-stage delta ledger using the complete schema in `docs/visual-delta-ledger.md`. IDs are sequential `V-001`, `V-002`, and never reused. Each row includes its opening/checking iteration, viewport/browser, section, measurement ID, one canonical category, evidence class, expected and observed values, explicit tolerance or `P-022 unresolved`, signed delta, severity, root cause, correction, owner, status, pending IDs, evidence paths, and closure/regression fields.

Ledger rules:

- One independently correctable root cause per record; enumerate all affected IDs for a shared-token defect.
- Use `critical`, `high`, `medium`, `low`, or `noise` exactly as Phase 1 defines them.
- Use only `open`, `in-progress`, `blocked`, `verified`, `accepted-exception`, or `regressed` for delta status.
- `P-022 unresolved` is not a passing tolerance.
- `noise` requires evidence of unchanged geometry and localized environment-sensitive rasterization under `P-021`/`P-022`.
- `accepted-exception` requires explicit owner, date, rationale, pending ID, and fresh evidence; Phase 2 agents cannot self-approve it.
- No delta is closed by an aggregate score, absence from a heatmap thumbnail, or subjective inspection.

## Regression Policy

A record can become `verified` only in a later iteration than the one that opened it and only when fresh readiness, render, overlay/diff, and measurement evidence proves the correction. Regression checks include:

- the owning measurement and category;
- the full page and owning section;
- preceding/following section boundaries;
- sibling records sharing the same token, container, asset, stacking context, or interaction state;
- all downstream absolute y-positions after height or flow changes;
- all eleven product tiles after any grid correction;
- all 13 CTA/control references after shared pill/link changes;
- page height and horizontal overflow after every geometry correction.

If any check fails, mark the prior item `regressed`, retain all former evidence, and return it to the correction queue at its current evidence-based severity. Changing the capture baseline requires revalidation of all affected previously verified items.

## Ordered Phase 2 Tasks

### P2-T17 — Establish Deterministic 1440 Render and Evidence Baseline

- **Purpose:** Produce a reproducible first full-page and section capture set whose environment and state are sufficiently controlled for pixel measurement.
- **Inputs:** Completed `P2-T01`–`P2-T16`; `Webpage.png`; capture contract and naming rules in `docs/visual-delta-ledger.md`; canonical sections and deterministic interaction state.
- **Preconditions:** Entry gate above passes; source checksum is verified; all measurement selectors exist.
- **Exact actions:** Pin and record Chromium/environment details; implement the readiness checks; lock UI state; copy immutable reference evidence; capture full page and eleven registered section scopes; write the run manifest/readiness report; generate overlays, absolute diffs, heatmaps, edge diffs, and initial measurement logs without resampling.
- **Future files/directories affected:** The implementation-selected capture script/config and evidence artifact directory; no Phase 2 planning path prescribes a package or tool before tooling planning resolves it.
- **Outputs:** `i01` manifest, readiness report, raw full/section renders, reference crops, overlays, diffs, heatmaps, edge diffs, and measurement-log shells.
- **Validation procedure:** Re-run capture from a clean browser session; verify environment manifests match, selectors resolve, image dimensions are stable, and no readiness failure is suppressed.
- **Visual evidence required:** Full page plus all eleven sections in every required artifact class.
- **Dependencies:** `P2-T01`–`P2-T16`.
- **Related measurements:** All 93 records, initially for selector/scope ownership; metadata and hard boundaries receive first numeric checks.
- **Related content:** All 66 records through loaded/deterministic-state readiness; detailed type comparison occurs in `P2-T18`.
- **Related assets:** All 56 manifest records through load/readiness and CSS-native ownership; detailed crop/scale comparison occurs in `P2-T18`.
- **Related pending IDs:** `P-021`, `P-022`, `P-023`, `P-029`.
- **Failure/recovery:** Abort the iteration on readiness failure, retain diagnostic logs only, correct the baseline, and restart with the same iteration number only if no acceptance evidence was issued; otherwise increment the iteration and preserve prior artifacts.
- **Completion criteria:** A reproducible, immutable, readiness-passing `i01` evidence set exists with all scopes and environment metadata.

### P2-T18 — Measure and Compare All Desktop Evidence

- **Purpose:** Convert the first render into exhaustive source/render geometry and visual evidence for every required category and measurement.
- **Inputs:** Valid `P2-T17` evidence; all Phase 1 geometry/content/asset/token/layer authorities.
- **Preconditions:** `i01` readiness passes; raw source and render evidence are immutable and aligned at `(0, 0)`.
- **Exact actions:** Measure actual page dimensions; validate hard/inferred boundaries; collect observed rectangles and signed deltas for all 93 IDs; compare all 17 categories by scope; perform mandatory high-value checks; inspect 100% overlays/diffs/edges; attach content/asset identifiers; run duplicate/missing/out-of-bounds checks; issue a first-render gate report.
- **Future files/directories affected:** Measurement JSON, comparison reports, and evidence artifacts selected by implementation tooling.
- **Outputs:** Complete full/section measurement logs, category coverage matrix, 93-record reconciliation, and first-render gate result.
- **Validation procedure:** Assert exactly 93 unique expected/observed measurement rows; assert 17-category coverage; verify group counts sum to 93; verify eleven product IDs and all 13 CTA references; independently inspect hard transitions and canvas extent.
- **Visual evidence required:** Paired full/section captures, overlays, diffs, heatmaps, and edge evidence linked from every material finding.
- **Dependencies:** `P2-T17`.
- **Related measurements:** Every exact ID in the exhaustive ownership table.
- **Related content:** All 66 content records, especially typography, wrap, and deterministic FAQ/testimonial state.
- **Related assets:** All 56 records, with rendered-placement authority from geometry and extraction identity from the manifest.
- **Related pending IDs:** `P-001`–`P-008`, `P-014`–`P-017`, `P-021`–`P-026`, `P-030`, `P-031`, `P-033`–`P-035` as applicable; primary baseline uncertainty remains `P-021`/`P-022`.
- **Failure/recovery:** Treat missing evidence as failure, not pass; repair selectors/capture/state and issue a fresh iteration. Do not infer observed values from intended CSS or aggregate image statistics.
- **Completion criteria:** Every measurement and applicable category has measured evidence or an explicit pending-backed blocker, and the first-render gate is evidenced.

### P2-T19 — Populate and Prioritize the Visual-Delta Ledger

- **Purpose:** Turn every material first-render mismatch into an actionable, evidence-linked correction backlog for Phase 2 critical fixes and Phase 3 fidelity work.
- **Inputs:** Complete `P2-T18` logs, category matrix, gate report, overlays/diffs, and Phase 1 ledger schema.
- **Preconditions:** Measurement completeness and category coverage checks pass; findings are classified by root cause where knowable.
- **Exact actions:** Assign immutable sequential delta IDs; open one record per independently correctable cause; classify severity/status; attach measurement/content/asset/pending IDs; prioritize using the correction order; correct Phase 2-blocking critical defects and capture fresh iterations; record regressions; hand remaining evidenced deltas to Phase 3.
- **Future files/directories affected:** The implementation-stage visual-delta ledger and immutable evidence artifact directory.
- **Outputs:** Populated ledger, correction queue, verified critical-fix evidence, accepted first-render gate, and ordered Phase 3 desktop-fidelity backlog.
- **Validation procedure:** Schema-validate every row; reject missing evidence/tolerance/pending/owner fields; confirm no aggregate score closed a record; verify every material `P2-T18` finding maps to a delta or documented pass; rerun full/adjacent/sibling regressions for corrected items.
- **Visual evidence required:** Opening evidence for every delta and later fresh evidence for every `verified` record; explicit owner evidence for any `accepted-exception`.
- **Dependencies:** `P2-T18`; correction iterations may depend on owning implementation tasks.
- **Related measurements:** All 93 records through pass/delta/blocker disposition.
- **Related content:** All 66 records through category findings and pending-backed uncertainty.
- **Related assets:** All 56 records through crop/scale/decoration/layer findings.
- **Related pending IDs:** `P-021`, `P-022`, `P-023`, `P-029`, plus the specific pending IDs attached to each affected measurement/content/asset record.
- **Failure/recovery:** Reopen omissions; mark contradicted prior verification `regressed`; recapture after any baseline or implementation change; never downgrade or close without fresh evidence.
- **Completion criteria:** Every material mismatch is recorded, all Phase 2-blocking critical defects are corrected and freshly verified, remaining deltas are ordered for Phase 3, and no row relies on subjective or aggregate-only acceptance.

## Phase 2 Acceptance Evidence

This workstream supplies acceptance evidence when:

- deterministic `i01` full-page and eleven-section capture sets exist;
- exactly 93 unique measurement records have observed disposition;
- all 17 delta categories have explicit scope-level outcomes;
- page height, all hard transitions, dominant imagery, all 13 CTA/control references, eleven product tiles, testimonial, feature, FAQ, footer, and overflow checks are separately evidenced;
- all material mismatches are entered in the delta ledger;
- critical structural/runtime/capture/accessibility/overflow failures are fixed and freshly verified;
- remaining fidelity work is an ordered, evidence-linked Phase 3 backlog rather than an unmeasured “polish” list.

## Assumptions and Pending Authority

- **`P-021`:** A pinned current stable Chromium at 1440 CSS pixels and device scale `1` is the reversible baseline; it is not asserted to match the unknown source environment.
- **`P-022`:** No global numeric tolerance or exception policy is invented. Per-record source uncertainty remains visible, and every material mismatch is corrected or remains open/pending-backed.
- **`P-023`:** Screenshot-sampled colors/effects are evidence-derived, not owner-approved production tokens; mismatches are still measured.
- **`P-029`:** Phase 2 desktop capture does not establish the final deployment/browser-support matrix.
- Fonts, assets, copy, and interactions retain their existing `P-###` ownership. Validation reports facts; it does not silently resolve pending entries.

## Dependencies, Conflicts, and Lead Reconciliation Notes

- **Dependency:** Tooling planning must choose the actual capture/diff mechanism while preserving this evidence contract; this workstream does not require an additional runtime library by default.
- **Dependency:** Section implementation must provide unique selectors or test IDs for all measurement targets without changing visible output.
- **Dependency:** Content/interaction implementation must expose the deterministic all-open FAQ and single-testimonial state before capture.
- **Potential conflict:** Any workstream planning a 12-tile or conventional symmetric product grid conflicts with exact evidence and must be reconciled to eleven tiles in 4–3–4.
- **Potential conflict:** Any implementation-derived section crop, resized comparison, implicit tolerance, aggregate-score pass, or overwritten iteration conflicts with Phase 1 QA authority.
- **Potential conflict:** Geometry uses 93 unique records even though earlier narrative reports mentioned 94 before lead deduplication; the Phase 1 validation and Phase 2 ledger establish 93 as authoritative.

## Subagent Return Summary

- **Files changed:** `docs/phase-2-workstreams/desktop-validation.md` only.
- **Proposed tasks:** 3 (`P2-T17`, `P2-T18`, `P2-T19`).
- **Pending IDs:** Primary `P-021`, `P-022`, `P-023`, `P-029`; record-specific existing IDs remain attached during comparison. No pending item added or resolved.
- **Assumptions:** Pinned Chromium/device scale `1`; deterministic static reference state; no implicit numerical tolerance; immutable iteration evidence.
- **Dependencies:** Completed implementation tasks `P2-T01`–`P2-T16`, stable measurement selectors, loaded fonts/assets, deterministic interactions, and implementation-selected capture tooling.
- **Conflicts:** 12-tile grids, implementation-derived crop bounds, resized references, aggregate-only acceptance, implicit tolerances, or mutable evidence are invalid. The authoritative unique measurement count is 93.
- **Acceptance evidence planned:** Full and eleven section renders; overlays, absolute diffs, heatmaps, edge diffs; exact 93-record logs; 17-category coverage; first-render gate; populated delta ledger; fresh regression evidence.
