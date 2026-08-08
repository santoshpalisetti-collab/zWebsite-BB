# Phase 3 Workstream — Responsive Layouts

## Workstream Mandate

This document is the planning-only output for Phase 3 workstream `P3-W03` and future tasks `P3-T18`–`P3-T23`. It defines reversible responsive derivations for the canonical page at `1440`, `1280`, `1024`, `768`, `390`, and `320` CSS pixels. It does not authorize implementation, package changes, asset extraction, screenshots, or edits to any authority ledger.

`Webpage.png` at 1440 × 7820 is the sole visual source of truth. The five smaller compositions are inferred adaptations governed by `P-018`, `P-019`, and `P-020`; none may feed values back into, simplify, or weaken the 1440 composition.

## Current Evidence and Future Entry Gates

### Current evidence

- The reference exists, visually contains all 11 canonical sections, and is registered as 1440 × 7820 with SHA-256 `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.
- Phase 1 authorities define 93 measurements, 66 content records, 56 assets, the canonical DOM, the L0–L7 layer model, and 66 section/viewport classification cells.
- Phase 2 planning defines 21 future structural tasks and a Phase 3 handoff contract.
- Phase 2 execution has not started: there is no package manifest, lockfile, application source, extracted asset set, execution ledger, deterministic render, overlay, diff, or runtime report.
- Consequently, this workstream supplies future implementation and validation gates; it does not claim any responsive viewport currently passes.

### Entry gates before `P3-T18`

1. Phase 2 must provide a buildable implementation containing all 11 sections in canonical DOM order.
2. Exactly 11 product records must render in source order, with the 1440 layout validated as the measured 4–3–4 composition.
3. A deterministic 1440 baseline must exist with all 93 measurements classified as passing or open.
4. Fonts and images must reach capture readiness; unresolved substitutions remain linked to their pending IDs.
5. The current visual-delta ledger must identify desktop defects that could invalidate responsive derivation.
6. Global desktop geometry and canonical component ownership must be stable enough that responsive CSS does not compensate for a desktop defect.
7. The implementation must expose centralized navigation, content, product, asset, breakpoint, and responsive-policy data rather than duplicate viewport-specific DOM.

Failure of an entry gate returns work to its Phase 2 or desktop-fidelity owner. Responsive tasks must not conceal the failure with smaller-width overrides.

## Source Authorities

Authority order is: `Webpage.png`; `docs/reference-measurements.md`; `docs/component-architecture.md`; `docs/content-typography-register.md`; `docs/asset-manifest.md`; `docs/design-tokens.md`; `docs/responsive-matrix.md`; `docs/pending.md`; `docs/visual-delta-ledger.md`; `docs/phase-2.md` and its ledger/workstreams. A measured fact overrides an inferred convention. The responsive matrix governs unseen behavior unless implementation evidence exposes a conflict, which must be ledgered rather than silently resolved.

## Non-Negotiable Invariants

1. Canonical order remains `announcement`, `site-header`, `hero`, `about`, `purpose`, `brand-ticker`, `products`, `testimonials`, `featured-product`, `faq`, `site-footer`.
2. One canonical DOM serves all widths. CSS visual ordering may not diverge from reading, focus, or screen-reader order.
3. The 1440 state retains the measured 7820-pixel target, hard transitions, 93-record geometry, 11 products, 4–3–4 arrangement, three open FAQ answers, and visible safe testimonial arrows.
4. Responsive section heights below 1440 are content-driven; the 7820 target does not apply to derived widths.
5. All essential copy, informative imagery, products, and controls remain present at every width.
6. Absolute decoration stays within its owning positioned section. Global `overflow-x: hidden` is forbidden as a repair.
7. Reposition first, scale second, locally clip third. Hiding is permitted only for confirmed decoration with owner approval under `P-020` and classification under `P-030`.
8. Breakpoints are behavior thresholds, not assumed Tailwind defaults or acceptance-width aliases.
9. Every responsive decision is reversible and remains an assumption until owner-approved because no smaller-width reference exists.

## Global Width Contracts

| Width | Layout contract | Gutter floor | Navigation | Type/control floor | Primary evidence |
| ---: | --- | ---: | --- | --- | --- |
| 1440 | Immutable source-truth composition | Exact measured geometry | Full split navigation | Exact reference metrics/states | Full-page reference overlay, all 93 measurements |
| 1280 | Compact desktop preserving desktop hierarchy | 32 px candidate | Full navigation while all targets fit | No compressed labels; clamp only outside 1440 | Full page plus section captures and overflow report |
| 1024 | Tablet landscape/compact desktop with selective reflow | 32 px | Full navigation only if every target remains ≥44 px and uncrowded; otherwise compact menu | Body 16 px preferred; controls ≥44 px | Full page, open/closed nav variants if compact, section matrix |
| 768 | Tablet portrait with reduced columns | 32 px | Compact menu | Body 16 px preferred; controls ≥44 px | Full page, all sections, menu and collage evidence |
| 390 | Primary mobile one-column narrative with justified local exceptions | 20 px | Compact menu | Body 16 px preferred; labels ≥12 px; controls ≥44 px | Full page, section captures, scroll-width assertion |
| 320 | Narrow-mobile integrity stress | 16 px | Compact menu | Same floors; wrap rather than squeeze | Full page, long-copy/control states, scroll-width assertion |

The implementation must resize continuously between acceptance widths to discover the first actual behavior failure. The switch point is then recorded as a centralized breakpoint decision linked to `P-018` or `P-019`; it is not inferred from a framework name.

## Canonical Responsive DOM Contract

- Keep one `AnnouncementBar`, `SiteHeader`, `MainContent`, and `SiteFooter` tree.
- Keep each of the nine main sections a direct child of `MainContent`.
- Keep one navigation data source and one link list. A compact disclosure changes presentation and visibility, not link identity or order.
- Keep image-caption-control groups contiguous in `about`, `purpose`, and `featured-product` before applying visual grids.
- Keep one ordered `ProductGrid` containing `ProductTile × 11`; never create viewport-specific products or blank responsive slots.
- Keep `FaqList` before `CommunityActions`; answers grow naturally and are not clipped by fixed responsive heights.
- Keep footer groups in brand/contact, navigation, legal/contact/social, closing-strip order.

## Six-Width Section Matrix

Every cell below defines content flow, geometry intent, imagery/decoration treatment, interaction implications, overflow risk, and evidence. All smaller-width cells are `Assumed` unless explicitly measured at 1440.

| Section | 1440 | 1280 | 1024 | 768 | 390 | 320 | Acceptance evidence / pending |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `announcement` | Preserve measured 60 px gold band and one-line centered message. | Preserve one line if it fits naturally; otherwise content-driven reflow without truncation. | Center and allow height growth; keep authored separator/action boundary. | Same; no fixed-height clipping. | Wrap to balanced lines inside 20 px gutters; retain complete message. | Wrap inside 16 px gutters; no font squeeze or horizontal marquee. | Screenshot, text completeness, computed height, `scrollWidth`; `P-027`, `P-035`. |
| `site-header` | Preserve 116 px band, centered logo, split links, underlined Order Now. | Preserve full navigation only if spacing and readable targets survive. | Test full navigation first; atomically switch to compact disclosure at the first fit/target failure. | Compact menu, logo first, trigger reachable; no partial desktop links. | Compact menu with closed baseline and separate open evidence; panel remains in viewport. | Same with wrapped/stacked menu links; no off-canvas panel. | Closed/open captures, focus order, target rectangles, no clipping; `P-018`, `P-034`. |
| `hero` | Preserve measured headline, jar/nut overlap, vegetarian mark, support line, CTA, and section ownership. | Preserve desktop hierarchy; proportionally reduce bounded composition only after wrap/crop comparison. | Reflow support/CTA while headline remains behind coordinated product media; reposition local edges. | Scale/reposition composition; allow support/CTA to stack without obscuring mark. | Stack semantic flow: headline, coordinated product media, mark, support, CTA; retain brand overlap character without collision. | Same with tighter bounded type and media; no essential crop. | Section image, focal-point boxes, CTA/mark visibility, local overflow; `P-019`, `P-020`. |
| `about` | Preserve white/navy overlap, granola card, badge grid, belief copy, edge CTA, angled About Us control. | Preserve two-part overlap while containers fit. | Use bounded two-column media/copy composition; wrap badges; normalize edge CTA only if readability fails. | Stack contiguous media group before belief group; edge label becomes normal-flow CTA; preserve navy hierarchy. | One column; media, badges, belief, CTAs; no sideways reading. | Same with full-width controls and natural copy height. | DOM/visual-order record, group bounding boxes, badge readability, no collision; `P-019`, `P-020`, `P-032`. |
| `purpose` | Preserve measured editorial asymmetry, vertical annotations, media-caption associations, and CTAs. | Reflow bounded columns while retaining associations and asymmetric rhythm. | Two-column editorial groups where ownership remains explicit; rotate annotations only if collision begins. | Stack/reduced columns in semantic group order; convert vertical annotations to horizontal labels as needed. | One-column narrative; title lockup, bread group, granola/brownie groups, principles, lower groups; owner-review decoration variants. | Same with strict width bounds and complete captions. | Group-order map, image/caption adjacency, variant contact sheet, no overflow; `P-019`, `P-020`, `P-031`. |
| `brand-ticker` | Preserve 61 px measured gold separator and source clipping behavior. | Preserve single line if natural. | Reflow/grow if one line cannot fit; do not infer motion. | Same; complete semantic statement. | Wrap or use explicitly approved intentional clipping; no marquee animation. | Wrap naturally; no text squeeze. | Text completeness, height, motion-disabled capture; `P-020`, `P-035`. |
| `products` | Preserve exact 11-tile measured staggered 4–3–4 grid and edge ingredients. | Prefer four columns and source rhythm; allow three only if validated card ratio/labels fail. | Three columns, all 11 in source order; row completion may vary naturally. | Two columns, all 11; preserve tile aspect/rhythm. | Two columns only if each card has ≥160 px usable width after 20 px gutters and gap; otherwise one column. | One column preferred; no compressed label or horizontal scroll. | Count/order assertion, card rectangles, source-order screenshot, edge-decor bounds; `P-019`, `P-020`, `P-024`, `P-025`. |
| `testimonials` | Preserve centered card, brownie fragments, stars, author, and visible disabled arrows. | Preserve composition if readable. | Bound card width; move/clip fragments toward local corners; keep controls adjacent. | Same with reduced decorative offsets. | Card uses available reading width; fragments cannot cover quote/author/arrows; controls ≥44 px. | Same; natural quote height and full author line. | Card/text/control boxes, disabled-state evidence, local overflow; `P-016`, `P-017`, `P-020`, `P-030`. |
| `featured-product` | Preserve badge, stacked jars/nut bed, claim, and two baker figures. | Preserve central composition with bounded offsets. | Reduce figure offsets and reflow claim only if collision occurs. | Keep central informative imagery; figures remain local and may reposition. | Stack product composition and claim in semantic flow; compare retained/repositioned decorative-figure variants. | Same; figures may be omitted only after `P-020`/`P-030` approval, never product imagery. | Variant captures, informative-image presence, focal points, overlap boxes; `P-019`, `P-020`, `P-030`. |
| `faq` | Preserve list, all three visible answers, actions, FAQ label overlap, and baker composition. | Preserve composition while reading width remains sound. | Reflow list/actions; rows grow naturally; keep FAQ state independent. | Stack FAQ then actions; reposition baker locally. | One column; questions/answers full width; actions full width or justified two-column; baker below or locally clipped if decorative. | Full-width controls and natural row heights; no answer truncation. | Three-open baseline plus closed-state samples, target boxes, list/action order, no overlap; `P-014`, `P-019`, `P-020`, `P-030`, `P-032`. |
| `site-footer` | Preserve measured navy field and gold closing strip with desktop groups. | Preserve groups if readable. | Reflow to two columns while retaining source group order. | Two columns or stack where legal copy requires width. | One column: brand/contact, navigation, legal/contact/social, closing strip. | Same with safe word wrapping and unclipped focus. | Link/content inventory, group order, text wrapping, pattern bounds, strip presence; `P-013`, `P-020`, `P-030`, `P-035`. |

## Product Reflow Contract

| Width | Planned columns | Order and count | Guard |
| ---: | ---: | --- | --- |
| 1440 | Measured staggered 4–3–4 | Exactly 11, source order | Exact `M-PRODUCTS-021`–`M-PRODUCTS-032`; responsive rules inactive |
| 1280 | Four preferred; three only after evidence | Exactly 11, source order | Maintain card aspect, legible labels, and intentional rhythm |
| 1024 | Three | Exactly 11, source order | No label/image collision or artificial blank tile |
| 768 | Two | Exactly 11, source order | Stable rounded aspect and gaps |
| 390 | Two conditional, otherwise one | Exactly 11, source order | Each two-column card retains ≥160 px usable width after gutters/gap |
| 320 | One | Exactly 11, source order | No squeeze or document overflow |

The 390 threshold is provisional under `P-019`, `P-024`, and `P-025`. The implementation must test both candidates with real content, record measurements, and choose the first layout satisfying all guards. Apparent desktop blank tiles remain actual product records until canonical catalog data resolves `P-025`; no responsive placeholder may be added.

## Navigation Transformation Contract

1. At 1440, desktop navigation is immutable.
2. At 1280, retain the desktop arrangement only if all links, logo, and Order Now fit without overlap, wrapping, compressed spacing, or sub-44-pixel interactive targets.
3. Starting at 1024, measure rather than assume. The first width where any guard fails becomes the compact-menu switch point, rounded to a centralized behavior breakpoint.
4. Switch atomically: do not progressively hide individual links or duplicate desktop and mobile link lists in accessible DOM.
5. Closed compact navigation is the normal full-page capture state. Separate evidence must show trigger focus, open panel, focus containment/dismissal, every link, and 320-pixel fit.
6. Exact trigger icon, placement, panel style, and breakpoint remain unapproved under `P-018` and icon availability under `P-034`.
7. A derived navy/gold/cream treatment is a reversible placeholder, not source-confirmed design.

## Collage and Decoration Policy

- `about`, `purpose`, `featured-product`, and `faq` must define semantic media/caption/control groups before breakpoint styling.
- At 1024 and below, grid collapse preserves those groups and their source order; CSS `order` may not create semantic mismatch.
- Vertical annotations may become horizontal at 768 and below when sideways text would collide or impair reading. Their copy/confidence remains unchanged.
- `L4-media` is informative by default and cannot be hidden for convenience.
- `L1-pattern` and confirmed `L2-edge-decor` may move, scale, or clip locally; they use `pointer-events: none` and cannot affect scroll width.
- Every decoration action records one of `retain`, `reposition`, `scale`, `clip`, or `hide-pending-approval` for each viewport.
- Any omission requires owner approval under `P-020` plus decorative classification under `P-030`. Until then, implement the safest retained/repositioned variant and preserve an owner-review alternative.
- Cross-section desktop overlaps collapse into the owning section's flow on narrow screens when necessary; they never become canvas-global absolute elements.

## Overflow and Integrity Gates

At each width, future validation must assert:

```text
document.documentElement.scrollWidth <= document.documentElement.clientWidth
```

Additionally:

- Inspect every section independently to identify the owning overflow element; do not mask it globally.
- Apply bounded media dimensions and explicit `object-fit`/`object-position` contracts.
- Ensure flex/grid children permit shrinking with `min-width: 0` where appropriate.
- Wrap long legal/contact strings and prose; do not reduce essential type below the planned floor.
- Keep focus outlines visible inside local clipping wrappers.
- Verify no decoration, transformed pill, vertical label, shadow, or off-canvas navigation enlarges document width.
- Verify essential content remains visible at 200% text zoom as a separate accessibility check without using that state as pixel evidence.

## Measurement, Content, Asset, and Delta Ownership

### Measurements

All 93 authoritative measurement records are desktop invariants. `P3-T18`–`P3-T23` must regression-check their 1440 values after every responsive change; smaller widths use derived measurements recorded as responsive findings, not rewritten `M-###` authorities. Section ownership is:

