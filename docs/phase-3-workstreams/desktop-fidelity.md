# Phase 3 Desktop Fidelity Workstream

## Workstream Authority

This planning-only workstream owns `P3-T04`, `P3-T05`, `P3-T11` through `P3-T15`, and `P3-T17`. It defines how a future implementation agent corrects the 1440-pixel desktop reconstruction against `Webpage.png` without changing canonical DOM ownership, inventing responsive behavior, or disguising missing source material. It does not authorize implementation now.

The reference is verified as a 1440 × 7820 RGBA PNG with SHA-256 `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`. The 93 table rows in `docs/reference-measurements.md` are the complete authoritative measurement set. `M-ANNOUNCEMENT-020` appears only in the supplemental CTA register and is not a 94th authoritative measurement record; its visible content still requires a desktop comparison under `P-027`.

## Current Evidence and Future Entry Gate

### Current evidence

- Phase 1 and Phase 2 planning authorities exist and consistently define 11 canonical sections, 93 authoritative measurements, nine overlap contracts, and exactly 11 product tiles in a staggered 4–3–4 arrangement.
- `Webpage.png` directly proves the canvas, hard color transitions, dominant element rectangles, visual ordering, and desktop hierarchy.
- Phase 2 execution has not started. There is no package manifest, application source, extracted asset set, execution ledger, deterministic render, overlay, image diff, rendered-coordinate report, browser console report, or frontend runtime to inspect.
- Consequently, no Phase 3 delta can currently be classified as corrected, regressed, or accepted. This file defines future entry gates and procedures rather than claiming implementation evidence.

### Future entry gate

Before `P3-T04` begins, the implementation lead must prove that Phase 2 produced:

1. a runnable deterministic desktop build;
2. a lossless 1440-pixel full-page render with device scale factor 1 and stable font/image loading;
3. a rendered-coordinate report for all 93 measurement IDs;
4. reference/render section crops, 50% overlays, and absolute-difference images;
5. a populated visual-delta ledger using stable `V-###` IDs;
6. an 11-item product DOM/data count and a rendered row-coordinate table;
7. a declared 1440 FAQ baseline with all three answers visible;
8. disabled-but-visible testimonial controls while only one testimonial is confirmed; and
9. a clean runtime/build/console report with no horizontal overflow at 1440.

If any item is missing, record the absent evidence as an entry blocker. Do not infer a passing baseline from Phase 2 planning documents.

## Desktop Invariants

| Invariant | Required desktop state | Evidence needed |
| --- | --- | --- |
| Reference viewport | Exactly 1440 CSS pixels wide at device scale factor 1 | Capture metadata and image dimensions |
| Document extent | Half-open canvas interval y `0–7820`; last pixel row y `7819` | DOM height report and 1440 × 7820 PNG |
| Hard transitions | Exact y `60`, `1176`, `1709`, `3650`, `3711`, `7414`, `7752` | One-pixel row probes at left/center/right plus overlay |
| Canonical sections | 11 sections in fixed order | DOM landmark/section report and ownership map |
| Products | Exactly 11 tiles, row starts y `3930`, `4252`, `4577`, arrangement 4–3–4 | DOM/data count, coordinate table, products crop |
| Shared peach region | Products, testimonials, featured product, and FAQ retain semantic ownership at y `5145`, `5790`, `6600` without invented visible dividers | DOM ownership report and child-rectangle comparisons |
| FAQ baseline | Three answers visible; FAQ pill remains FAQ-owned with `-41 px` top overlap | State declaration and FAQ crop |
| Testimonial baseline | One confirmed testimonial; both arrows visible and disabled | State declaration and testimonial crop |
| Layer model | Only section-local `L0-surface` through `L7-emphasis` roles | Computed-style/stacking-context report and overlap crops |
| Overflow | No page-global overflow suppression and no unintended horizontal scroll | `scrollWidth === clientWidth` plus local clipping audit |

The desktop values above are compliance values. They must not be weakened, averaged, fluidized, or changed to simplify later responsive work.

## Canonical Section Geometry

| Order | Section | Canonical desktop band | Height | Boundary evidence | Phase 3 owner task |
| ---: | --- | --- | ---: | --- | --- |
| 1 | `announcement` | y `0–60` | 60 | Exact gold field | `P3-T11` |
| 2 | `site-header` | y `60–176` | 116 | Observed ownership inside continuous white field | `P3-T11` |
| 3 | `hero` | y `176–925` | 749 | Observed ownership | `P3-T11` |
| 4 | `about` | y `925–1709` | 784 | White lead-in plus exact navy end | `P3-T12` |
| 5 | `purpose` | y `1709–3650` | 1941 | Exact outer boundaries | `P3-T12` |
| 6 | `brand-ticker` | y `3650–3711` | 61 | Exact gold separator | `P3-T13` |
| 7 | `products` | y `3711–5145` | 1434 | Exact start, observed end | `P3-T13` |
| 8 | `testimonials` | y `5145–5790` | 645 | Inferred ownership on shared peach field | `P3-T14` |
| 9 | `featured-product` | y `5790–6600` | 810 | Inferred ownership on shared peach field | `P3-T14` |
| 10 | `faq` | y `6600–7414` | 814 | Inferred top, exact footer start | `P3-T15` |
| 11 | `site-footer` | y `7414–7820` | 406 | Exact outer bounds; navy y `7414–7752`, gold y `7752–7820` | `P3-T15` |

