# Phase 3 — Visual Fidelity & Responsive Behaviour

## Objective

Bring the future Phase 2 desktop reconstruction to near-final 1440-pixel fidelity, then derive and validate deliberate compositions at 1280, 1024, 768, 390, and 320 CSS pixels. Phase 3 follows `Reference → Implement → Render → Compare → Record delta → Correct → Repeat`; it does not redesign the source, infer production facts, or claim Phase 4 sign-off.

## Entry Criteria

- Verify `Webpage.png` is 1440 × 7820 with SHA-256 `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.
- Require a complete Phase 2 application, lockfile, centralized content/configuration, all 56 asset keys, deterministic capture runbook, first 1440 render, overlays/diffs, populated delta ledger, runtime report, and Phase 2 execution handoff.
- Reconcile inventory equality: 93 measurements, 66 content records, 56 assets, 35 pending IDs, 17 delta categories, 11 sections, and 11 products.
- Preserve all user work and record `git status --short` before execution.
- If a required Phase 2 artifact is absent, stale, irreproducible, or count-inconsistent, fail `P3-T01` and return the issue to its Phase 2 owner. Do not fabricate a Phase 3 baseline.

## Phase 2 Evidence Audit

At planning time, Phase 2 execution has not started: `package.json`, `package-lock.json`, `src/`, `public/`, `artifacts/phase-2/`, and `docs/phase-2-execution-ledger.md` are absent. This is not a planning blocker, but it is a hard future execution gate. `docs/phase-2.md` and `docs/phase-2-ledger.md` define expected outputs; they are not proof that those outputs exist.

The future audit records each expected artifact as `present-valid`, `present-invalid`, `missing`, or `not-applicable`, with checksum/path, validation procedure, owner, recovery task, and blocking effect.

## Source Authorities

1. `Webpage.png` governs visible 1440 output.
2. `docs/reference-measurements.md` governs the 93 authoritative placement records.
3. `docs/asset-manifest.md` governs 56 asset identities and source/extraction quality.
4. `docs/content-typography-register.md` governs 66 text records, confidence, and wrapping.
5. `docs/component-architecture.md` governs DOM ownership, semantics, interactions, and `L0`–`L7` layers.
6. `docs/design-tokens.md` governs provisional shared tokens.
7. `docs/responsive-matrix.md` governs reversible responsive intent.
8. `docs/visual-delta-ledger.md` governs comparison categories and closure evidence.
9. `docs/pending.md` governs unresolved decisions.
10. Phase 2 plans and future execution evidence govern implementation state, never reference truth.

Manifest crop rectangles select source pixels; measurement rectangles govern rendered placement. `M-ANNOUNCEMENT-020` remains supplemental evidence and is never promoted into a 94th measurement. Historical “12-tile” prose is superseded by the 11 measured tiles in 4–3–4.

## Hard Constraints

- Preserve 1440 × 7820 and hard transitions at y=60, 1176, 1709, 3650, 3711, 7414, and 7752 until authoritative evidence changes them.
- Preserve 11 sections, canonical DOM order, section-local positioning, `L0`–`L7`, and exactly 11 products in desktop 4–3–4.
- Do not weaken desktop geometry to simplify responsive work.
- Do not invent copy, URLs, assets, mobile behavior, carousel slides, autoplay, looping, cart, checkout, authentication, CMS, analytics, search, filters, product pages, or remote data.
- Keep all three FAQ answers open in the 1440 baseline under `P-014`; keep testimonial arrows visible and disabled with one confirmed slide.
- Keep screenshot assets temporary under `P-008`; never mark layout-only or not-viable assets fidelity-complete.
- Use no aggregate similarity score to close an atomic delta and no implicit tolerance while `P-022` is unresolved.
- Close a delta only from a fresh deterministic render with linked reference, overlay/diff, measurements, and regressions.
- Treat 1280/1024/768/390/320 as derived compositions, not unseen pixel references.

## Fidelity Priorities

Correct in this order: capture alignment; total height; hard boundaries; section containers; major media; CTA geometry; product geometry; font family/loading; type metrics/wrap; crop/scale/focal point; colors/gradients; borders/radii; shadows/opacity; decoration/layering; interaction states; rasterization noise. A lower-priority correction may not conceal a higher-priority defect.

## Desktop Compliance Strategy

- `P3-T04` owns global boundaries; `P3-T05` establishes section-local geometry and layer planes.
- `P3-T11`–`P3-T15` tune opening, story/purpose, ticker/products, testimonial/feature, and FAQ/footer groups.
- All 93 measurements have one primary owner; cross-effects may reference but not duplicate authority.
- Shared peach areas at 5145, 5790, and 6600 remain semantic boundaries without visible separators; measured child rectangles outrank inferred section edges.
- Corrections occur in isolated groups. A change that regresses another authoritative record is reverted or split; compensation in a downstream section is forbidden.

## Typography and Surface Strategy

- Preserve all 66 records and confidence totals: 53 Exact, 11 Probable, 2 Unclear.
- `P3-T06` identifies/loads production fonts or records centralized metric-compatible substitutes under `P-001`–`P-003`.
- `P3-T07` separates font-family, text-container, metric, and content causes before changing size, weight, line height, tracking, or breaks.
- `P3-T08` samples and tunes colors, gradients, borders, radii, shadows, and opacity only after broad text reflow stabilizes.
- Provisional token tolerances support diagnosis, not closure. `P-022` remains the exception/tolerance authority.
- Browser rasterization differences remain environment-qualified under `P-021`; geometry and wrapping still require direct evidence.

## Asset and Decoration Strategy

- Cover 56 keys with source split 38 screenshot-derived/18 CSS-native and quality split 27 clean/23 usable-temporary/3 layout-only/3 not-viable.
- Validate crop identity at 100% source scale and visible placement at intended display scale.
- Correct wrapper geometry, `object-fit`, focal point, subject scale, alpha edges, clipping, and layer order independently.
- Keep duplicate badge/mark keys separate until approved masters prove reuse safe.
- A semantic filename may exist for a not-viable identity, but no misleading runtime crop may be produced.
- Responsive loading/optimization is accepted only when visual crops remain unchanged at every acceptance width.

## Responsive Viewport Strategy

| Width | Contract |
| ---: | --- |
| 1440 | Immutable source-truth desktop comparison |
| 1280 | Compact desktop; preserve full navigation and four products only while measured fit guards pass |
| 1024 | Tablet landscape; switch to compact navigation at the first measured full-nav failure |
| 768 | Tablet portrait; reduced columns and compact navigation |
| 390 | Primary mobile; one-column narrative with two product columns only if each retains at least 160 usable pixels and content fits |
| 320 | Narrow mobile; strict one-column/overflow integrity |

Breakpoints are behavior thresholds, not assumed framework defaults. Responsive section heights are content-driven, never scaled fractions of 7820. Every responsive edit triggers a fresh 1440 regression.

## Responsive Section Matrix

| Section | 1280 | 1024 | 768 | 390 / 320 | Pending authority |
| --- | --- | --- | --- | --- | --- |
| Announcement | Preserve/reflow text | Reflow | Reflow | Grow, never truncate | P-027, P-035 |
| Header | Full nav if guards pass | Conditional compact menu | Compact menu | Compact disclosure | P-010, P-018, P-034 |
| Hero | Preserve | Reflow/local clipping | Reflow/local clipping | Stack, retain hierarchy | P-019, P-020 |
| About | Preserve | Reflow | Stack | Stack; normalize vertical edge control if needed | P-019, P-020, P-032 |
| Purpose | Reflow | Reflow | Stack | Narrative stack; retain/reposition decoration | P-019, P-020 |
| Ticker | Preserve/reflow | Reflow | Reflow | Wrap/grow; no inferred motion | P-020, P-035 |
| Products | Four preferred | Three | Two | Two only with fit guard; otherwise one | P-019, P-020, P-024, P-025 |
| Testimonials | Preserve | Reflow | Reflow | Centered card; safe decoration | P-016, P-017, P-020 |
| Featured product | Preserve | Reflow | Reflow | Stack; retain informative media | P-019, P-020, P-030 |
| FAQ | Preserve | Reflow | Reflow | Stack list then actions | P-014, P-015, P-019, P-020 |
| Footer | Preserve | Reflow | Stack | One column; local pattern clipping | P-013, P-020, P-035 |

All 11 sections must receive an explicit record at all six widths, producing 66 section/viewport checks.

## Interaction and Accessibility Strategy

- Use truthful semantic controls. An unresolved external destination renders as a non-interactive equivalent without a fake `href`; activate it only when configured.
- Smooth scrolling is optional under `P-010`; deterministic and reduced-motion modes use immediate navigation.
- Compact-menu breakpoint is selected from measured fit failure and remains reversible under `P-018`.
- FAQ disclosures use buttons with `aria-expanded` and controlled panels unless native details can reproduce exact geometry. Restore all-three-open state before 1440 capture.
- Focus and contrast remain accessible even if they create a visible pending delta under `P-023`; never hide focus to match a still image.
- Testimonial arrows stay labelled, visible, and disabled with one confirmed item.
- Validate keyboard order, escape/outside dismissal, focus return, 44-pixel targets, reduced motion, no keyboard traps, landmarks, headings, alt policy, and external-link safety.

## Deterministic Multi-Viewport Rendering

- Record exact browser, OS, mode, device scale 1, zoom 100%, locale `en-IN`, timezone `Asia/Kolkata`, light scheme, scrollbar policy, reduced motion, fonts, assets, URL, and worktree state.
- Wait for fonts, image decode, app-ready marker, stable document height, and zero runtime/network errors.
- Capture lossless full-page PNGs at 1440, 1280, 1024, 768, 390, and 320 plus section/state crops without post-resize.
- Two repeated captures at each candidate state must be stable before comparison.
- Store a run manifest and checksums beside every evidence set; artifact root/iteration continues Phase 2 conventions discovered by `P3-T01`.

## Visual-Delta Workflow

Use stable `V-###` IDs and canonical stored statuses `open`, `in-progress`, `blocked`, `verified`, `accepted-exception`, and `regressed`. Human-facing mappings may say Open, In Progress, Blocked, Corrected, Accepted Exception, and Regression without changing stored vocabulary.