- Global/hard transitions: `M-ANNOUNCEMENT-001`, `M-ANNOUNCEMENT-002`, `M-ABOUT-001`, `M-PURPOSE-001`, `M-TICKER-001`, `M-PRODUCTS-001`, `M-FOOTER-001`–`M-FOOTER-003`.
- Canonical bands: all `M-*-010` records.
- Header/hero: `M-SITE-HEADER-020`–`022`, `M-HERO-020`–`026`.
- About: `M-ABOUT-020`–`026`.
- Purpose: `M-PURPOSE-020`–`028`.
- Ticker/products: `M-TICKER-020`, `M-PRODUCTS-020`–`032`, `034`–`037`.
- Testimonials: `M-TESTIMONIALS-020`–`025`.
- Featured product: `M-FEATURED-PRODUCT-020`–`027`.
- FAQ: `M-FAQ-020`–`027`.
- Footer: `M-FOOTER-020`–`026`.

`M-ANNOUNCEMENT-020` is not an authoritative measurement-table record and must not be counted or promoted as a 94th record.

### Content

All 66 records remain present and in canonical order: `C-ANN-001`; `C-NAV-001`–`007`; `C-HERO-001`–`003`; `C-STORY-001`–`003`; `C-PURPOSE-001`–`014`; `C-TICKER-001`; `C-PRODUCTS-001`–`005`; `C-TESTIMONIAL-001`–`003`; `C-FEATURE-001`–`002`; `C-FAQ-001`–`014`; `C-FOOTER-001`–`013`. Responsive work may change wrapping and visual arrangement, never text confidence, punctuation authority, content identity, or source order.