The heights reconcile exactly to 7820 pixels. The inferred ownership boundaries at 5145, 5790, and 6600 are semantic boundaries, not visible full-width rules. Correct them using their major child rectangles; never paint separators merely to make the bands observable.

## Measurement Ownership — All 93 Records

| Geometry group | Count | Authoritative measurement IDs | Primary task |
| --- | ---: | --- | --- |
| Global shell and transitions | 20 | `M-ANNOUNCEMENT-001`, `M-ANNOUNCEMENT-002`, `M-ANNOUNCEMENT-010`, `M-SITE-HEADER-010`, `M-HERO-010`, `M-ABOUT-001`, `M-ABOUT-010`, `M-PURPOSE-001`, `M-PURPOSE-010`, `M-TICKER-001`, `M-TICKER-010`, `M-PRODUCTS-001`, `M-PRODUCTS-010`, `M-TESTIMONIALS-010`, `M-FEATURED-PRODUCT-010`, `M-FAQ-010`, `M-FOOTER-001`, `M-FOOTER-002`, `M-FOOTER-003`, `M-FOOTER-010` | `P3-T04` |
| Header and hero | 10 | `M-SITE-HEADER-020`, `M-SITE-HEADER-021`, `M-SITE-HEADER-022`, `M-HERO-020`, `M-HERO-021`, `M-HERO-022`, `M-HERO-023`, `M-HERO-024`, `M-HERO-025`, `M-HERO-026` | `P3-T11` |
| About / brand story | 7 | `M-ABOUT-020`, `M-ABOUT-021`, `M-ABOUT-022`, `M-ABOUT-023`, `M-ABOUT-024`, `M-ABOUT-025`, `M-ABOUT-026` | `P3-T12` |
| Purpose / editorial | 9 | `M-PURPOSE-020`, `M-PURPOSE-021`, `M-PURPOSE-022`, `M-PURPOSE-023`, `M-PURPOSE-024`, `M-PURPOSE-025`, `M-PURPOSE-026`, `M-PURPOSE-027`, `M-PURPOSE-028` | `P3-T12` |
| Ticker and products | 18 | `M-TICKER-020`, `M-PRODUCTS-020`, `M-PRODUCTS-021`, `M-PRODUCTS-022`, `M-PRODUCTS-023`, `M-PRODUCTS-024`, `M-PRODUCTS-025`, `M-PRODUCTS-026`, `M-PRODUCTS-027`, `M-PRODUCTS-028`, `M-PRODUCTS-029`, `M-PRODUCTS-030`, `M-PRODUCTS-031`, `M-PRODUCTS-032`, `M-PRODUCTS-034`, `M-PRODUCTS-035`, `M-PRODUCTS-036`, `M-PRODUCTS-037` | `P3-T13` |
| Testimonials | 6 | `M-TESTIMONIALS-020`, `M-TESTIMONIALS-021`, `M-TESTIMONIALS-022`, `M-TESTIMONIALS-023`, `M-TESTIMONIALS-024`, `M-TESTIMONIALS-025` | `P3-T14` |
| Featured product | 8 | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-021`, `M-FEATURED-PRODUCT-022`, `M-FEATURED-PRODUCT-023`, `M-FEATURED-PRODUCT-024`, `M-FEATURED-PRODUCT-025`, `M-FEATURED-PRODUCT-026`, `M-FEATURED-PRODUCT-027` | `P3-T14` |
| FAQ / community | 8 | `M-FAQ-020`, `M-FAQ-021`, `M-FAQ-022`, `M-FAQ-023`, `M-FAQ-024`, `M-FAQ-025`, `M-FAQ-026`, `M-FAQ-027` | `P3-T15` |
| Footer | 7 | `M-FOOTER-020`, `M-FOOTER-021`, `M-FOOTER-022`, `M-FOOTER-023`, `M-FOOTER-024`, `M-FOOTER-025`, `M-FOOTER-026` | `P3-T15` |
| **Total** | **93** | Every authoritative measurement-table row exactly once | `P3-T04`–`P3-T17` |

`P3-T05` provides section-local correction mechanics for all groups, and `P3-T17` regresses every record after correction. A future machine check must parse the authoritative measurement table and prove set equality with this ownership map; simple count equality is insufficient.

## Layer and Overlap Contracts

Each top-level section may create a local stacking context. The allowed order is:

| Layer | Desktop role | Guardrail |
| --- | --- | --- |
| `L0-surface` | Section fields and hard bands | Never shifted to compensate for child geometry |
| `L1-pattern` | Botanical/low-contrast texture | Pointer-inert, section-local, behind content |
| `L2-edge-decor` | Oats, grains, edge fragments | Local clipping only; cannot change page width |
| `L3-layout` | Primary grid and content geometry | Default structural reference plane |
| `L4-media` | Jars, editorial photos, illustrations | Sized from visible subject/display bounds |
| `L5-overlay` | Foreground nuts, flourishes, crossing media | Must retain declared parent anchor |
| `L6-content` | Readable text and links | Must remain legible above decoration |
| `L7-emphasis` | Badges, CTAs, controls, corner fragments | No arbitrary z-index above this role |

| Contract | Required desktop relationship | Regression evidence |
| --- | --- | --- |
| `O-001` | Hero headline `L3`, jar `L4`, nut bed `L5` | Hero overlap crop and layer report |
| `O-002` | About badge remains about-owned while crossing the hero/about boundary | Boundary crop proving local parent and visible crossing |
| `O-003` | About granola card spans y `950–1586` over hard transition y `1176` | Full story crop and exact boundary probe |
| `O-004` | Purpose bread CTA overlaps bread media at `L5/L7` above `L4` | CTA/media crop with edge coordinates |
| `O-005` | Product oats and grains clip at canvas edges behind the grid | Products crop plus `scrollWidth` audit |
| `O-006` | Testimonial brownie fragments overlap card corners at `L7` | Paired corner crops |
| `O-007` | Featured jars/bakers/nuts preserve section-local `L4 → L5 → L7` order | Composition crop and stacking report |
| `O-008` | FAQ pill remains FAQ-owned and starts at y `6559`, 41 px above y `6600` | FAQ top crop and parent-coordinate report |
| `O-009` | FAQ baker remains FAQ-owned and clips at footer start if required | FAQ/footer boundary crop |

No page-global absolute layer, arbitrary z-index escalation, or global `overflow-x: hidden` may be used to conceal a defect.

## Token Versus Unique Compliance Decision

Promote a value to a reusable token only when at least two concrete owners share the same measured rendering contract and a token change can be regressed across all consumers. Good candidates are the verified 1440 reference width, four recurring surface roles, common pill/circle shape rules, and `L0`–`L7` mappings.

Keep these as unique compliance values unless later evidence proves equivalence:

- all section y positions and heights;
- hard transition coordinates;
- section-local content anchors and composition envelopes;
- CTA rectangles, even when labels/destinations repeat;
- the 11 product tile x/y coordinates and stagger offsets;
- dominant media bounds and object positions;
- inferred semantic boundaries at 5145, 5790, and 6600;
- the FAQ pill's `-41 px` overlap;
- individual display-lockup envelopes and deliberate clipping; and
- every overlap-specific offset in `O-001` through `O-009`.

Do not force measured irregularities onto a spacing scale or generic container. Reuse semantics and primitives; preserve geometry per owner.

## Correction Order and Delta Isolation

Future implementation must correct in this order:

1. Verify capture dimensions, reference alignment, fonts/images settled, and zero browser scaling.
2. Correct total document height and page top/bottom.
3. Correct exact hard transitions at y `60`, `1176`, `1709`, `3650`, `3711`, `7414`, and `7752`.
4. Correct canonical section ownership bands without painting inferred separators.
5. Correct major section containers and dominant composition envelopes.
6. Correct dominant media rectangles and coordinated asset unions.
7. Correct CTA/control rectangles.
8. Correct product envelope, row starts, all 11 tiles, and 4–3–4 offsets.
9. Correct typography and wrapping through the typography workstream; rerun geometry because font metrics can move descendants.
10. Correct crop, scale, and object position through the asset workstream.
11. Correct borders, radii, surfaces, shadows, and opacity.
12. Correct decorative positions and clipping.
13. Correct reference-supported interaction states.
14. Review anti-aliasing differences last without silently creating a tolerance under `P-021`/`P-022`.

Do not close a local `position`, `size`, `decoration`, or `layering` delta while an ancestor `page-height` or `section-boundary` delta remains open. A section can enter local refinement only when its start/end and its preceding boundary have fresh passing evidence.

## Rollback and Recovery Protocol

For every correction batch:

1. Record the target `V-###` delta IDs, current signed edge deltas, affected measurement IDs, intended files, and expected adjacent checks before editing.
2. Capture a named before-state full-page image and affected section crop.
3. Make one causal class of change only: boundary, container, typography, media, CTA, grid, decoration, or state.
4. Produce a fresh full-page render, affected/adjacent section crops, overlays, diffs, and rendered-coordinate report.
5. Compare the target records and all declared regression records.
6. Keep the change only if it improves the target without turning any exact boundary, passed higher-priority record, canonical product count, overlap contract, FAQ baseline, or page extent into a regression.
7. If a regression occurs, restore the known-good file state for that batch; do not counter-offset an unrelated descendant or alter the reference measurement.
8. Record the failed hypothesis, before/after signed deltas, restored evidence, and next proposed cause in the same `V-###` record.
9. If a change improves one measured edge but worsens another edge of the same rectangle, treat it as an unresolved `position`/`size` cause—not a partial pass.
10. If the required correction is impossible because an asset/font/source is missing, mark only the affected delta `Blocked`, cite the existing pending ID, retain the best reversible placeholder, and continue independent work.