Each record includes viewport, section, category, IDs/keys, reference/observed state, signed delta where measurable, severity, evidence class, cause, correction, owner, pending IDs, evidence paths, fresh verification iteration, regressions, and exception authority. All 17 categories remain queryable; responsive findings use the same ledger while clearly separating derived acceptance from 1440 source truth.

## Regression Strategy

- Boundary changes regress all 93 measurements and the full page.
- Font changes regress all 66 content records, wraps, section heights, CTAs, and all six widths.
- Asset changes regress crop/scale/position/layering at all widths where rendered.
- Responsive changes regress the edited width, adjacent widths, 1440 invariants, DOM order, and overflow.
- Interaction changes regress baseline and dedicated state captures, keyboard behavior, focus, reduced motion, and geometry.
- Failed hypotheses are recorded; rollback is path-scoped and never erases evidence or ledger history.

## Ordered Implementation Tasks

### P3-T01 — Audit Phase 2 Entry Evidence and Repository State
- **Task ID:** `P3-T01`
- **Name:** Phase 2 evidence preflight.
- **Purpose:** Prove Phase 3 has a real reproducible implementation baseline.
- **Inputs:** Git state, Phase 1/2 authorities, expected Phase 2 outputs.
- **Preconditions:** Repository accessible; reference checksum available.
- **Exact actions:** Inventory implementation, packages, assets, ledgers, renders, reports, commands, counts, and checksums; classify each artifact.
- **Future files/directories:** Execution ledger and evidence audit only.
- **Outputs:** Pass/fail entry matrix and recovery ownership.
- **Validation:** Git/status, file, checksum, inventory, build/runbook presence checks.
- **Visual evidence:** Existing Phase 2 baseline index or explicit missing result.
- **Dependencies:** None.
- **Measurement IDs:** All 93 inventory joins.
- **Content IDs:** All 66 inventory joins.
- **Asset keys:** All 56 inventory joins.
- **Pending IDs:** `P-001`–`P-035`.
- **Visual deltas/categories:** All 17 schema availability.
- **Viewports:** 1440 required; five responsive widths may be absent.
- **Failure/recovery:** Stop execution and return missing/invalid evidence to Phase 2 owner.
- **Regression requirements:** None before baseline acceptance.
- **Completion criteria:** Every entry artifact is present-valid and reproducible.