### Assets

All 56 manifest records remain section-owned. Responsive tasks consume the exact architecture keys, including `brand.logo.header`; all `hero.*`, `about.*`, `purpose.*`, `products.*`, `testimonials.*`, `featured-product.*`, `faq.*`, and `footer.*` keys; and `brand-ticker.surface`. CSS-native and screenshot-derived classifications remain unchanged. Responsive styling may alter display box, local crop, object position, scale, or approved decoration visibility but never manifest identity.

### Visual-delta categories

Primary workstream category is `responsive-overflow`. Responsive regressions may also open records in `page-height`, `section-boundary`, `position`, `size`, `typography`, `wrap`, `spacing`, `crop`, `scale`, `color`, `border`, `radius`, `shadow`, `decoration`, `layering`, and `interaction-state`. Every material issue gets its own viewport-specific `V-###` record; aggregate similarity cannot close it.

## Ordered Task Plans

### P3-T18 — Implement and Validate the 1280 Compact-Desktop Composition

- **Purpose:** Derive the nearest smaller desktop composition without altering the 1440 source truth.
- **Inputs:** Passing 1440 baseline, responsive matrix, canonical DOM, current delta ledger, all section/content/asset registries.
- **Preconditions:** All future entry gates pass; high desktop structural deltas are closed or explicitly blocked.
- **Exact actions:** Add responsive policy outside the 1440 baseline; apply the 32 px gutter candidate; preserve desktop hierarchy; test full navigation; reflow only failing bounded compositions; prefer four product columns; bound local decoration; resize continuously from 1440 to identify actual failures.
- **Future files/directories:** Existing responsive styles/components/config only; future evidence and execution ledger paths defined by lead.
- **Outputs:** Stable 1280 full composition and recorded behavior thresholds.
- **Validation:** Build/runtime pass; full-page and 11 section captures; `scrollWidth` assertion; content/count/order checks; compare 1440 before/after.
- **Visual evidence:** 1280 full page, section contact sheet, navigation-fit rectangles, product-grid rectangles, responsive findings; fresh 1440 regression.
- **Dependencies:** `P3-T17`; desktop, type, asset, and interaction owners.
- **Related measurements:** All 93 as 1440 regression invariants; section-specific desktop anchors guide proportions.
- **Related content:** All 66.
- **Related assets:** All 56, with emphasis on edge/collage assets.
- **Related pending:** `P-018`, `P-019`, `P-020`, plus section-linked source uncertainties.
- **Related delta categories:** `responsive-overflow`, `position`, `size`, `wrap`, `spacing`, `crop`, `scale`, `decoration`, `layering`.
- **Viewports:** 1280 primary; 1440 regression.
- **Failure/recovery:** If desktop hierarchy cannot fit, document the failing element/width and escalate the relevant behavior breakpoint; never compress or alter 1440.
- **Regression requirements:** Re-run all hard 1440 transitions, product 4–3–4, FAQ baseline, and full-page overflow.
- **Completion:** Every section passes 1280 criteria, no essential loss/overflow exists, and 1440 evidence is unchanged.