Git rollback must be path-scoped and preserve unrelated user work. Destructive repository-wide reset commands are prohibited.

## Ordered Desktop Fidelity Tasks

### P3-T04 — Correct Global Desktop Boundaries

- **Purpose:** Establish an exact 1440 × 7820 reference plane before any local visual refinement.
- **Inputs:** `Webpage.png`; Phase 2 baseline render and coordinate report; global and canonical rows in `docs/reference-measurements.md`; current visual-delta ledger.
- **Preconditions:** All future entry-gate evidence exists; capture metadata proves 1440 CSS pixels and device scale factor 1; fonts and images have settled.
- **Exact actions:** Measure render width/height; align origins without scaling; correct document extent; correct y `60`, `1176`, `1709`, `3650`, `3711`, `7414`, and `7752`; reconcile all 11 ownership bands; preserve continuous peach field and inferred boundaries without visual separators; populate signed boundary deltas.
- **Future files/directories:** Root layout/surface styles and section shell files identified by Phase 2; deterministic evidence directory; execution and visual-delta ledgers. Exact paths must come from the implemented repository, not be invented by this planning file.
- **Outputs:** Exact full-page reference plane, transition report, canonical section-band report, updated `V-###` records.
- **Validation:** Assert screenshot dimensions `1440 × 7820`; probe transition rows at x `0`, `720`, and `1439`; assert section heights sum to 7820; assert document `scrollWidth === clientWidth`.
- **Visual evidence:** Fresh full-page render, 50% overlay, absolute diff, one-pixel transition strips, and top/bottom crops.
- **Dependencies:** Phase 2 execution and deterministic baseline; Phase 3 baseline/ledger normalization tasks `P3-T01–P3-T03`.
- **Measurements:** The 20 global shell and transition IDs in the ownership table.
- **Content IDs:** None control geometry; announcement/header content remains present and is consumed by `P3-T11`.
- **Asset keys:** `brand-ticker.surface`, `footer.closing-strip`; all other assets must remain disabled as causes while global surfaces are isolated.
- **Pending IDs:** `P-010`, `P-021`, `P-022`, `P-023`, `P-024`, `P-025`, `P-027`.
- **Delta categories:** `page-height`, `section-boundary`, `position`, `size`, `color`, `responsive-overflow` at 1440 only.
- **Failure/recovery:** Roll back the boundary batch if any exact transition, document end, section order, or page width regresses; never hide mismatch with global clipping.
- **Regression:** Recheck all seven transitions, y `7819`, section ownership at 5145/5790/6600, and first major child in each section.
- **Completion:** All exact boundaries pass; inferred ownership is documented; no higher-priority global delta remains open before `P3-T05`.