### P3-T02 — Reproduce and Verify the Deterministic Baseline
- **Task ID:** `P3-T02`
- **Name:** Baseline reproduction.
- **Purpose:** Confirm Phase 2 evidence can be regenerated unchanged.
- **Inputs:** Passing P3-T01, capture runbook, implementation, reference.
- **Preconditions:** Runtime/build and local assets are available.
- **Exact actions:** Rebuild, run, capture twice at 1440, compare metadata/checksums/dimensions, and verify readiness.
- **Future files/directories:** Phase 3 baseline artifacts and run manifest.
- **Outputs:** Accepted reproducible Phase 3 starting baseline.
- **Validation:** Build, capture readiness, image dimensions, repeatability, console/network checks.
- **Visual evidence:** Full-page render, section contact sheet, overlay, diff.
- **Dependencies:** P3-T01.
- **Measurement IDs:** All 93.
- **Content IDs:** All 66.
- **Asset keys:** All rendered of 56.
- **Pending IDs:** P-021, P-022, P-023, P-029.
- **Visual deltas/categories:** All 17.
- **Viewports:** 1440.
- **Failure/recovery:** Return nondeterminism/runtime/missing assets to owning Phase 2 task.
- **Regression requirements:** Two identical-environment captures.
- **Completion criteria:** Baseline is fresh, deterministic, and source-aligned.

### P3-T03 — Normalize and Prioritize the Visual-Delta Ledger
- **Task ID:** `P3-T03`
- **Name:** Delta normalization.
- **Purpose:** Create an atomic evidence-backed correction queue.
- **Inputs:** P3-T02 evidence and ledger schema.
- **Preconditions:** Valid baseline.
- **Exact actions:** Deduplicate records; repair joins; classify severity/cause; preserve tolerance uncertainty; order by fidelity priority.
- **Future files/directories:** `docs/visual-delta-ledger.md` during future execution.
- **Outputs:** Complete prioritized `V-###` backlog.
- **Validation:** Schema, uniqueness, evidence-path, inventory-join, and category-coverage checks.
- **Visual evidence:** Linked reference/render/overlay/diff for every material row.
- **Dependencies:** P3-T02.
- **Measurement IDs:** All applicable 93.
- **Content IDs:** All applicable 66.
- **Asset keys:** All applicable 56.
- **Pending IDs:** P-001–P-035 per record.
- **Visual deltas/categories:** All current V-IDs; all 17 categories.
- **Viewports:** 1440 initially.
- **Failure/recovery:** Reopen malformed/orphaned records; never merge distinct causes.
- **Regression requirements:** Baseline evidence remains immutable.
- **Completion criteria:** Every material mismatch is atomic, owned, prioritized, and evidenced.

### P3-T04 — Correct Global Desktop Boundaries
- **Task ID:** `P3-T04`
- **Name:** Global boundary correction.
- **Purpose:** Stabilize page height and hard transitions before local tuning.
- **Inputs:** P3-T03, shell measurements, full-page evidence.
- **Preconditions:** Deterministic 1440 baseline.
- **Exact actions:** Correct width, total height, transition coordinates, section flow, and global overflow.
- **Future files/directories:** Shell/layout styles and component wrappers.
- **Outputs:** Passing global desktop geometry.
- **Validation:** Coordinate report at seven transitions and 7820 bottom.
- **Visual evidence:** Full-page edge overlay and boundary crops.
- **Dependencies:** P3-T01–P3-T03.
- **Measurement IDs:** 20 global/shell records.
- **Content IDs:** None directly; all retained.
- **Asset keys:** None directly; all retained.
- **Pending IDs:** P-021–P-023.
- **Visual deltas/categories:** page-height, section-boundary, position, responsive-overflow.
- **Viewports:** 1440.
- **Failure/recovery:** Revert change that moves another hard edge; no downstream compensation.
- **Regression requirements:** Full-page and all hard transitions.
- **Completion criteria:** Global geometry passes or has owner-authorized exception evidence.

### P3-T05 — Correct Section Geometry and Layer Planes
- **Task ID:** `P3-T05`
- **Name:** Section geometry correction.
- **Purpose:** Establish stable local coordinate and overlap ownership.
- **Inputs:** P3-T04, all measurements, architecture layers.
- **Preconditions:** Global boundaries stable.
- **Exact actions:** Correct section containers, local positioning contexts, clipping, z-order, and unique compliance values.
- **Future files/directories:** Section wrappers and section-local styles.
- **Outputs:** Stable geometry platform for visual refinements.
- **Validation:** Rectangles, stacking contexts, overflow and occlusion reports.
- **Visual evidence:** Section overlays and overlap crops.
- **Dependencies:** P3-T04.
- **Measurement IDs:** All 93 as ownership/regression scope.
- **Content IDs:** All section-linked records.
- **Asset keys:** All section-linked keys.
- **Pending IDs:** P-019, P-020, P-023.
- **Visual deltas/categories:** position, size, spacing, decoration, layering.
- **Viewports:** 1440.
- **Failure/recovery:** Return global shifts to P3-T04; isolate local fixes.
- **Regression requirements:** Owning and adjacent sections plus full height.
- **Completion criteria:** Every measured element has stable section-local ownership.

### P3-T06 — Calibrate Font Families and Loading
- **Task ID:** `P3-T06`
- **Name:** Font calibration.
- **Purpose:** Make typography deterministic without scattered compensation.
- **Inputs:** Stable text containers, font candidates/files, 66 records.
- **Preconditions:** P3-T04/P3-T05 sufficiently stable; deterministic capture.
- **Exact actions:** Inventory computed fonts; load production fonts or compare centralized substitutes; record metrics and rights/pending state.
- **Future files/directories:** Font assets, token/font-loading files, evidence reports.
- **Outputs:** Deterministic font manifest and approved temporary mapping.
- **Validation:** `document.fonts.ready`, computed-family and glyph-metric reports.
- **Visual evidence:** Representative paired text crops.
- **Dependencies:** P3-T02, P3-T04, P3-T05.
- **Measurement IDs:** Typography-linked; all 93 regression scope.
- **Content IDs:** All 66.
- **Asset keys:** Font assets only.
- **Pending IDs:** P-001, P-002, P-003, P-008, P-021, P-022.
- **Visual deltas/categories:** typography, wrap, size, spacing.
- **Viewports:** 1440 first; all six later.
- **Failure/recovery:** Retain prior centralized font mapping and document candidate failure.
- **Regression requirements:** Global text/height/wrap baseline.
- **Completion criteria:** Font loading and substitution are reproducible and ledger-visible.