### P3-T19 — Implement and Validate the 1024 Tablet-Landscape Composition

- **Purpose:** Establish deliberate compact-desktop/tablet behavior and evidence-based navigation transformation.
- **Inputs:** Accepted 1280 composition and threshold findings.
- **Preconditions:** `P3-T18` complete; compact-menu semantics available from interaction owner.
- **Exact actions:** Apply 32 px gutters; test full-nav guards and atomically use compact navigation if they fail; reflow editorial collages; use three product columns; constrain testimonial/feature geometry; reflow FAQ/footer; keep decorations local.
- **Future files/directories:** Existing responsive implementation and evidence paths only.
- **Outputs:** 1024 layout, chosen navigation mode, and owner-review records for inferred transformations.
- **Validation:** Full page plus all sections; open/closed navigation if compact; 11-product order/count; target-size, overlap, clipping, and scroll-width checks.
- **Visual evidence:** Full/section screenshots, navigation states, collage group overlays, product grid, decoration bounds, 1440/1280 regressions.
- **Dependencies:** `P3-T18`, interaction compact-menu contract, asset focal-point policy.
- **Related measurements:** All 93 as desktop invariants.
- **Related content:** All 66.
- **Related assets:** All 56.
- **Related pending:** Explicitly `P-018`, `P-019`, `P-020`; also `P-024`, `P-025`, `P-030`, `P-034`.
- **Related delta categories:** All categories affected by reflow, especially `responsive-overflow` and `interaction-state`.
- **Viewports:** 1024 primary; 1440 and 1280 regression.
- **Failure/recovery:** Return semantic/control defects to their owner; if collage association fails, revert to the last contiguous grouping and choose a simpler stack rather than visual reordering.
- **Regression requirements:** Re-capture prior accepted widths after breakpoint and navigation changes.
- **Completion:** All 11 sections and products are present, navigation is operable, and no undocumented responsive assumption remains.