### P3-T05 — Correct Section Geometry and Layer Planes

- **Purpose:** Stabilize each section's local reference plane, major container, overlap ownership, and clipping behavior.
- **Inputs:** Passing `P3-T04` evidence; all 93 measurements; `O-001`–`O-009`; component architecture; rendered stacking-context report.
- **Preconditions:** Global extent and hard transitions pass with fresh evidence.
- **Exact actions:** Create or correct one section-local containing block per overlap owner; map visual layers only to `L0`–`L7`; correct major envelopes before children; correct local clipping; remove global/page-relative compensation; distinguish measured, observed, and inferred bounds; register unique compliance values without forcing token reuse.
- **Future files/directories:** Future section layout/style files and evidence/ledger paths established by Phase 2.
- **Outputs:** Stable local coordinate planes for all 11 sections; overlap ownership report; per-section correction backlog ordered by severity.
- **Validation:** Inspect containing blocks and computed stacking contexts; compare every canonical section and major composition rectangle; prove decoration cannot alter document width.
- **Visual evidence:** One labelled overlay per section, nine overlap crops, and a layer diagram tied to rendered elements.
- **Dependencies:** `P3-T04`; typography/assets may remain placeholders but must have stable dimensions.
- **Measurements:** All 93, with direct correction delegated to `P3-T11`–`P3-T15` and final closure in `P3-T17`.
- **Content IDs:** All section content records are geometry consumers; text correctness remains owned by the content/typography workstream.
- **Asset keys:** All 56 manifest keys are potential layer occupants; crop/source quality remains owned by the asset workstream.
- **Pending IDs:** `P-001`–`P-008`, `P-021`–`P-026`, `P-030`–`P-035`, plus control-specific IDs where controls affect envelopes.
- **Delta categories:** `section-boundary`, `position`, `size`, `spacing`, `crop`, `scale`, `decoration`, `layering`, `responsive-overflow` at 1440.
- **Failure/recovery:** Restore the previous local plane when a change requires unrelated descendant offsets, creates horizontal overflow, or violates another section's ownership.
- **Regression:** Recheck the owning section, both adjacent sections, relevant hard boundary, and every overlap contract sharing its layers.
- **Completion:** Every major element has one local anchor and layer; no page-global absolute decoration or arbitrary z-index remains.

### P3-T11 — Refine Announcement, Header, and Hero