### P3-T07 — Tune Typography Metrics and Exact Wrapping
- **Task ID:** `P3-T07`
- **Name:** Type metric refinement.
- **Purpose:** Match line boxes, baselines, and desktop wrapping.
- **Inputs:** P3-T06, 66 records, text/container measurements.
- **Preconditions:** Fonts deterministically loaded.
- **Exact actions:** Diagnose container versus metric causes; tune weight/size/line-height/tracking; preserve confidence and intentional breaks.
- **Future files/directories:** Typography tokens and section-local type rules.
- **Outputs:** Near-final 1440 text geometry.
- **Validation:** ID count, line-by-line wrap, bounding-box and baseline reports.
- **Visual evidence:** Paired crops and overlays for all text roles.
- **Dependencies:** P3-T06 and stable owner containers.
- **Measurement IDs:** All text-linked records; 93 regression scope.
- **Content IDs:** All 66; 53/11/2 confidence unchanged.
- **Asset keys:** None directly.
- **Pending IDs:** P-003, P-013, P-015, P-024, P-031, P-035.
- **Visual deltas/categories:** typography, wrap, size, spacing, page-height.
- **Viewports:** 1440.
- **Failure/recovery:** Return wrong container width to desktop owner; never alter copy to force fit.
- **Regression requirements:** All text, section heights, CTA bounds.
- **Completion criteria:** Every content record is rendered/deferred truthfully with measured wrap evidence.

### P3-T08 — Tune Colors and Surface Effects
- **Task ID:** `P3-T08`
- **Name:** Surface fidelity refinement.
- **Purpose:** Match non-photographic colors and effects after type stabilizes.
- **Inputs:** P3-T07, token register, sampled reference pixels.
- **Preconditions:** Broad reflow closed; capture color conditions fixed.
- **Exact actions:** Sample/tune colors, gradients, borders, radii, shadows, and opacity by role and unique exceptions.
- **Future files/directories:** Token and section style files.
- **Outputs:** Evidence-backed surface values.
- **Validation:** Coordinate-based sampling and magnified edge/effect inspection.
- **Visual evidence:** Paired samples, corner/shadow crops, overlays.
- **Dependencies:** P3-T06, P3-T07, stable geometry.
- **Measurement IDs:** Surface/boundary/control records; all 93 regression scope.
- **Content IDs:** All visible text color roles.
- **Asset keys:** CSS-native records and photographic boundary exclusions.
- **Pending IDs:** P-021, P-022, P-023.
- **Visual deltas/categories:** color, border, radius, shadow, decoration.
- **Viewports:** 1440; tokens regress all six.
- **Failure/recovery:** Revert token if unrelated roles regress; split only evidence-proven exceptions.
- **Regression requirements:** All shared-token consumers and boundaries.
- **Completion criteria:** Material surface deltas are corrected or explicitly pending.

### P3-T09 — Correct Asset Crop, Scale, and Focal Point
- **Task ID:** `P3-T09`
- **Name:** Asset fidelity correction.
- **Purpose:** Match visible subjects without falsifying source quality.
- **Inputs:** All 56 records, crops, geometry, 1440 evidence.
- **Preconditions:** Registry/assets exist; containers stable.
- **Exact actions:** Validate identity, crop, fit, focal point, scale, alpha, contamination, and sharpness; preserve quality status.
- **Future files/directories:** Asset registry, temporary assets, image wrappers, reports.
- **Outputs:** Corrected display contracts and truthful quality ledger.
- **Validation:** 56-key uniqueness and source/display-scale inspection.
- **Visual evidence:** Contact sheets, paired crops, subject-bound reports.
- **Dependencies:** P3-T05 and deterministic capture.
- **Measurement IDs:** All asset-linked records.
- **Content IDs:** Alt-linked content.
- **Asset keys:** All 56.
- **Pending IDs:** P-004–P-008, P-023, P-026, P-030, P-031, P-033.
- **Visual deltas/categories:** crop, scale, position, size, color.
- **Viewports:** 1440 first.
- **Failure/recovery:** Keep key/frame and explicit placeholder; never distort layout to hide contamination.
- **Regression requirements:** Owning section and subject bounds.
- **Completion criteria:** Every key has evidenced placement and honest readiness status.

### P3-T10 — Correct Decoration, Layering, and Clipping
- **Task ID:** `P3-T10`
- **Name:** Decoration fidelity correction.
- **Purpose:** Match ornaments and overlaps without global brittleness.
- **Inputs:** P3-T09, L0–L7 map, overlap records.
- **Preconditions:** Asset display states and section contexts stable.
- **Exact actions:** Tune CSS-native marks, textures, rotations, edge clipping, z-order, pointer behavior, and cross-boundary continuity.
- **Future files/directories:** Section-local styles/components and asset registry.
- **Outputs:** Correct decorative composition.
- **Validation:** Layer/overflow reports and overlap inspection.
- **Visual evidence:** Magnified overlap/clipping crops and overlays.
- **Dependencies:** P3-T05, P3-T08, P3-T09.
- **Measurement IDs:** Decoration/overlap-linked records.
- **Content IDs:** None except informative marks.
- **Asset keys:** All decorative/CSS-native keys.
- **Pending IDs:** P-007, P-008, P-020, P-023, P-026, P-030, P-034.
- **Visual deltas/categories:** decoration, layering, crop, position, responsive-overflow.
- **Viewports:** 1440 first.
- **Failure/recovery:** Revert section-local change; do not add page-global coordinates.
- **Regression requirements:** Owning/adjacent sections and hit testing.
- **Completion criteria:** Decorative layers match reference and remain section-bound.

### P3-T11 — Refine Announcement, Header, and Hero
- **Task ID:** `P3-T11`
- **Name:** Opening-region fidelity.
- **Purpose:** Close opening geometry/type/asset/control deltas.
- **Inputs:** P3-T04–P3-T10 and opening authorities.
- **Preconditions:** Shared foundations stable.
- **Exact actions:** Tune announcement, header/logo/nav/order link, hero lockup, jar/nuts, mark, support line, CTA, clipping and overlap.
- **Future files/directories:** Opening components/styles/config.
- **Outputs:** Near-final opening region.
- **Validation:** Ten authoritative opening measurements plus supplemental announcement evidence.
- **Visual evidence:** Opening crop, overlay, diff, control/state crops.
- **Dependencies:** P3-T04–P3-T10 as applicable.
- **Measurement IDs:** Header/hero 10; `M-ANNOUNCEMENT-020` supplemental only.
- **Content IDs:** Announcement, nav, hero records.
- **Asset keys:** Header/hero keys.
- **Pending IDs:** P-001–P-010, P-021–P-023, P-026, P-027, P-030, P-034, P-035 as linked.
- **Visual deltas/categories:** All affected categories.
- **Viewports:** 1440.
- **Failure/recovery:** Roll back owning layer; do not alter source text/crop to mask geometry.
- **Regression requirements:** Top boundary through about start.
- **Completion criteria:** No unowned material opening delta remains.