### P3-T20 — Implement and Validate the 768 Tablet-Portrait Composition

- **Purpose:** Convert dense desktop compositions into readable reduced-column layouts while preserving relationships.
- **Inputs:** Accepted 1024 behavior and responsive risk records.
- **Preconditions:** `P3-T19` complete and compact navigation available.
- **Exact actions:** Retain 32 px gutters; use compact navigation; stack/reduce about, purpose, feature, FAQ, and footer grids; use two product columns; horizontalize colliding vertical annotations; reposition/scale/clip decorations locally.
- **Future files/directories:** Existing responsive implementation and evidence paths only.
- **Outputs:** Stable tablet-portrait composition and explicit collage/decoration decisions.
- **Validation:** Reading/DOM order, content completeness, media-caption adjacency, two-column product geometry, controls ≥44 px, no overflow or clipped focus.
- **Visual evidence:** Full page, all sections, menu states, editorial group map, decoration variants, 1440/1280/1024 regressions.
- **Dependencies:** `P3-T19`; asset and interaction workstreams.
- **Related measurements:** All 93 as desktop invariants.
- **Related content:** All 66.
- **Related assets:** All 56.
- **Related pending:** `P-018`, `P-019`, `P-020`, `P-030`, `P-031`, `P-034`.
- **Related delta categories:** `responsive-overflow`, `position`, `size`, `wrap`, `spacing`, `crop`, `scale`, `decoration`, `layering`, `interaction-state`.
- **Viewports:** 768 primary; all wider widths regression.
- **Failure/recovery:** Replace a failing reduced-column composition with semantic stacking; do not hide content or introduce CSS order divergence.
- **Regression requirements:** Verify breakpoint rules do not activate at accepted wider states and 1440 remains exact.
- **Completion:** Tablet portrait is readable, ordered, stable, and evidence-complete with no essential clipping/overflow.