- **Purpose:** Match the complete opening composition while preserving exact global bands and coordinated hero overlap.
- **Inputs:** Passing `P3-T04`/`P3-T05`; opening measurements; content records `C-ANN-001`, `C-NAV-001`–`C-NAV-007`, `C-HERO-001`–`C-HERO-003`; manifest keys listed below.
- **Preconditions:** y `0`, `60`, `176`, and `925` ownership is stable; hero assets have stable placeholder dimensions.
- **Exact actions:** Correct announcement content alignment; compare supplemental `M-ANNOUNCEMENT-020` without adding it to the 93-row count; correct navigation container/logo/order-link bounds; correct hero display envelope, jar, nut bed, union, vegetarian mark, support line, and CTA; preserve `O-001`; keep headline clipping intentional and section-local.
- **Future files/directories:** Future announcement/header/hero component and style files; opening evidence directory; delta ledger.
- **Outputs:** Fidelity-correct opening crop and current measurement table for 10 authoritative opening records plus supplemental announcement CTA evidence.
- **Validation:** Compare every edge and anchor; verify hero union encloses coordinated jar/nuts; verify nav content remains within header; verify no hero media changes y `1176`.
- **Visual evidence:** Announcement, header, hero, and combined opening overlays; hero overlap crop; CTA crops; layer report.
- **Dependencies:** `P3-T04`, `P3-T05`, typography tasks `P3-T06–P3-T08`, asset tasks `P3-T09–P3-T10` when their changes affect visible bounds.
- **Measurements:** The 10 header/hero IDs in the ownership table; supplemental non-table `M-ANNOUNCEMENT-020` tracked separately.
- **Content IDs:** `C-ANN-001`, `C-NAV-001`–`C-NAV-007`, `C-HERO-001`–`C-HERO-003`.
- **Asset keys:** `brand.logo.header`, `hero.jar.nut-seed-choco`, `hero.nuts.foreground`, `hero.mark.vegetarian`, `hero.cta.dot`.
- **Pending IDs:** `P-001`–`P-005`, `P-008`–`P-010`, `P-021`–`P-023`, `P-026`, `P-027`, `P-030`, `P-033`, `P-035`.
- **Delta categories:** All categories except `responsive-overflow` is limited to the 1440 no-overflow invariant.
- **Failure/recovery:** Revert local changes that shift y `60`, y `1176`, or any passed hero union edge; block source-dependent fidelity instead of substituting invented art.
- **Regression:** Full opening region, y `60`, y `1176`, `O-001`, about badge approach to y `925`, and page width.
- **Completion:** All 10 authoritative records have fresh status/evidence, supplemental announcement content is compared, and no high/critical opening delta remains unowned.

### P3-T12 — Refine Brand Story and Purpose

- **Purpose:** Match the story transition and the full editorial composition through y `3650`.
- **Inputs:** About/purpose measurements; `O-002`–`O-004`; story and purpose content; related manifest records.
- **Preconditions:** y `925`, `1176`, `1709`, and `3650` are stable; local planes exist.
- **Exact actions:** Correct story envelope, crossing badge/card, attribute grid, belief block, edge CTA, angled control; preserve card span y `950–1586`; correct purpose title composition, three main media tiles, overlapping CTA, principles block, lower media/copy groups, and lower CTA; keep all crossings local.
- **Future files/directories:** Future about/purpose component and style files; story/purpose evidence; delta ledger.
- **Outputs:** Passing about and purpose geometry with explicit blocked placeholders where source assets/fonts prevent closure.
- **Validation:** Compare 16 authoritative records; probe y `1176`, `1709`, `3650`; inspect `O-002`–`O-004`; assert every CTA remains visible and locally anchored.
- **Visual evidence:** About and purpose full-section overlays; transition/overlap crops; dominant media and CTA rectangle reports.
- **Dependencies:** `P3-T04`, `P3-T05`, and relevant typography/asset corrections.
- **Measurements:** Seven about IDs and nine purpose IDs in the ownership table.
- **Content IDs:** `C-STORY-001`–`C-STORY-003`, `C-PURPOSE-001`–`C-PURPOSE-014`.
- **Asset keys:** All keys prefixed `about.` and `purpose.` from the manifest.
- **Pending IDs:** `P-001`–`P-009`, `P-021`–`P-023`, `P-026`, `P-030`, `P-031`–`P-035`.
- **Delta categories:** `section-boundary`, `position`, `size`, `typography`, `wrap`, `spacing`, `crop`, `scale`, `color`, `border`, `radius`, `shadow`, `decoration`, `layering`, `interaction-state`, and 1440 `responsive-overflow`.
- **Failure/recovery:** Restore the section-local known-good state when a correction shifts an exact outer boundary or moves a crossing asset into a global coordinate system.
- **Regression:** Hero/about ownership, all three exact boundaries, `O-002`–`O-004`, ticker start, and page width.
- **Completion:** Every about/purpose record has fresh evidence and all unresolved high deltas have an explicit cause, owner, and pending disposition.

### P3-T13 — Refine Ticker and Eleven-Product Composition