### P3-T12 — Refine Brand Story and Purpose
- **Task ID:** `P3-T12`
- **Name:** Editorial-region fidelity.
- **Purpose:** Close asymmetrical story/purpose composition deltas.
- **Inputs:** P3-T04–P3-T10 and section authorities.
- **Preconditions:** Stable local layer planes.
- **Exact actions:** Tune story split, belief copy, badges, title illustrations, editorial images/captions, rotations, rules, CTAs and clipping.
- **Future files/directories:** Story/purpose components and styles.
- **Outputs:** Near-final story and purpose sections.
- **Validation:** 7 story and 9 purpose records plus overlap contracts.
- **Visual evidence:** Section renders, box overlays, crop/type comparisons.
- **Dependencies:** P3-T04–P3-T10.
- **Measurement IDs:** M-ABOUT-020–026 and M-PURPOSE-020–028 plus boundaries.
- **Content IDs:** Story/purpose records.
- **Asset keys:** Story/purpose keys.
- **Pending IDs:** P-001–P-008, P-019, P-020, P-023, P-026, P-030, P-031, P-032, P-035 as linked.
- **Visual deltas/categories:** All affected categories.
- **Viewports:** 1440.
- **Failure/recovery:** Keep section-local rollback; protect semantic grouping.
- **Regression requirements:** About/purpose boundaries and neighboring sections.
- **Completion criteria:** All section records have pass/open evidence and high deltas close.

### P3-T13 — Refine Ticker and Eleven-Product Composition
- **Task ID:** `P3-T13`
- **Name:** Product-region fidelity.
- **Purpose:** Preserve exact ticker and 11-product 4–3–4 geometry.
- **Inputs:** P3-T04–P3-T10, 11 product records.
- **Preconditions:** Product data/count stable.
- **Exact actions:** Tune ticker, tabs, row wrappers, eleven tile boxes, stagger, labels, edge ingredients, CTA, and whitespace.
- **Future files/directories:** Ticker/product components, data, styles.
- **Outputs:** Exact desktop product composition.
- **Validation:** DOM 11; row counts 4/3/4; 18 ticker/product measurements.
- **Visual evidence:** Full section, row overlays, per-tile montage.
- **Dependencies:** P3-T04–P3-T10.
- **Measurement IDs:** M-TICKER-020 and M-PRODUCTS-020–032, 034–037 plus boundaries.
- **Content IDs:** Ticker and 11 product records.
- **Asset keys:** Product and edge-decoration keys.
- **Pending IDs:** P-005, P-007, P-008, P-009, P-023–P-025, P-030, P-033–P-035.
- **Visual deltas/categories:** All affected categories.
- **Viewports:** 1440.
- **Failure/recovery:** Reject any count/order/auto-fit change; restore explicit rows.
- **Regression requirements:** Ticker/products/testimonial transition.
- **Completion criteria:** Exactly 11 products match measured arrangement and evidence.

### P3-T14 — Refine Testimonials and Featured Product
- **Task ID:** `P3-T14`
- **Name:** Testimonial/feature fidelity.
- **Purpose:** Match the shared peach editorial compositions.
- **Inputs:** P3-T05–P3-T10 and interaction baseline.
- **Preconditions:** Shared background remains separator-free.
- **Exact actions:** Tune card, quote/stars/author/arrows, brownie decoration, feature jars/nuts/badge/claim/bakers and overlaps.
- **Future files/directories:** Testimonial/feature components/styles/data.
- **Outputs:** Near-final testimonial and feature regions.
- **Validation:** 6 testimonial and 8 feature records; disabled-arrow state.
- **Visual evidence:** Section/overlap/state captures and overlays.
- **Dependencies:** P3-T05–P3-T10, P3-T13, P3-T16 semantics.
- **Measurement IDs:** M-TESTIMONIALS-020–025; M-FEATURED-PRODUCT-020–027 plus boundaries.
- **Content IDs:** Testimonial/feature records.
- **Asset keys:** Testimonial/feature keys.
- **Pending IDs:** P-004–P-008, P-009, P-016, P-017, P-021–P-023, P-030, P-033, P-034.
- **Visual deltas/categories:** All affected categories.
- **Viewports:** 1440.
- **Failure/recovery:** Do not invent slides or separators; return asset/type causes to owners.
- **Regression requirements:** Products through FAQ shared field.
- **Completion criteria:** Reference state and geometry are faithfully evidenced.

### P3-T15 — Refine FAQ, Community, and Footer
- **Task ID:** `P3-T15`
- **Name:** Closing-region fidelity.
- **Purpose:** Match FAQ/community and final footer boundaries/content.
- **Inputs:** P3-T04–P3-T10 and interaction/config authorities.
- **Preconditions:** Footer start/end stable.
- **Exact actions:** Tune FAQ envelope/list/separators, all-three-open state, actions, baker/jars, footer columns/logo/pattern, and closing strip.
- **Future files/directories:** FAQ/footer components, styles, data/config.
- **Outputs:** Near-final page ending.
- **Validation:** 8 FAQ and 7 footer records; y=7414/7752/7820.
- **Visual evidence:** FAQ/footer crops, full ending overlay, state capture.
- **Dependencies:** P3-T04–P3-T10, P3-T14, P3-T16.
- **Measurement IDs:** M-FAQ-020–027; M-FOOTER-020–026 plus boundaries.
- **Content IDs:** FAQ/community/footer records.
- **Asset keys:** FAQ/footer keys.
- **Pending IDs:** P-004–P-015, P-019, P-020, P-023, P-027, P-030, P-032–P-035 as linked.
- **Visual deltas/categories:** All affected categories.
- **Viewports:** 1440.
- **Failure/recovery:** Restore baseline state before capture; never guess unreadable copy/URLs.
- **Regression requirements:** FAQ/footer/full-page height and interactions.
- **Completion criteria:** Closing geometry, content, controls, and state are evidenced.