### P3-T21 — Implement and Validate the 390 Primary-Mobile Composition

- **Purpose:** Produce the primary one-column mobile narrative while retaining brand character and complete content.
- **Inputs:** Accepted tablet compositions, real content/assets, interaction contracts.
- **Preconditions:** `P3-T20` complete; mobile menu and decoration variants ready for validation.
- **Exact actions:** Apply 20 px gutters; use compact navigation; stack all editorial groups; keep only justified local multi-column exceptions; test two-versus-one product columns against the ≥160 px guard; make action clusters usable; preserve image focal points; keep section decorations bounded.
- **Future files/directories:** Existing responsive implementation and evidence paths only.
- **Outputs:** 390 composition and documented owner-review variants for menu, collage, and decoration choices.
- **Validation:** Full content inventory, 11 products, target sizes, text floors, open/closed menu, three-open FAQ baseline, disabled testimonial controls, no overlap/essential crop/horizontal scroll.
- **Visual evidence:** Full page and 11 sections, menu states, both product candidates, collage/figure variants, action states, overflow report, wider-width regressions.
- **Dependencies:** `P3-T20`; responsive interaction and asset policies.
- **Related measurements:** All 93 as desktop invariants.
- **Related content:** All 66.
- **Related assets:** All 56.
- **Related pending:** `P-018`, `P-019`, `P-020` mandatory; `P-024`, `P-025`, `P-030`, `P-031`, `P-032`, `P-034` as affected.
- **Related delta categories:** All responsive-affected categories.
- **Viewports:** 390 primary; all wider widths regression.
- **Failure/recovery:** Choose one product column if the two-column guard fails; retain/reposition unapproved decoration rather than hide it; reopen viewport-specific deltas after any regression.
- **Regression requirements:** Re-capture all wider acceptance widths after mobile breakpoint additions.
- **Completion:** Mobile composition preserves all essential content and interactions, records every inference, and has zero unintended horizontal overflow.

### P3-T22 — Implement and Validate the 320 Narrow-Mobile Composition