- **Purpose:** Reproduce the exact separator and irregular 11-tile product field without conventionalizing it.
- **Inputs:** Ticker/product measurements; product records/content; product assets; `R-GEO-001`; `O-005`.
- **Preconditions:** Exact y `3650` and `3711` pass; products local plane is stable; product data contains exactly 11 ordered records.
- **Exact actions:** Correct 61-pixel ticker and intentional text edge clipping; correct title lockup; correct grid envelope; place row 1 at x `216,471,726,980`, row 2 at x `343,598,853`, row 3 at x `216,471,726,980`; preserve row starts y `3930`, `4252`, `4577`; correct all tile widths/heights, edge grains, product statement, and CTA; never synthesize tile 12.
- **Future files/directories:** Future ticker/products component, data, and style files; product evidence; delta ledger.
- **Outputs:** Exact 4–3–4 desktop composition, 11-item count proof, per-tile edge-delta table.
- **Validation:** Assert data and rendered counts both equal 11; classify tiles by y row and prove counts 4/3/4; compare all 18 records; verify edge decoration does not change page width.
- **Visual evidence:** Ticker strip, full products overlay, clean grid-only overlay, per-row crops, edge-decoration crops, statement/CTA crop.
- **Dependencies:** `P3-T04`, `P3-T05`, product content/config, typography and asset refinement.
- **Measurements:** All 18 ticker/products IDs in the ownership table.
- **Content IDs:** `C-TICKER-001`, `C-PRODUCTS-001`–`C-PRODUCTS-005`; unknown tile identities remain nullable under pending authority.
- **Asset keys:** `brand-ticker.surface` and all keys prefixed `products.`.
- **Pending IDs:** `P-004`, `P-005`, `P-007`–`P-009`, `P-021`–`P-025`, `P-030`, `P-033`–`P-035`.
- **Delta categories:** All geometry/surface/asset categories plus 1440 `responsive-overflow`; interaction state only for the visible CTA.
- **Failure/recovery:** Immediately revert any change that produces 12 tiles, a 4×3 grid, wrong row membership, shifted hard boundary, or page-level clipping.
- **Regression:** y `3650`, y `3711`, purpose end, testimonial child anchors, `O-005`, tile count/order, and page width.
- **Completion:** All 18 records have fresh evidence, tile set equality and 4–3–4 geometry pass, and no high product delta is hidden by decoration.

### P3-T14 — Refine Testimonials and Featured Product

- **Purpose:** Match two separate semantic compositions on the shared peach/botanical field while preserving their independent ownership.
- **Inputs:** Testimonial/feature measurements; `O-006`, `O-007`; confirmed testimonial and feature content; related manifest keys.
- **Preconditions:** Product geometry is stable; ownership y `5145`, `5790`, `6600` remains inferred and child-anchored; one testimonial record is confirmed.
- **Exact actions:** Correct testimonial botanical field, card, content envelope, brownie fragments, and visible disabled controls; correct feature union, upper/lower jars, nut bed, badge, bakers, and claim; preserve local `L4 → L5 → L7` order; do not merge sections due to shared surface.
- **Future files/directories:** Future testimonial/feature component and style files; evidence; delta ledger.
- **Outputs:** Passing card and feature composition with explicit source-quality blockers where applicable.
- **Validation:** Compare 14 authoritative records; assert one testimonial and two disabled visible controls; inspect inferred ownership using child rectangles; inspect `O-006`/`O-007`.
- **Visual evidence:** Testimonial and feature overlays, card-corner crops, feature layer crop/report, baseline control-state capture.
- **Dependencies:** `P3-T05`, `P3-T13`, typography/assets, and interaction-state plan for disabled controls.
- **Measurements:** Six testimonial IDs and eight featured-product IDs in the ownership table.
- **Content IDs:** `C-TESTIMONIAL-001`–`C-TESTIMONIAL-003`, `C-FEATURE-001`–`C-FEATURE-002`.
- **Asset keys:** All keys prefixed `testimonials.` and `featured-product.`.
- **Pending IDs:** `P-001`–`P-008`, `P-016`, `P-017`, `P-021`–`P-023`, `P-026`, `P-030`, `P-033`–`P-035`.
- **Delta categories:** All 17 categories as applicable at the 1440 baseline, with no responsive layout design.
- **Failure/recovery:** Restore the previous composition if a change reassigns ownership, obscures content, enables unsupported carousel behavior, or regresses adjacent product/FAQ anchors.
- **Regression:** Product CTA region, testimonial/feature child rectangles, `O-006`, `O-007`, FAQ pill approach, and page width.
- **Completion:** All 14 records have current evidence; one-slide safety and section separation are proven; blockers cite existing pending IDs.

### P3-T15 — Refine FAQ, Community, and Footer

- **Purpose:** Match the final content region, deliberate FAQ overlaps, exact footer transitions, and document close.
- **Inputs:** FAQ/footer measurements; `O-008`, `O-009`; FAQ/footer content; related manifest keys.
- **Preconditions:** y `6600`, `7414`, `7752`, and `7820` are stable; baseline renders all three FAQ answers open.
- **Exact actions:** Correct FAQ envelope, list, top pill at y `6559`, CTA row, follow control, and baker; preserve three-open baseline; correct navy footer field, content envelope, three columns, botanical pattern, exact gold strip, and bottom edge; keep FAQ baker FAQ-owned at footer transition.
- **Future files/directories:** Future FAQ/footer component and style files; evidence; state declaration; delta ledger.
- **Outputs:** Passing lower-page geometry and exact document close.
- **Validation:** Compare 15 authoritative records; assert three expanded disclosures; probe y `7414`, `7752`, and last row `7819`; verify footer columns and no content/decoration overflow.
- **Visual evidence:** FAQ and footer overlays; disclosure baseline capture; CTA crops; FAQ/footer boundary crop; footer column and bottom-strip reports.
- **Dependencies:** `P3-T04`, `P3-T05`, `P3-T14`, typography/assets, and interaction semantics.
- **Measurements:** Eight FAQ IDs and seven footer IDs in the ownership table.
- **Content IDs:** `C-FAQ-001`–`C-FAQ-014`, `C-FOOTER-001`–`C-FOOTER-013`.
- **Asset keys:** All keys prefixed `faq.` and `footer.`.
- **Pending IDs:** `P-001`–`P-009`, `P-011`–`P-015`, `P-019`–`P-023`, `P-026`, `P-030`, `P-032`–`P-035`.
- **Delta categories:** All 17 categories as applicable at the 1440 baseline.
- **Failure/recovery:** Revert any change that closes an FAQ answer in the baseline, moves the FAQ pill into the previous owner, lets the baker alter footer geometry, shifts an exact footer boundary, or changes total height.
- **Regression:** Feature composition, `O-008`, `O-009`, all footer boundaries, full-page height, control visibility, and page width.
- **Completion:** All 15 records have fresh evidence; FAQ and footer invariants pass; bottom edge closes at exactly 7820.