### P3-T16 — Refine Desktop Interaction and Accessibility States
- **Task ID:** `P3-T16`
- **Name:** Desktop state refinement.
- **Purpose:** Make controls truthful, accessible, and visually controlled.
- **Inputs:** Completed desktop sections and interaction authorities.
- **Preconditions:** Controls exist with centralized configuration.
- **Exact actions:** Refine anchors, disabled links/arrows, FAQs, focus/hover/pressed, keyboard, ARIA, reduced motion, alt policy and landmarks.
- **Future files/directories:** Components/config/styles only.
- **Outputs:** Accessible desktop baseline and dedicated state variants.
- **Validation:** Keyboard/ARIA/focus/link/reduced-motion audit.
- **Visual evidence:** Baseline and dedicated focus/hover/open/closed captures.
- **Dependencies:** P3-T11–P3-T15 and relevant type/assets.
- **Measurement IDs:** State/control-linked records; all affected geometry.
- **Content IDs:** All interactive records.
- **Asset keys:** Eight control/logo/icon keys and relevant images.
- **Pending IDs:** P-009–P-012, P-014–P-017, P-027, P-030, P-032, P-034.
- **Visual deltas/categories:** interaction-state, typography, color, border, position, size.
- **Viewports:** 1440.
- **Failure/recovery:** Prefer truthful non-anchor placeholder; never fake disabled href or hide focus.
- **Regression requirements:** Reference baseline restored after state testing.
- **Completion criteria:** Every visible control has truthful semantics and evidence.

### P3-T17 — Run 1440 Desktop Regression and Delta Closure
- **Task ID:** `P3-T17`
- **Name:** Desktop near-final gate.
- **Purpose:** Prove near-final source-truth fidelity before responsive execution.
- **Inputs:** P3-T04–P3-T16 outputs and ledger.
- **Preconditions:** No critical runtime/capture defect.
- **Exact actions:** Capture fresh full page/sections; compare all inventories/categories; close/reopen deltas; produce invariant manifest.
- **Future files/directories:** 1440 artifacts, reports, visual-delta ledger.
- **Outputs:** Accepted responsive input baseline.
- **Validation:** 93/66/56/35/17/11 count and evidence matrix.
- **Visual evidence:** Fresh render, overlays, diffs, measurement reports.
- **Dependencies:** P3-T03–P3-T16.
- **Measurement IDs:** All 93.
- **Content IDs:** All 66.
- **Asset keys:** All 56.
- **Pending IDs:** P-001–P-035.
- **Visual deltas/categories:** All V-IDs and 17 categories.
- **Viewports:** 1440.
- **Failure/recovery:** Invalid capture returns P3-T02; unrecorded issue P3-T03; defect to owner.
- **Regression requirements:** Two stable full captures and all section checks.
- **Completion criteria:** No unowned critical/high structural delta; remaining material items evidenced and disposed.

### P3-T18 — Implement and Validate 1280 Composition
- **Task ID:** `P3-T18`
- **Name:** Compact desktop.
- **Purpose:** Preserve desktop hierarchy under reduced width.
- **Inputs:** P3-T17 invariant manifest and responsive matrix.
- **Preconditions:** Accepted 1440 baseline.
- **Exact actions:** Tune all 11 sections; retain full nav/four products only if fit guards pass.
- **Future files/directories:** Responsive styles/components and evidence.
- **Outputs:** Reviewed 1280 composition.
- **Validation:** 11-section, 11-product, wrap, target, overflow and fit checks.
- **Visual evidence:** Full page plus 11 section crops.
- **Dependencies:** P3-T17.
- **Measurement IDs:** All 93 as 1440 invariants.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys.
- **Pending IDs:** P-018–P-020 and linked.
- **Visual deltas/categories:** responsive-overflow plus affected categories.
- **Viewports:** 1280 and 1440 regression.
- **Failure/recovery:** Three product columns require measured failure evidence and ledger decision.
- **Regression requirements:** 1440 plus 1280.
- **Completion criteria:** No essential loss/collision/overflow and assumptions recorded.

### P3-T19 — Implement and Validate 1024 Composition
- **Task ID:** `P3-T19`
- **Name:** Tablet landscape.
- **Purpose:** Reflow dense layouts and conditionally switch navigation.
- **Inputs:** P3-T18, compact-menu contract.
- **Preconditions:** 1280 passes.
- **Exact actions:** Tune all sections, three-product grid, editorial reflow, navigation based on measured fit.
- **Future files/directories:** Responsive styles/components/evidence.
- **Outputs:** Reviewed 1024 composition.
- **Validation:** 11 sections, content order, 44-pixel targets, overflow, image focus.
- **Visual evidence:** Full page, sections, nav state.
- **Dependencies:** P3-T18, P3-T23 interaction design inputs.
- **Measurement IDs:** All 93 1440 invariants.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys.
- **Pending IDs:** P-018–P-020.
- **Visual deltas/categories:** responsive-overflow and affected categories.
- **Viewports:** 1024, adjacent 1280, 1440.
- **Failure/recovery:** Record first full-nav failure; no progressive label removal.
- **Regression requirements:** 1280/1440 and section neighbors.
- **Completion criteria:** Deliberate tablet-landscape composition passes.

### P3-T20 — Implement and Validate 768 Composition
- **Task ID:** `P3-T20`
- **Name:** Tablet portrait.
- **Purpose:** Establish reduced-column accessible layout.
- **Inputs:** P3-T19 and responsive matrix.
- **Preconditions:** Compact navigation available.
- **Exact actions:** Stack/reflow editorial groups, use two product columns, preserve reading order and local decoration.
- **Future files/directories:** Responsive styles/components/evidence.
- **Outputs:** Reviewed 768 composition.
- **Validation:** DOM/visual order, typography, controls, overflow, clipping.
- **Visual evidence:** Full page and 11 section crops.
- **Dependencies:** P3-T19.
- **Measurement IDs:** All 93 1440 invariants.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys.
- **Pending IDs:** P-018–P-020, P-030.
- **Visual deltas/categories:** responsive-overflow and affected categories.
- **Viewports:** 768, 1024, 1440.
- **Failure/recovery:** Return grouping errors to owning section; never CSS-reorder semantic flow.
- **Regression requirements:** Adjacent widths and 1440.
- **Completion criteria:** Tablet portrait has no essential collision or overflow.