- **Purpose:** Stress-test the responsive system at the narrowest supported width without squeezing or omitting content.
- **Inputs:** Accepted 390 composition and its unresolved findings.
- **Preconditions:** `P3-T21` complete.
- **Exact actions:** Apply 16 px gutters; force one product column; permit natural text/control wrapping; constrain menu/pills/media/shadows; verify long footer/FAQ copy; preserve local decoration policy and semantic order.
- **Future files/directories:** Existing responsive implementation and evidence paths only.
- **Outputs:** 320 composition and narrow-width integrity report.
- **Validation:** Scroll-width assertion; all 11 sections/products; complete labels; target/focus visibility; image bounds; no essential clipping, minimum-type violations, or compressed controls.
- **Visual evidence:** Full page, section contact sheet, longest-copy states, open menu, product list, FAQ/actions/footer, regressions at all prior widths.
- **Dependencies:** `P3-T21`.
- **Related measurements:** All 93 as desktop invariants.
- **Related content:** All 66.
- **Related assets:** All 56.
- **Related pending:** `P-018`, `P-019`, `P-020`, `P-030`, `P-034`, `P-035`.
- **Related delta categories:** `responsive-overflow`, `wrap`, `size`, `spacing`, `crop`, `decoration`, `layering`, `interaction-state` and any discovered category.
- **Viewports:** 320 primary; 390 and all wider widths regression.
- **Failure/recovery:** Increase content-driven height and simplify visual arrangement before reducing type; never solve failures by hiding essential content or global clipping.
- **Regression requirements:** Run the complete six-width matrix after each narrow-only override.
- **Completion:** The complete page remains readable, operable, ordered, and overflow-free at 320 without weakening any wider acceptance state.

### P3-T23 — Reconcile Responsive Navigation, Interaction, and Cross-Viewport Regression

- **Purpose:** Integrate the six compositions into one coherent breakpoint system and prepare owner-review evidence.
- **Inputs:** `P3-T18`–`P3-T22` outputs, interaction/accessibility workstream, asset policy, visual-delta ledger.
- **Preconditions:** Each width has an independently passing provisional composition.
- **Exact actions:** Normalize behavior breakpoints; remove redundant overrides; validate menu, CTA, FAQ, testimonial, anchor, keyboard, touch, focus, reduced-motion, and decoration behavior; execute continuous resize sweeps; classify every inference and unresolved issue.
- **Future files/directories:** Existing responsive implementation, execution ledger, evidence, and delta records only.
- **Outputs:** One centralized responsive policy, six-width regression matrix, owner-review packet for `P-018`–`P-020`, and Phase 4 residual list.
- **Validation:** Build/runtime/console pass; six full-page captures; 66 section/viewport checks; six scroll-width assertions; keyboard/touch/state audits; exact 1440 regression.
- **Visual evidence:** Six full pages, 66 section cells or equivalent traceable contact sheets, menu open/closed states, collage/decoration alternatives, breakpoint sweep findings, fresh delta evidence.
- **Dependencies:** `P3-T18`–`P3-T22` and interaction/accessibility integration.
- **Related measurements:** All 93 as desktop invariants.
- **Related content:** All 66.
- **Related assets:** All 56.
- **Related pending:** `P-018`, `P-019`, `P-020` mandatory; all responsive-linked pending items remain authoritative.
- **Related delta categories:** All 17 categories, led by `responsive-overflow` and `interaction-state`.
- **Viewports:** 1440, 1280, 1024, 768, 390, 320 plus continuous in-between sweeps.
- **Failure/recovery:** Reopen the narrowest owning task and all affected wider regressions; do not patch isolated widths with contradictory rules. Escalate owner choices without marking them resolved.
- **Regression requirements:** Final six-width run after fonts, assets, breakpoints, interactions, or decoration policy changes.
- **Completion:** All 66 section/viewport cells pass or have evidence-backed pending dispositions, 1440 remains source-faithful, and owner decisions are packaged without silent assumptions.

## Evidence and Acceptance Matrix

For every width, produce future evidence only after fonts/images settle and capture readiness passes:

| Evidence | 1440 | 1280 | 1024 | 768 | 390 | 320 |
| --- | --- | --- | --- | --- | --- | --- |
| Lossless full-page screenshot | Source-truth comparison | Required | Required | Required | Required | Required |
| Eleven section captures/contact sheet | Required | Required | Required | Required | Required | Required |
| Scroll-width measurement | Required | Required | Required | Required | Required | Required |
| DOM/content/product inventory | Required | Required | Required | Required | Required | Required |
| Navigation state evidence | Desktop | Fit result | Desktop or compact/open | Compact/open | Compact/open | Compact/open |
| Product geometry/count | Exact 4–3–4 | 4 preferred/3 evidenced | 3 columns | 2 columns | 2 conditional/1 | 1 column |
| Collage/decoration record | Exact source | Bounds | Reflow variants | Stack variants | Owner-review variants | Owner-review variants |
| 1440 regression | Baseline | After task | After task | After task | After task | Final |

A viewport passes only when all 11 sections and essential records are present in canonical order; no unintended overflow, overlap, or essential clipping exists; controls remain usable; image focal points are intentional; decoration is section-bound; and every material issue has a `V-###` record or approved pending disposition. Smaller widths are accepted against these derived requirements, not by pretending an unseen pixel reference exists.