### P3-T17 — Run 1440 Desktop Regression and Delta Closure

- **Purpose:** Prove the complete desktop composition after all fidelity corrections and prepare the responsive workstreams with immutable desktop invariants.
- **Inputs:** Outputs of `P3-T04`–`P3-T16`; all 93 reference rows; all current `V-###` records; deterministic capture contract.
- **Preconditions:** Every section task has produced fresh evidence; typography, asset, and interaction workstreams have completed their desktop passes.
- **Exact actions:** Capture a new full page and all 11 sections; regenerate overlays/diffs; remeasure all 93 records; rerun content/control/count/layer/overflow checks; classify each delta as corrected, regression, blocked, awaiting approval, or owner-authorized accepted exception; freeze desktop invariants for responsive execution.
- **Future files/directories:** Future Phase 3 evidence tree, measurement report, runtime report, visual-delta ledger, and Phase 4 handoff report.
- **Outputs:** Complete 1440 evidence bundle, 93-row comparison matrix, section regression matrix, unresolved-delta disposition, desktop-invariant handoff.
- **Validation:** Prove exact image dimensions; set equality of 93 reference/render IDs; 11 sections; 11 products in 4–3–4; three open FAQs; visible disabled testimonial arrows; no horizontal overflow; clean runtime/console.
- **Visual evidence:** Fresh full-page render/overlay/diff; 11 paired section crops; all boundary strips; all overlap crops; per-delta before/after artifacts.
- **Dependencies:** `P3-T04`–`P3-T16`.
- **Measurements:** All 93 authoritative IDs exactly once.
- **Content IDs:** All 66 content records through their owning workstreams.
- **Asset keys:** All 56 manifest keys through their owning workstreams.
- **Pending IDs:** `P-001`–`P-035`; unresolved items remain open unless authoritative owner evidence exists.
- **Delta categories:** All 17 canonical categories; `responsive-overflow` here means the 1440 width-integrity check only.
- **Failure/recovery:** Reopen the responsible `V-###`, restore the last known-good causal batch when possible, and rerun the affected section plus adjacent/global gates. Never close by aggregate similarity.
- **Regression:** Full requirement matrix, every exact boundary, all 93 records, all nine overlaps, all controls, all sections, and all source-quality blockers.
- **Completion:** Fresh evidence proves every desktop invariant; no critical delta remains; every high/medium delta is corrected, evidence-blocked, or explicitly owner-accepted; Phase 3 desktop readiness is distinct from Phase 4 production sign-off.

## Desktop Validation Matrix

| Gate | Pass evidence | Failure handling |
| --- | --- | --- |
| Canvas | 1440 × 7820 PNG and matching DOM extent | Reopen `page-height`; stop local closure |
| Boundaries | Exact probes at all seven hard transitions | Revert responsible global/section batch |
| Measurements | 93-row set-equal report with signed edge deltas | Missing/duplicate ID blocks acceptance |
| Sections | 11 canonical owners in fixed order | Structural regression; return to `P3-T04/T05` |
| Products | 11 records and rendered nodes; 4–3–4 row proof | Immediate regression; no exception by convention |
| Layers | `O-001`–`O-009` paired crops and local parent report | Remove global workaround and reopen owner delta |
| FAQ | Three answers visibly open in baseline | Interaction/geometry regression |
| Testimonial | One confirmed record; controls visible and disabled | Unsupported behavior regression |
| Overflow | `scrollWidth === clientWidth`; no global suppression | Identify local offender; do not mask page-wide |
| Runtime | Build/runtime/console clean after final render | Reopen responsible task before handoff |

## Desktop Invariants Handed to Responsive Planning

This workstream does not design responsive layouts. It exports only these invariants for other owners:

- canonical DOM order and section ownership remain unchanged;
- all 11 products and their source order remain unchanged;
- 1440 geometry remains immutable and breakpoint rules must not leak into it;
- essential text, controls, and informative media remain present;
- every decorative absolute element remains section-local;
- overlap ownership remains with `O-001`–`O-009` even if responsive placement changes;
- asset manifest keys, content IDs, and measurement references remain stable; and
- responsive adaptations must not introduce styles that alter the deterministic 1440 render.

No tablet/mobile stacking, breakpoint, hiding, scaling, or navigation decision is made here.

## Assumptions