### P3-T21 — Implement and Validate 390 Composition
- **Task ID:** `P3-T21`
- **Name:** Primary mobile.
- **Purpose:** Create deliberate one-column narrative with guarded exceptions.
- **Inputs:** P3-T20 and mobile assumptions.
- **Preconditions:** Mobile navigation and section groupings defined.
- **Exact actions:** Stack all sections, tune 20px gutters, labels/CTAs/media, test two versus one product column, retain/reposition decoration.
- **Future files/directories:** Mobile styles/components/evidence.
- **Outputs:** Reviewed 390 composition.
- **Validation:** 11 sections/products, ≥160px conditional cards, 44px controls, no overflow.
- **Visual evidence:** Full page, sections, menu/FAQ/focus states.
- **Dependencies:** P3-T20 and interaction/assets.
- **Measurement IDs:** All 93 1440 invariants.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys.
- **Pending IDs:** P-018–P-020, P-030.
- **Visual deltas/categories:** responsive-overflow and affected categories.
- **Viewports:** 390, 768, 1440.
- **Failure/recovery:** Default to one product column unless both fit/content guards pass.
- **Regression requirements:** 768/1440 and nearby resize checks.
- **Completion criteria:** Mobile hierarchy, readability, targets and overflow pass.

### P3-T22 — Implement and Validate 320 Composition
- **Task ID:** `P3-T22`
- **Name:** Narrow mobile.
- **Purpose:** Stress-test integrity at minimum width.
- **Inputs:** P3-T21.
- **Preconditions:** 390 passes.
- **Exact actions:** Tune 16px gutters, one product column, long wraps, controls, media, decorations and footer.
- **Future files/directories:** Narrow-mobile styles/evidence.
- **Outputs:** Reviewed 320 composition.
- **Validation:** Scroll-width, clipping, text, targets, asset focus, full content.
- **Visual evidence:** Full page and all section/state crops.
- **Dependencies:** P3-T21.
- **Measurement IDs:** All 93 1440 invariants.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys.
- **Pending IDs:** P-018–P-020, P-030.
- **Visual deltas/categories:** responsive-overflow and affected categories.
- **Viewports:** 320, 390, 1440.
- **Failure/recovery:** Grow height/reflow; never horizontally squeeze or truncate essentials.
- **Regression requirements:** 390/768/1440.
- **Completion criteria:** Narrow mobile is complete, readable, and overflow-free.

### P3-T23 — Reconcile Responsive Navigation and Interaction
- **Task ID:** `P3-T23`
- **Name:** Responsive interaction integration.
- **Purpose:** Make behavior consistent across derived layouts.
- **Inputs:** P3-T16 and P3-T18–P3-T22.
- **Preconditions:** All viewport compositions exist.
- **Exact actions:** Finalize empirical menu threshold, focus management, dismissal, FAQ states, disabled arrows, touch targets and reduced motion.
- **Future files/directories:** Navigation/control components/styles/evidence.
- **Outputs:** Cross-viewport interaction contract.
- **Validation:** Keyboard/touch/state/ARIA checks at six widths.
- **Visual evidence:** Menu, focus, FAQ, testimonial and CTA state captures.
- **Dependencies:** P3-T16, P3-T18–P3-T22.
- **Measurement IDs:** State-linked; all 93 desktop regression.
- **Content IDs:** All interactive records.
- **Asset keys:** Control/icon/logo keys.
- **Pending IDs:** P-009–P-012, P-014, P-016–P-018, P-027, P-032, P-034.
- **Visual deltas/categories:** interaction-state, responsive-overflow and affected categories.
- **Viewports:** All six.
- **Failure/recovery:** Preserve canonical data/DOM and revert breakpoint-specific duplication.
- **Regression requirements:** All six widths and baseline states.
- **Completion criteria:** Truthful accessible interaction passes at every width.

### P3-T24 — Audit Multi-Viewport Assets, Decorations, and Overflow
- **Task ID:** `P3-T24`
- **Name:** Asset/overflow audit.
- **Purpose:** Validate 56 keys across all viewport states.
- **Inputs:** P3-T09/P3-T10 and responsive outputs.
- **Preconditions:** Six compositions capture-ready.
- **Exact actions:** Inspect up to 336 key/viewport states, clipping, focal points, alpha, sharpness, hiding approvals, loading and scroll width.
- **Future files/directories:** Asset/overflow reports and evidence.
- **Outputs:** Complete asset/responsive disposition matrix.
- **Validation:** 56-key and six-width coverage; no missing network assets/overflow.
- **Visual evidence:** Contact sheets, section crops, overflow reports.
- **Dependencies:** P3-T09, P3-T10, P3-T17–P3-T23.
- **Measurement IDs:** Asset-linked plus all desktop regressions.
- **Content IDs:** Alt-linked records.
- **Asset keys:** All 56.
- **Pending IDs:** P-004–P-008, P-019, P-020, P-023, P-026, P-030, P-031, P-033, P-034.
- **Visual deltas/categories:** crop, scale, position, decoration, layering, responsive-overflow.
- **Viewports:** All six.
- **Failure/recovery:** Restore prior crop/asset; never hide without approval or mark poor asset complete.
- **Regression requirements:** All widths where key appears plus 1440.
- **Completion criteria:** Every key/width state is pass, pending, or evidenced blocker.

### P3-T25 — Audit Multi-Viewport Runtime and Accessibility
- **Task ID:** `P3-T25`
- **Name:** Runtime/accessibility audit.
- **Purpose:** Prove structural and behavioral integrity.
- **Inputs:** P3-T16, P3-T23, P3-T24 and production preview.
- **Preconditions:** All compositions integrated.
- **Exact actions:** Run build/preview, console/network/anchor, keyboard, semantics, focus, reduced motion, target, overflow and state checks.
- **Future files/directories:** QA reports and state evidence.
- **Outputs:** Six-width runtime/accessibility matrix.
- **Validation:** Commands and manual/automated audits with exact results.
- **Visual evidence:** Focus/menu/FAQ/control captures and full pages.
- **Dependencies:** P3-T17, P3-T23, P3-T24.
- **Measurement IDs:** All 93 desktop regression.
- **Content IDs:** All 66.
- **Asset keys:** All 56 availability/alt policy.
- **Pending IDs:** P-009–P-022, P-027, P-029, P-030, P-032, P-034.
- **Visual deltas/categories:** interaction-state, responsive-overflow and all regressions.
- **Viewports:** All six.
- **Failure/recovery:** Reopen owning task; do not defer critical runtime/accessibility defects.
- **Regression requirements:** Full matrix rerun after fixes.
- **Completion criteria:** No critical runtime, console, network, keyboard, semantic, or overflow defect.