## Assumptions, Dependencies, Conflicts, and Blockers

### Assumptions

- The compact menu uses existing navy/gold/cream roles as a reversible placeholder; exact design and switch point remain `P-018`.
- Collages preserve semantic group order and stack progressively under `P-019`.
- Decoration is retained/repositioned by default; hiding waits for `P-020` and `P-030` approval.
- 1280 retains full navigation and four product columns only if measured guards pass.
- 390 uses two product columns only if each card retains at least 160 px usable width; otherwise it uses one.
- Responsive heights are content-driven and are not scaled fractions of 7820.

### Dependencies

- Phase 2 build, content, assets, interactions, deterministic baseline, and handoff evidence.
- Desktop-fidelity closure sufficient to establish immutable responsive invariants.
- Typography metrics and final image focal-point/display policies.
- Interaction/accessibility definitions for compact navigation, FAQ, testimonial, focus, and reduced motion.
- Visual-validation tooling for six independent captures and viewport-specific delta records.

### Conflicts requiring lead reconciliation

1. The responsive matrix permits full navigation at 1024 only if fit guards pass; the actual switch point cannot be selected without implementation evidence. Resolution: preserve conditional language and record the first measured failure under `P-018`.
2. The 1280 product plan permits three columns if four fail, while desktop character favors four. Resolution: four is preferred; three requires card-ratio/label evidence and a ledger decision.
3. The 390 product plan permits two columns conditionally, but real content is unavailable. Resolution: test both; use one unless the ≥160 px and content-fit guards pass.
4. Mobile figure/decorative omission is visually unresolved. Resolution: retain/reposition as baseline and provide omission variants only for owner review; do not hide without `P-020`/`P-030` evidence.

### Current blockers versus future blockers

- Current blocker to executing Phase 3: all Phase 2 execution artifacts are absent. This does not block completion of this planning document.
- Future blockers: missing deterministic baseline; incorrect section/product/content/asset counts; unstable desktop geometry; inability to load fonts/images deterministically; or inability to produce width-specific evidence.
- Open `P-018`–`P-020` permit reversible provisional layouts but block claiming owner-approved responsive design.

## Workstream Acceptance Evidence

This planning workstream is ready for lead review when it proves:

- `P3-T18`–`P3-T23` each contain complete execution, dependency, evidence, regression, recovery, and completion fields.
- All 11 sections have explicit behavior at all six widths, totaling 66 section/viewport cells.
- All 93 desktop measurements, all 66 content records, and all 56 asset records remain owned.
- Exactly 11 products remain in source order, with the desktop 4–3–4 arrangement immutable.
- Navigation, collage, decoration, overflow, evidence, and acceptance policies keep `P-018`, `P-019`, and `P-020` explicit.
- Desktop source-truth acceptance is separate from responsive derived-layout acceptance.
- Phase 2 execution absence is represented as a future entry gate, not falsely claimed evidence.
- No implementation, package, asset, master Phase 3, ledger, pending, or visual-delta file is edited by this workstream.

## Subagent Return Summary

- **Exclusive file changed:** `docs/phase-3-workstreams/responsive-layouts.md` only.
- **Proposed task count:** 6 (`P3-T18`–`P3-T23`).
- **Inputs inspected:** `Webpage.png`, Phase 1 and Phase 2 authorities/workstreams, Phase 3 ledger, responsive matrix, architecture, measurements, content, assets, pending ledger, and visual-delta contract.
- **IDs/keys covered:** all 93 authoritative `M-###` records as 1440 invariants; all 66 `C-###` records; all 56 manifest keys; all 11 canonical sections; six acceptance widths.
- **Mandatory pending IDs:** `P-018`, `P-019`, `P-020`; related records include `P-001`–`P-007`, `P-009`–`P-020`, `P-023`–`P-027`, and `P-030`–`P-035` as section-specific authorities require.
- **Visual-delta coverage:** primary `responsive-overflow`, with all other 16 categories available for viewport-specific regressions.
- **Dependencies:** Phase 2 execution/handoff, stable desktop fidelity, typography/assets, interaction/accessibility, deterministic validation.
- **Conflicts:** conditional navigation breakpoint, 1280 product columns, 390 product columns, and mobile decoration/figure visibility require measured or owner evidence.
- **Blockers:** Phase 2 execution artifacts are currently absent; `P-018`–`P-020` remain open for final responsive approval.
- **Acceptance evidence:** future six-width full pages, 66 section cells, scroll-width reports, state/variant captures, count/order audits, and fresh 1440 regressions.