- Phase 2 will eventually provide a deterministic implementation and evidence bundle matching the entry gate; currently it has not.
- The canonical semantic boundaries at 5145, 5790, and 6600 remain useful ownership anchors even though no visible full-width transition proves them.
- Existing record tolerances describe measurement uncertainty, not a universal acceptance threshold. Final numerical acceptance remains unresolved under `P-022`.
- Temporary fonts and screenshot-derived assets may support geometry iteration, but their dependent deltas cannot be declared production-fidelity complete while source blockers remain.
- The 1440 FAQ comparison state has all three answers open, and testimonial controls remain visible/disabled with one confirmed item.

## Dependencies

- Phase 2 implementation, deterministic capture, measurement report, and populated delta ledger are mandatory future entry dependencies.
- `P3-T04` blocks all section-local desktop refinement.
- `P3-T05` blocks `P3-T11`–`P3-T15` where local coordinate ownership is not stable.
- Typography tasks `P3-T06`–`P3-T08`, asset tasks `P3-T09`–`P3-T10`, and interaction task `P3-T16` may run in coordinated section batches, but `P3-T17` waits for all of them.
- Responsive tasks consume `P3-T17` invariants; they do not authorize changing the 1440 reference state.

## Conflicts for Lead Reconciliation

| Conflict ID | Conflict | Evidence-based recommendation |
| --- | --- | --- |
| `DF-R01` | `docs/component-architecture.md` contains one stale “12-tile grid” phrase. | Treat it as superseded by `R-GEO-001`, the 11 `M-PRODUCTS-022`–`M-PRODUCTS-032` rows, Phase 2 reconciliation, and direct source inspection. Preserve exactly 11 in 4–3–4. |
| `DF-R02` | `M-ANNOUNCEMENT-020` is referenced in a supplemental CTA register but absent from the 93-row authoritative measurement table. | Compare it as supplemental content/control evidence under `P-027`; do not count or map it as a 94th authoritative measurement. |
| `DF-R03` | Source measurement tolerances exist while final compliance tolerance remains unresolved under `P-022`. | Preserve per-record uncertainty metadata, record exact signed deltas, and require owner authority for exceptions; do not invent one global threshold. |
| `DF-R04` | Shared peach background provides no visible boundaries at 5145, 5790, and 6600. | Preserve semantic ownership and prioritize measured child rectangles over inferred boundary tuning; never add visible separators. |

## Blockers

- **Current global blocker:** Phase 2 execution artifacts are absent, so none of the eight tasks can execute or produce pass/fail delta evidence today.
- Missing approved fonts (`P-001`–`P-003`) block final closure of font-dependent geometry, not global shell correction.
- Missing/temporary source assets (`P-004`–`P-008`, `P-033`, `P-034`) block final source-quality closure for affected elements, not independent section geometry.
- Unresolved tolerance/environment policy (`P-021`, `P-022`) blocks declaring marginal or rasterization-sensitive differences accepted.
- Unresolved content/control intent can block interaction fidelity but must not be used to alter measured visible geometry.

## Acceptance Evidence

The lead may validate this workstream when it proves that the plan:

1. assigns exactly eight proposed tasks: `P3-T04`, `P3-T05`, `P3-T11`–`P3-T15`, and `P3-T17`;
2. maps all 93 authoritative measurement records exactly once by section;
3. preserves the verified 1440 × 7820 source and all seven hard transitions;
4. preserves all 11 canonical sections and exact 11-product 4–3–4 composition;
5. preserves `L0`–`L7` and `O-001`–`O-009` through section-local ownership;
6. orders global boundaries before local geometry, typography, assets, and decoration;
7. defines evidence-based rollback when one correction regresses another record;
8. requires fresh full-page, section, overlay, diff, coordinate, state, and regression evidence;
9. distinguishes current planning evidence from absent Phase 2 execution evidence;
10. does not design responsive layouts beyond immutable desktop invariants; and
11. does not claim that any implementation delta is currently closed.

## Subagent Return Summary

- **Files changed:** `docs/phase-3-workstreams/desktop-fidelity.md` only.
- **Proposed task count:** 8.
- **Inputs inspected:** `Webpage.png`; Phase 1 master, validation, measurements, content, asset, architecture, token, responsive, pending, and delta authorities; Phase 2 master, ledger, and all workstreams; Phase 3 ledger; current Git status.
- **Measurement coverage:** All 93 authoritative IDs, section-mapped; supplemental `M-ANNOUNCEMENT-020` explicitly excluded from the count.
- **Content coverage:** Section-linked IDs for all desktop tasks; complete content ownership is consumed at `P3-T17`.
- **Asset coverage:** Section-prefixed manifest keys for each task; all 56 are regression inputs to `P3-T17`.
- **Pending coverage:** `P-001`–`P-035` at final regression, with task-local subsets stated above.
- **Delta coverage:** All 17 categories; `responsive-overflow` is limited here to 1440 width integrity.
- **Assumptions:** Listed above and kept reversible.
- **Dependencies:** Phase 2 execution evidence, other Phase 3 desktop workstreams, then final regression.
- **Conflicts:** `DF-R01`–`DF-R04` require lead acknowledgement/reconciliation.
- **Blockers:** Phase 2 execution evidence is currently absent; source/font/tolerance blockers are scoped rather than treated as universal blockers.
- **Acceptance evidence:** Defined in the preceding section; no present implementation evidence is claimed.