### P3-T26 — Capture Final Phase 3 Evidence and Audit Completion
- **Task ID:** `P3-T26`
- **Name:** Final evidence audit.
- **Purpose:** Prove every Phase 3 requirement from fresh evidence.
- **Inputs:** Passing P3-T01–P3-T25 evidence.
- **Preconditions:** All tasks complete or explicitly blocked with authority.
- **Exact actions:** Capture final six widths/states; generate overlays/diffs/reports; reconcile inventories/deltas/pending; complete requirement matrix.
- **Future files/directories:** Final Phase 3 artifacts and completion report.
- **Outputs:** Checksummed near-final evidence package.
- **Validation:** Requirement-by-requirement audit; count/set equality and reproducibility.
- **Visual evidence:** Six full pages, 66 section checks, desktop overlays/diffs, state captures.
- **Dependencies:** P3-T17, P3-T24, P3-T25 and all owners.
- **Measurement IDs:** All 93.
- **Content IDs:** All 66.
- **Asset keys:** All 56.
- **Pending IDs:** P-001–P-035.
- **Visual deltas/categories:** All V-IDs and all 17 categories.
- **Viewports:** All six.
- **Failure/recovery:** Reopen any owner with missing/stale/contradictory evidence.
- **Regression requirements:** Final complete matrix.
- **Completion criteria:** Every requirement is proven, explicitly blocked, or authority-approved exception.

### P3-T27 — Package the Phase 4 Handoff
- **Task ID:** `P3-T27`
- **Name:** Phase 4 handoff.
- **Purpose:** Deliver a reproducible near-final baseline and atomic hardening backlog.
- **Inputs:** Passing P3-T26 evidence and current implementation/ledgers.
- **Preconditions:** Completion matrix accepted.
- **Exact actions:** Freeze checksums/runbook; rank remaining issues; map evidence/owners/pending; list production replacements, integrations, exceptions, and exact commands.
- **Future files/directories:** Phase 3 handoff documentation/evidence; do not create `docs/phase-4.md` unless separately requested.
- **Outputs:** Decision-complete Phase 4 package.
- **Validation:** Independent reproduction and no orphan issue/path/count.
- **Visual evidence:** Final six renders, 1440 overlay/diff, contact sheets, reports.
- **Dependencies:** P3-T26.
- **Measurement IDs:** All 93 pass/open disposition.
- **Content IDs:** All 66 disposition.
- **Asset keys:** All 56 readiness/replacement disposition.
- **Pending IDs:** P-001–P-035 authoritative status.
- **Visual deltas/categories:** All V-IDs and 17-category summary.
- **Viewports:** All six.
- **Failure/recovery:** Reopen P3-T26 or owner for irreproducible/orphaned evidence.
- **Regression requirements:** Reproduction spot-check before handoff.
- **Completion criteria:** Phase 4 can execute without undocumented decisions.

## Validation Procedure

1. Pass P3-T01–P3-T03 before changing fidelity.
2. Stabilize boundaries and local geometry before type/assets/surfaces.
3. Close section groups and run the full P3-T17 1440 gate.
4. Implement responsive widths in descending order, regressing 1440 each time.
5. Audit all key/viewport states, interactions, runtime, accessibility and overflow.
6. Capture fresh final evidence and reconcile exact inventory sets, not counts alone.
7. Preserve every unresolved tolerance, source, content, URL, behavior and approval under its pending ID.

## Desktop Acceptance Criteria

- Exact 1440 width; target height 7820; hard transitions at 60, 1176, 1709, 3650, 3711, 7414, and 7752.
- All 11 sections and every visible major element/control remain present in canonical order.
- All 93 measurements, 66 content records, 56 assets, and 17 categories have fresh pass/open evidence.
- Exactly 11 products remain in 4–3–4.
- All three FAQ answers are visible; testimonial arrows are visible and safely disabled.
- Typography/wrap, crop/scale, colors, borders, radii, shadows, decorations and layers are directly compared.
- No runtime/console/network/internal-anchor error or unintended horizontal overflow exists.
- Every high/medium remaining delta is corrected, evidenced blocker, or owner-approved exception.

## Responsive Acceptance Criteria

At 1280, 1024, 768, 390, and 320: all 11 sections and products remain represented; canonical order remains stable; essential content is readable and unclipped; controls are usable; images retain intentional focal points; decorations remain section-bound; no horizontal overflow exists; navigation/FAQ/focus/reduced motion work; full-page and section evidence exists; and every derived assumption cites `P-018`, `P-019`, or `P-020` where applicable.

## Dependencies and Blockers

- Current execution blocker: Phase 2 implementation/evidence is absent. This plan may be completed, but P3-T01 cannot pass until Phase 2 executes.
- `P-001`–`P-003`, `P-008`, `P-021`–`P-023`, and asset/content pending items may block affected fidelity closure while permitting documented placeholders.
- `P-018`–`P-020` permit reversible responsive compositions but block owner-approved responsive sign-off.
- `P-022` blocks universal numerical tolerance and unqualified final exception policy.
- Layout-only/not-viable assets block production asset fidelity, not measured placeholder geometry.
- Final URLs, deployment, rights, and production labels remain Phase 4 inputs unless owner evidence arrives.

## Phase 4 Handoff

Deliver the exact build/capture runbook and pinned environment; checksummed 1440/1280/1024/768/390/320 renders; 1440 overlays/diffs and measurement reports; 66 section/viewport checks; state/accessibility/runtime/overflow reports; complete 93/66/56/35/17 reconciliation; visual-delta and pending ledgers; production-asset replacement matrix; unresolved integration/configuration list; accepted exceptions with authority; and an ordered Phase 4 hardening backlog.

## Referenced Pending Items

| Disposition | IDs | Phase 3 treatment |
| --- | --- | --- |
| Current entry blocker | None of the pending IDs alone; missing Phase 2 execution evidence blocks P3-T01 | Return to Phase 2; do not invent evidence |
| Reversible fidelity placeholder | P-001–P-017, P-021–P-027, P-030–P-035 | Centralize, link to deltas, and keep replaceable |
| Responsive owner approval | P-018, P-019, P-020 | Implement safe provisional behavior; do not claim approved design |
| Deferred to Phase 4 | P-028, P-029 and unresolved production URLs/rights | Preserve compatibility; implement no unsupported integration |

All 35 IDs remain authoritative. No status changes without owner/source evidence; `P-028` remains Deferred and the other 34 remain Open at planning completion.
