# Phase 3 Asset and Decoration Fidelity Workstream

## Workstream Contract

- **Ledger work:** `P3-W04`.
- **Exclusive owner:** Subagent 4 — Asset and Decoration Fidelity Planner.
- **Planned tasks:** `P3-T09`, `P3-T10`, and `P3-T24`.
- **Scope:** plan crop, scale, focal point, alpha, contamination, semantic-key, responsive-image, decoration, clipping, loading, and optimization fidelity for all 56 manifest records.
- **Planning boundary:** this document defines future execution. It does not extract, edit, optimize, replace, or register assets and does not modify application, package, pending-ledger, visual-delta-ledger, Phase 3 master, or Phase 3 ledger files.
- **Entry-state fact:** Phase 2 execution has not started. There is no package/runtime, asset registry, extracted asset directory, application source, deterministic render, screenshot, overlay, diff, or execution ledger to validate now. Every runtime or visual check below is therefore a future entry gate, not current evidence.

## Authorities and Precedence

1. `Webpage.png` is visual truth at 1440 × 7820; its verified SHA-256 is `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.
2. `docs/asset-manifest.md` controls asset identity, semantic key, filename, source crop envelope, visible bounds, source kind, format, alpha requirement, fit, object position, quality, contamination, replacement state, and provisional alt policy.
3. `docs/reference-measurements.md` controls rendered coordinates, dimensions, anchors, layer roles, overlaps, and measurement tolerances.
4. `docs/component-architecture.md` controls section ownership, `ManifestImage` consumption, canonical DOM order, and section-local `L0`–`L7` layering.
5. `docs/responsive-matrix.md` controls reversible transformations at 1280, 1024, 768, 390, and 320 pixels while preserving the 1440 source-truth state.
6. `docs/pending.md` controls unresolved production sources, rights, meanings, responsive omission, visual tokens, alt policy, formats, and icons.
7. `docs/visual-delta-ledger.md` controls future discrepancy records; this workstream may propose categories and evidence but cannot edit or close ledger rows.

Lead reconciliation `A-001` remains mandatory: a manifest rectangle is an extraction envelope, not a layout coordinate. If crop and measurement bounds differ, the manifest governs source extraction and the matching `M-...` record governs display. Neither value may be silently changed to make an overlay pass.

## Verified Inventory Invariants

| Invariant | Required value | Future failure response |
| --- | ---: | --- |
| Total manifest records | 56 | Stop asset fidelity work; reconcile duplicate, missing, or unknown keys. |
| Screenshot-derived records | 38 | Stop extraction/replacement review; restore exact manifest source classification. |
| CSS-native records | 18 | Remove fabricated files and restore CSS/native ownership. |
| `clean` quality | 27 | Reconcile against manifest; note that 18 are CSS-native and only 9 are screenshot-derived. |
| `usable-temporary` quality | 23 | Preserve contamination and temporary provenance; do not promote implicitly. |
| `layout-only` quality | 3 | Permit geometry guidance only; never mark visual fidelity complete. |
| `not-viable` quality | 3 | Require an approved original, owning composite, or explicit blocker; never export a misleading crop. |

All 38 screenshot-derived records remain temporary reconstruction evidence under `P-008`, including records marked `clean`. “Clean” describes crop feasibility, not production rights, production sharpness, brand approval, or final accessibility approval.

## Fidelity Decision Rules

### Crop, scale, and focal point

- Keep the source crop envelope immutable during comparison. Any proposed crop correction requires source inspection, a recorded reason, and lead reconciliation before changing the manifest.
- Compare the visible subject, not only the image element rectangle. Record left, top, right, and bottom subject-edge deltas where alpha or baked backgrounds make the element box misleading.
- At 1440, use the exact measured display rectangle, fit, object position, anchor, and clipping contract. Do not compensate for an incorrect crop by changing section geometry.
- Scale coordinated compositions together only where the measurement authority defines a union: hero jar/nut bed (`M-HERO-021`–`M-HERO-023`) and featured jars/nut bed/figures (`M-FEATURED-PRODUCT-020`–`M-FEATURED-PRODUCT-026`). Preserve internal overlap ratios before tuning individual layers.
- Validate raster assets both at 100% source scale and at intended display scale. A display-scale pass cannot hide damaged source edges; a 100% pass cannot prove correct rendered placement.
- Responsive focal points must be explicit per breakpoint. `object-position: center` is not an acceptable default when it removes a label, product lid, ingredient silhouette, face, hand, tool, or intended edge clipping.

### Alpha, contamination, and sharpness

- Inspect alpha-required assets over light, dark, and checkerboard backgrounds at 100%. Record halos, matte color, erased shadows, clipped anti-aliasing, pinholes, and accidental opaque pixels.
- Preserve intentional contact shadows, rotations, canvas clipping, and overlap silhouettes. Background removal must not erase these reference-visible features.
- Record screenshot contamination by type: text, surface color, neighboring subject, shadow, overlap, compression, insufficient resolution, or anti-aliased edge.
- Never repair contamination by blurring, over-sharpening, recoloring, masking away subject detail, or moving unrelated layout.
- Do not upscale screenshot crops. If intended display exceeds useful source detail, retain the semantic key, open a blocker/delta, and require an approved original.
- A `usable-temporary` asset may support measured comparison with its contamination disclosed; it cannot support production-fidelity sign-off.

### Semantic identity and replacement

- Components consume exact manifest keys through one registry/adapter and never embed screenshot coordinates, temporary provenance paths, or ad hoc filenames.
- Keep deterministic semantic filenames. Production replacement preserves the key, semantic role, fit, object position, anchor, layer, visible aspect contract, and component reference so no component edit is required.
- Do not deduplicate about/feature badge renditions, hero/purpose vegetarian marks, or hero/feature product renditions until an approved master proves equivalent treatment.
- A format change is registry metadata work under `P-033`, not permission to change visible crop, color, alpha, scale, or focal point.
- Branded icons cannot be replaced with approximate generic artwork. Generic stars, chevrons, dots, rules, rings, cards, and surfaces may remain CSS-native where the manifest says so.

### Decoration, layers, and overflow

- Every decoration is owned by one section-local positioned wrapper and one `L0`–`L7` layer. No decoration may be globally absolute or enlarge document scroll width.
- Preserve reference layer order: surfaces `L0`, patterns `L1`, edge decor `L2`, layout `L3`, media `L4`, overlays `L5`, content `L6`, emphasis `L7`.
- Responsive correction order is reposition, then scale, then local clip. Omission is last resort and requires both decorative classification under `P-030` and owner approval under `P-020`.
- Never hide informative `L4-media` merely to simplify a narrow layout. Never let decoration cover text, controls, focus outlines, or informative imagery.
- Global `overflow-x: hidden` is forbidden as a repair. Find and fix the offending section-local asset, transform, min-width, or clipping boundary.
- Decorations are non-focusable, use `pointer-events: none`, and remain absent from the accessibility tree when confirmed decorative.

### Loading and optimization

- Supply intrinsic dimensions or stable aspect-ratio boxes so image decode cannot move measured section boundaries.
- Deterministic capture waits for all registered images and fonts to decode; lazy loading must not leave blank evidence frames.
- Header logo and above-the-fold hero composition may load eagerly. Below-fold media may load lazily in production only after deterministic capture mode proves complete decoding.
- Preserve untouched high-quality masters. Generate optimized renditions only after pixel comparison proves no crop, alpha, color, sharpness, or silhouette drift.
- Responsive delivery may use `srcset`/`sizes` or build-generated renditions under `P-033`; candidate selection must be captured in evidence and may not change accepted focal points.
- Optimization success requires byte/runtime benefit plus visual invariance. Performance improvement alone cannot close crop, scale, alpha, or decoration deltas.

## Complete 56-Asset Fidelity and Responsive Treatment Map

The table preserves every exact manifest key and the authoritative 38/18 source and 27/23/3/3 quality splits. “Responsive treatment” is a future implementation constraint, not proof that the behavior currently exists.

| # | Manifest key | Source / quality | Desktop fidelity contract | Responsive treatment | Primary measurements / pending |
| ---: | --- | --- | --- | --- | --- |
| 1 | `brand.logo.header` | crop / usable-temporary | Preserve lettering, visible bounds, white contamination record, and centered contain fit. | Keep informative and sharp; never squeeze with navigation; use the same key in compact header. | `M-SITE-HEADER-020`, `M-SITE-HEADER-021`; `P-004`, `P-008`, `P-030` |
| 2 | `hero.jar.nut-seed-choco` | crop / usable-temporary | Preserve lid, full jar silhouette, lower occlusion, shadow, and `center bottom` fit. | Scale with nut bed; retain label/lid focal point and never crop product identity. | `M-HERO-021`, `M-HERO-023`, `O-001`; `P-005`, `P-008`, `P-030`, `P-033` |
| 3 | `hero.nuts.foreground` | crop / usable-temporary | Keep as one bed with contact shadow, foreground overlap, and clipped nuts. | Reposition/scale/locally clip before omission; cannot create overflow. | `M-HERO-022`, `M-HERO-023`, `O-001`; `P-005`, `P-008`, `P-020`, `P-030`, `P-033` |
| 4 | `hero.mark.vegetarian` | crop / clean | Preserve exact visible mark without inferred certification meaning. | Keep visible near hero product; do not shrink below legibility or assign meaning. | `M-HERO-024`; `P-008`, `P-026`, `P-030`, `P-033` |
| 5 | `hero.cta.dot` | CSS / clean | Match circular ornament size, color, and alignment without raster output. | Retain within CTA and avoid independent scaling drift. | `M-HERO-026`; `P-023` |
| 6 | `about.badge.round` | crop / usable-temporary | Preserve ring, fine linework, and top-left cross-boundary overlap. | Keep with story media; reposition into bounded flow before any scale reduction. | `M-ABOUT-020`, `M-ABOUT-021`, `O-002`; `P-004`, `P-008`, `P-020`, `P-030`, `P-033` |
| 7 | `about.granola.packaging-bowl` | crop / layout-only | Use the full opaque composite only for geometry; preserve package, bowl, scatter, card field, and shadow together. Never call fidelity complete. | Stack as one informative composite; preserve full subject and readable packaging envelope without claiming source quality. | `M-ABOUT-020`, `M-ABOUT-022`, `O-003`; `P-005`, `P-008`, `P-030`, `P-033` |
| 8 | `about.granola.scatter` | crop / not-viable | Do not export or render as an isolated crop; represent only inside key 7 until an original exists. | No independent responsive layer; replacement must inherit story ownership and clipping contract. | `M-ABOUT-022`, `O-003`; `P-005`, `P-008`, `P-030`, `P-033` |
| 9 | `about.attribute.badges` | crop / usable-temporary | Preserve ten-badge sheet, linework, and left-centered fit; do not infer badge meanings. | Wrap/recompose the sheet only if a production source supplies individual marks; otherwise scale within legibility and block if unreadable. | `M-ABOUT-023`; `P-007`, `P-008`, `P-026`, `P-030`, `P-034` |
| 10 | `about.edge-order-tab` | CSS / clean | Preserve navy edge treatment and live text; visual only here. | Convert to normal-flow treatment if vertical/edge placement harms readability, as governed by responsive matrix. | `M-ABOUT-025`; `P-009`, `P-020`, `P-023` |
| 11 | `about.cta-dot` | CSS / clean | Preserve dot inside rotated About Us control. | Scale only with its owning control. | `M-ABOUT-026`; `P-023`, `P-032` |
| 12 | `purpose.illustration.eater.left` | crop / usable-temporary | Preserve distinctive fine linework and title-composition position; reject white halos. | Reposition with title lockup; hide only after `P-020` and `P-030` approval. | `M-PURPOSE-020`; `P-006`, `P-008`, `P-020`, `P-030`, `P-033` |
| 13 | `purpose.mark.green-loop` | crop / usable-temporary | Preserve unknown mark exactly without invented meaning. | Retain with title copy when space permits; owner approval required for omission. | `M-PURPOSE-020`; `P-004`, `P-008`, `P-020`, `P-026`, `P-030` |
| 14 | `purpose.illustration.baker-scale.right` | crop / usable-temporary | Keep baker and scale inseparable; preserve fine edges. | Reposition as one title-side composition; do not split or approximate. | `M-PURPOSE-020`; `P-006`, `P-008`, `P-020`, `P-030`, `P-033` |
| 15 | `purpose.heading.underline` | CSS / clean | Overlay-validate hand-drawn curve, length, stroke, and gold sample. | Scale/reflow with heading; prevent clipping through local bounds. | `M-PURPOSE-020`; `P-020`, `P-023` |
| 16 | `purpose.bread` | crop / clean | Preserve exact editorial crop and baked-in contact shadow. | Maintain focal point and media-caption ownership; stack without changing crop arbitrarily. | `M-PURPOSE-021`, `O-004`; `P-005`, `P-008`, `P-030`, `P-033` |
| 17 | `purpose.granola` | crop / clean | Preserve exact process crop and rectangular edge. | Keep tray focal point and annotation association when columns collapse. | `M-PURPOSE-022`; `P-005`, `P-008`, `P-030`, `P-033` |
| 18 | `purpose.mark.vegetarian` | crop / clean | Preserve section-specific key and exact mark; no deduplication yet. | Keep associated with purpose brownie/product group and legible. | `M-PURPOSE-023`; `P-008`, `P-026`, `P-030`, `P-033` |
| 19 | `purpose.brownie` | crop / clean | Preserve exact photo crop and object position. | Keep media-caption ownership and subject visibility in reduced columns. | `M-PURPOSE-023`; `P-005`, `P-008`, `P-030`, `P-033` |
| 20 | `purpose.blondie.left` | crop / clean | Preserve exact lower-left crop; identity remains provisional. | Keep paired editorial order or stack contiguously; do not relabel from appearance. | `M-PURPOSE-026`; `P-005`, `P-008`, `P-030`, `P-031`, `P-033` |
| 21 | `purpose.brownie.right` | crop / clean | Preserve exact adjacent crop; identity remains provisional. | Keep with key 20 group or stack contiguously without content reorder. | `M-PURPOSE-026`; `P-005`, `P-008`, `P-030`, `P-031`, `P-033` |
| 22 | `purpose.cookie` | crop / clean | Preserve stack and rectangular crop. | Keep attached to lower-right copy/media group and use stable focal point. | `M-PURPOSE-027`; `P-005`, `P-008`, `P-030`, `P-033` |
| 23 | `purpose.biscotti` | crop / clean | Preserve cup crop without upscaling; record small-source sharpness limitation. | Stack with key 22 group; block rather than upscale beyond useful detail. | `M-PURPOSE-027`; `P-005`, `P-008`, `P-030`, `P-033` |
| 24 | `purpose.cta-dot` | CSS / clean | Match dot in lower gold pill. | Scale only with CTA. | `M-PURPOSE-028`; `P-023` |
| 25 | `brand-ticker.surface` | CSS / clean | Match hard y=3650 transition and sampled gold field. | Grow with wrapped content where required; no raster texture or inferred motion. | `M-TICKER-020`; `P-020`, `P-023` |
| 26 | `products.heading.tabs` | CSS / clean | Match three rotated capsules with live text. | Reflow/scale as one lockup; preserve legibility and avoid image flattening. | `M-PRODUCTS-020`; `P-020`, `P-023`, `P-034` |
| 27 | `products.tile.grid` | CSS / clean | Preserve exactly 11 tiles in measured 4–3–4 desktop geometry. | Reflow all 11 records per responsive matrix; never create image assets or remove apparent blanks. | `M-PRODUCTS-021`–`M-PRODUCTS-032`; `P-019`, `P-023`, `P-024`, `P-025` |
| 28 | `products.tile.wheat-glyph` | crop / usable-temporary | Preserve small wheat mark without approximating branded identity. | Keep associated with its product tile; replace only with approved icon. | `M-PRODUCTS-021`–`M-PRODUCTS-032`; `P-007`, `P-008`, `P-030`, `P-034` |
| 29 | `products.oats.edge` | crop / usable-temporary | Preserve left-canvas clipping, loose flakes, pile silhouette, shadows, and grid overlap. | Reposition, scale, then locally clip; omission requires `P-020`/`P-030`; no horizontal overflow. | `M-PRODUCTS-034`, `O-005`; `P-005`, `P-007`, `P-008`, `P-020`, `P-030`, `P-033` |
| 30 | `products.red-grain.edge` | crop / usable-temporary | Preserve right-canvas clipping, scattered grains, pile silhouette, shadows, and grid overlap. | Same policy as key 29, independently validated at each width. | `M-PRODUCTS-035`, `O-005`; `P-005`, `P-007`, `P-008`, `P-020`, `P-030`, `P-033` |
| 31 | `products.cta-dot` | CSS / clean | Match white dot in navy CTA. | Scale only with CTA. | `M-PRODUCTS-037`; `P-023` |
| 32 | `testimonials.botanical.pattern` | crop / layout-only | Use whole field only as placement guide; card/fragment contamination prevents isolated fidelity. Never call complete. | Crop/reposition locally as background; replacement or approved CSS/SVG needed for final fidelity. | `M-TESTIMONIALS-020`, `M-TESTIMONIALS-021`; `P-007`, `P-008`, `P-020`, `P-030`, `P-033` |
| 33 | `testimonials.brownie.left` | crop / usable-temporary | Preserve rotation, irregular edge, shadow, and card-corner overlap; inspect alpha. | Move toward card corner and clip locally without covering quote or controls. | `M-TESTIMONIALS-020`, `M-TESTIMONIALS-022`, `O-006`; `P-005`, `P-008`, `P-020`, `P-030`, `P-033` |
| 34 | `testimonials.brownie.right` | crop / usable-temporary | Preserve independent rotation, shadow, and overlap; inspect alpha. | Same policy as key 33, independently positioned. | `M-TESTIMONIALS-020`, `M-TESTIMONIALS-023`, `O-006`; `P-005`, `P-008`, `P-020`, `P-030`, `P-033` |
| 35 | `testimonials.card` | CSS / clean | Match panel dimensions, radius, white surface, and shadow. | Keep bounded reading width; grow for content rather than clip. | `M-TESTIMONIALS-021`; `P-023` |
| 36 | `testimonials.stars` | CSS / clean | Match five stars and expose semantic rating separately. | Keep legible; do not rasterize or truncate. | `M-TESTIMONIALS-024`; `P-016`, `P-023`, `P-034` |
| 37 | `testimonials.arrow.previous` | CSS / clean | Match circular control and generic chevron; behavior is interaction-owned. | Preserve visible 44px target and adjacent order. | `M-TESTIMONIALS-025`; `P-016`, `P-017`, `P-023`, `P-034` |
| 38 | `testimonials.arrow.next` | CSS / clean | Match paired circular control and generic chevron. | Preserve visible 44px target and adjacent order. | `M-TESTIMONIALS-025`; `P-016`, `P-017`, `P-023`, `P-034` |
| 39 | `featured-product.badge.round` | crop / usable-temporary | Preserve feature-specific ring, linework, and jar overlap. | Keep associated with central composition; reposition before reducing legibility. | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-024`; `P-004`, `P-008`, `P-020`, `P-030`, `P-033` |
| 40 | `featured-product.jar.real-butter` | crop / usable-temporary | Preserve clockwise tilt, full silhouette, shadow, and lower-jar overlap boundary. | Scale with feature composition or stack deliberately; keep label and lid visible. | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-021`, `O-007`; `P-005`, `P-008`, `P-030`, `P-033` |
| 41 | `featured-product.jar.nut-seed-choco` | crop / usable-temporary | Preserve upright rendition, upper overlap, lower nut occlusion, and shadow. | Keep product informative and visible; coordinate with keys 40/42. | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-022`, `O-007`; `P-005`, `P-008`, `P-030`, `P-033` |
| 42 | `featured-product.nuts.foreground` | crop / usable-temporary | Preserve inseparable nut bed, contact shadow, jar and figure overlaps. | Reposition/scale/clip locally; never create document overflow. | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-023`, `O-007`; `P-005`, `P-008`, `P-020`, `P-030`, `P-033` |
| 43 | `featured-product.baker.left` | crop / usable-temporary | Preserve fine linework and left interaction with jar stack; reject halos. | Reposition with composition; omission requires owner review because mobile role is unresolved. | `M-FEATURED-PRODUCT-025`, `O-007`; `P-006`, `P-008`, `P-019`, `P-020`, `P-030`, `P-033` |
| 44 | `featured-product.baker.right` | crop / usable-temporary | Preserve kneeling pose, fine linework, and nut-bed overlap. | Same policy as key 43; never cover product claim. | `M-FEATURED-PRODUCT-026`, `O-007`; `P-006`, `P-008`, `P-019`, `P-020`, `P-030`, `P-033` |
| 45 | `faq.heading.underline` | CSS / clean | Match navy rule dimensions and alignment. | Reflow with heading and avoid clipping. | `M-FAQ-021`; `P-023` |
| 46 | `faq.row.rules` | CSS / clean | Match separators while keeping FAQ text live. | Grow rows naturally and preserve full-width rules. | `M-FAQ-023`; `P-014`, `P-023` |
| 47 | `faq.label.dot` | CSS / clean | Match dot in FAQ gold pill. | Scale only with label/control treatment. | `M-FAQ-022`; `P-023`, `P-032` |
| 48 | `faq.community.whatsapp-icon` | crop / usable-temporary | Temporary branded crop; preserve visible mark without claiming approved source. | Keep semantic control name independent of icon; never approximate branded artwork. | `M-FAQ-024`; `P-008`, `P-030`, `P-034` |
| 49 | `faq.social.instagram-icon` | crop / usable-temporary | Temporary branded crop; platform destination remains separate. | Keep semantic Follow Us label; replace only with approved platform icon. | `M-FAQ-026`; `P-008`, `P-030`, `P-034` |
| 50 | `faq.order.cta-rings` | CSS / clean | Match concentric line-art rings without flattening CTA text. | Keep locally bounded around Order Now control; prevent overflow. | `M-FAQ-025`; `P-020`, `P-023` |
| 51 | `faq.baker.whisk` | crop / usable-temporary | Preserve fine linework, bottom clipping, and FAQ/footer boundary relationship. | Reposition below actions or locally clip; omission only after decorative approval. | `M-FAQ-020`, `M-FAQ-027`, `O-009`; `P-006`, `P-008`, `P-020`, `P-030`, `P-033` |
| 52 | `footer.logo.inverse` | crop / usable-temporary | Preserve inverse treatment and visible lettering; replace with approved logo. | Keep informative and sharp in stacked footer. | `M-FOOTER-021`, `M-FOOTER-022`; `P-004`, `P-008`, `P-030`, `P-033` |
| 53 | `footer.botanical.pattern` | crop / layout-only | Whole-field placement guide only; text/logo contamination prevents isolation. Never call complete. | Clip within footer behind content; require original or approved recreation for fidelity. | `M-FOOTER-020`, `M-FOOTER-025`; `P-007`, `P-008`, `P-020`, `P-030`, `P-033` |
| 54 | `footer.social.instagram-icon` | crop / not-viable | No screenshot export; retain key with blocker until approved platform icon exists. | Do not substitute unapproved brand mark; semantic link remains usable independently. | `M-FOOTER-024`; `P-008`, `P-030`, `P-034` |
| 55 | `footer.social.facebook-icon` | crop / not-viable | No screenshot export; platform identity/source require confirmation. | Same blocked treatment as key 54. | `M-FOOTER-024`; `P-008`, `P-030`, `P-034` |
| 56 | `footer.closing-strip` | CSS / clean | Match y=7752 hard transition and 68px closing gold field. | Preserve full-width local surface at all widths; height follows approved responsive footer contract. | `M-FOOTER-026`; `P-023` |

## Task P3-T09 — Correct Image Crop, Scale, Focal Point, and Source Quality

- **Purpose:** bring every screenshot-derived visual as close as its source quality permits to the 1440 reference while preserving semantic replacement contracts and explicitly blocking unavailable fidelity.
- **Inputs:** `Webpage.png`; all 56 manifest rows, especially 38 `reference-crop` rows; Phase 2 registry/files/extraction evidence; measurements and overlaps; active visual deltas; pending ledger.
- **Preconditions:** Phase 2 has produced exactly 56 registry entries, viable temporary files, explicit null-file blockers for not-viable records, and a deterministic 1440 render. Source checksum/dimensions match authority. If those artifacts remain absent, this task is not executable and stays an entry gate.
- **Exact actions:** inventory registry/file/checksum parity; inspect each screenshot-derived source crop at 100%; inspect alpha-required assets on three backgrounds; compare intended display scale; measure subject-edge, scale, fit, object-position, focal-point, silhouette, shadow, and overlap deltas; correct one cause at a time; preserve raw crops; replace files through stable keys when approved originals arrive; record every unresolved contamination or resolution limit.
- **Future files/directories:** future temporary/production asset roots, centralized asset registry, asset extraction/evidence report, section style/config files that own fit/object-position, and visual evidence directories. Component edits are allowed only if required to consume the existing semantic contract, never to branch on temporary provenance.
- **Outputs:** audited 38-crop fidelity matrix; corrected viable renditions; explicit quality/blocker state for 3 layout-only and 3 not-viable records; source/display inspection evidence; replacement records that preserve keys.
- **Validation:** assert source and quality counts; verify every non-null file exists and decodes; verify no not-viable file is fabricated; compare crop dimensions/checksums; inspect alpha; render after decode at 1440; compare matching measurement bounds and overlap contracts.
- **Visual evidence:** source crop, 100% inspection, light/dark alpha previews where applicable, rendered section crop, 50% overlay, absolute diff, and measurement report for each corrected or blocked asset family.
- **Dependencies:** Phase 2 foundation, `P2-T06`, deterministic render, desktop global geometry stability, typography sufficiently stable to avoid false occlusion judgments.
- **Related measurement IDs:** `M-SITE-HEADER-021`; `M-HERO-021`–`M-HERO-024`; `M-ABOUT-021`–`M-ABOUT-023`; `M-PURPOSE-020`–`M-PURPOSE-023`, `M-PURPOSE-026`–`M-PURPOSE-027`; `M-PRODUCTS-020`, `M-PRODUCTS-034`–`M-PRODUCTS-035`; `M-TESTIMONIALS-020`, `M-TESTIMONIALS-022`–`M-TESTIMONIALS-023`; `M-FEATURED-PRODUCT-020`–`M-FEATURED-PRODUCT-026`; `M-FAQ-024`, `M-FAQ-026`–`M-FAQ-027`; `M-FOOTER-022`, `M-FOOTER-024`–`M-FOOTER-025`; `O-001`–`O-003`, `O-005`–`O-007`, `O-009`.
- **Related content IDs:** no asset identity is inferred from copy; consume the content records attached to header brand, hero product, about media, purpose captions, product title, testimonial rating, featured-product claim, FAQ actions, and footer brand/social labels only to validate image/content association and accessible purpose.
- **Related asset keys:** all 38 screenshot-derived keys in the complete map; all 56 keys are count-audited.
- **Related pending IDs:** `P-004`–`P-008`, `P-026`, `P-030`, `P-031`, `P-033`, `P-034`.
- **Related visual-delta categories:** `crop`, `scale`, `position`, `size`, `shadow`, `color`, `decoration`, and `responsive-overflow` where an intrinsic or alpha edge affects layout.
- **Viewports:** primary source-truth correction at 1440; preserve contracts for later checks at 1280, 1024, 768, 390, and 320.
- **Failure/recovery:** checksum mismatch stops work; crop/measurement disagreement invokes `A-001`; alpha or contamination failure restores raw crop and records blocker; insufficient resolution forbids upscaling; a replacement regression restores previous registry target while preserving the key.
- **Regression:** rerun affected section and full-page 1440 capture after every crop, format, fit, object-position, alpha, or source replacement; recheck section bounds, overlaps, and neighboring content.
- **Completion:** every screenshot-derived key has fresh source/display evidence and a truthful state: corrected temporary, approved replacement, layout-only blocker, or not-viable blocker. No layout-only/not-viable record is fidelity-complete, and no temporary crop is described as production-cleared.

## Task P3-T10 — Correct Decoration Placement, Layering, Clipping, and CSS-Native Visuals

- **Purpose:** reproduce decorative imagery and CSS-native visual records at 1440 without allowing local effects to distort measured geometry, semantics, or page width.
- **Inputs:** all 56 manifest rows; 18 CSS-native records; section layering/overlap contracts; design-token samples; stable desktop geometry; future 1440 evidence.
- **Preconditions:** P3-T09 has established truthful image quality/scale states; global section boundaries are stable; section wrappers and `L0`–`L7` layers exist. If Phase 2 implementation remains absent, treat these as future gates.
- **Exact actions:** bind each decoration to one section and layer; tune position/rotation/scale/clipping from measurements; recreate CSS-native dots, surfaces, tabs, pills, tiles, cards, stars, arrows, rules, rings, and strips with live semantic content where required; preserve hard transitions; validate overlaps in ownership crops; remove global overflow repairs; record sampled-token uncertainty; block branded or distinctive artwork from generic approximation.
- **Future files/directories:** section-local styles/components, design-token source, asset registry metadata, evidence reports, and visual-delta records during implementation.
- **Outputs:** 18-record CSS-native fidelity report; section-local decoration/layer map; corrected desktop overlap evidence; explicit blockers for layout-only patterns and unavailable branded art.
- **Validation:** registry count remains 56 with exactly 18 `file: null` CSS-native records; no readable text is rasterized; layer order matches authority; hard transitions remain y=3650 and y=7752 for affected CSS records; document width equals viewport; decoration does not cover content/focus.
- **Visual evidence:** full-page and affected-section renders, layer-isolation captures where useful, overlays/diffs, edge-clipping crops, hard-transition coordinate reports, and no-overflow assertions.
- **Dependencies:** desktop boundary correction, P3-T09, typography/surface token calibration, and section-local stacking contexts.
- **Related measurement IDs:** `M-HERO-026`; `M-ABOUT-025`–`M-ABOUT-026`; `M-PURPOSE-020`, `M-PURPOSE-028`; `M-TICKER-020`; `M-PRODUCTS-020`–`M-PRODUCTS-037`; `M-TESTIMONIALS-021`, `M-TESTIMONIALS-024`–`M-TESTIMONIALS-025`; `M-FAQ-021`–`M-FAQ-026`; `M-FOOTER-020`, `M-FOOTER-025`–`M-FOOTER-026`; all applicable `O-001`–`O-009`.
- **Related content IDs:** live labels associated with Order Now, About Us, What We Bake, testimonial rating/arrows, FAQ actions, and footer remain content-owned and must never be baked into decoration.
- **Related asset keys:** all 18 CSS-native keys plus decorative screenshot-derived keys 3, 6, 8, 12–15, 28–34, 39, 42–44, 51, and 53–55.
- **Related pending IDs:** `P-007`, `P-008`, `P-020`, `P-023`, `P-026`, `P-030`, `P-033`, `P-034`; interaction-only ambiguity stays with the owning workstream.
- **Related visual-delta categories:** `position`, `size`, `color`, `radius`, `shadow`, `decoration`, `interaction-state` for visible CSS controls, and `responsive-overflow`.
- **Viewports:** 1440 source-truth completion first; no narrow-width decision may alter it.
- **Failure/recovery:** if a local fix changes section height/boundary, revert and return to geometry owner; if CSS approximation cannot match distinctive art, retain a blocker rather than overfit; if clipping hides content/focus, revert and correct wrapper ownership; if a decoration creates overflow, identify the exact layer rather than masking globally.
- **Regression:** rerun section boundary, content visibility, overlap, stacking, hard-transition, and full-page-width checks after each decoration/token/layer change.
- **Completion:** every CSS-native and decorative record has correct owner/layer/treatment, desktop visual evidence, and truthful source-quality status; no global absolute decoration, rasterized copy, hidden discrepancy, or false fidelity claim remains.

## Task P3-T24 — Audit Multi-Viewport Assets, Decoration, Loading, and Overflow

- **Purpose:** prove that every asset and decoration behaves deliberately at 1440, 1280, 1024, 768, 390, and 320 without weakening desktop truth, losing informative content, introducing overflow, or changing accepted crops through optimization.
- **Inputs:** completed P3-T09/P3-T10 evidence; responsive section implementation; responsive matrix; all 56 registry records; future deterministic six-width captures; pending and visual-delta ledgers.
- **Preconditions:** 1440 asset/decor geometry is stable; all five derived responsive layouts exist; all images decode deterministically; responsive assumptions are centralized. These are future entry gates because current Phase 2 execution artifacts are absent.
- **Exact actions:** capture all six widths after image decode; audit each key’s presence, intrinsic box, selected source, fit, focal point, scale, clipping, layer, and accessibility role; inspect all edge decorations and collages; assert no horizontal overflow; compare optimized and master renditions; test loading without layout shift; record every hidden/repositioned/clipped item and approval state; rerun desktop after responsive changes.
- **Future files/directories:** responsive styles/components/config, image-delivery metadata, deterministic capture configuration, six-width evidence tree, asset audit report, and visual-delta/responsive finding records.
- **Outputs:** 56-key × 6-viewport treatment/evidence matrix; selected-source report; focal-point and clipping report; no-overflow report; layout-shift/loading report; optimization invariance report; blocker/approval list.
- **Validation:** at each width assert document scroll width does not exceed viewport; all essential images decode and remain represented; no informative image is hidden; section-local clipping contains decoration; no layout-only/not-viable record is marked complete; accepted 1440 crop/scale measurements remain unchanged; source selection is deterministic.
- **Visual evidence:** full-page screenshot at every width; section crops for hero, about, purpose, products, testimonials, featured product, FAQ, and footer; overlays/diffs at 1440; before/after breakpoint evidence for moved/clipped decoration; 100% optimized-source comparisons; overflow and decode logs.
- **Dependencies:** P3-T09, P3-T10, responsive layout tasks for 1280/1024/768/390/320, responsive interaction work, deterministic capture, and stable fonts/content.
- **Related measurement IDs:** all asset-linked desktop IDs and `O-001`–`O-009` are 1440 invariants; derived widths use responsive evidence rather than invented pixel-reference coordinates.
- **Related content IDs:** all image-caption, product, testimonial, FAQ-action, brand, and footer associations must remain intact; no copy may be hidden with decoration.
- **Related asset keys:** all 56 exact manifest keys.
- **Related pending IDs:** `P-004`–`P-008`, `P-019`, `P-020`, `P-023`, `P-026`, `P-030`, `P-031`, `P-033`, `P-034`.
- **Related visual-delta categories:** `crop`, `scale`, `position`, `size`, `color`, `radius`, `shadow`, `decoration`, `interaction-state`, and `responsive-overflow`.
- **Viewports:** 1440, 1280, 1024, 768, 390, and 320 independently.
- **Failure/recovery:** any desktop regression reverts the responsive rule and restores the 1440 contract; overflow identifies the exact owning layer; hidden informative content restores the asset and revises layout; optimization drift restores the prior source; unapproved omission becomes `Awaiting Approval`, not complete.
- **Regression:** after every breakpoint, source-set, lazy-loading, clipping, or omission change, rerun all six widths, asset decode, scroll-width, section ownership, image/content association, and 1440 measurement checks.
- **Completion:** all 336 key/viewport cells have an explicit treatment and evidence state; no essential content is lost; no unintended overflow exists; every omission is approved; every optimized rendition is visually invariant; every unresolved source limitation remains blocked or pending rather than falsely accepted.

## Six-Viewport Evidence Contract

| Width | Asset/decoration acceptance focus | Required evidence |
| ---: | --- | --- |
| 1440 | Exact source-truth crop, scale, subject bounds, overlap, layer, hard transitions, and page width. | Full page; affected section crops; reference/render/overlay/diff; measurement report; decoded-source report. |
| 1280 | Preserve desktop hierarchy; bounded scaling without focal drift or decoration overflow. | Full page; hero/products/feature/footer crops; source selection; overflow assertion. |
| 1024 | Selective editorial reflow; local reposition/clip; compact-header logo integrity. | Full page; all decorated section crops; content-obscuration and focus-outline check. |
| 768 | Reduced columns; contiguous image-caption groups; deliberate edge-art treatment. | Full page; about/purpose/products/feature/FAQ evidence; scroll-width report. |
| 390 | One-column narrative with approved local exceptions; no hidden informative imagery. | Full page; every retained/repositioned/clipped/hidden decoration listed with `P-020`/`P-030` state. |
| 320 | Narrow stress test; no upscaling, squeeze, horizontal overflow, or clipped essential content. | Full page; source/focal report; overflow and minimum-control/focus visibility evidence. |

Responsive evidence is not a pixel comparison to an unseen source. It proves preserved hierarchy, stable focal points, intentional clipping, section-local decoration, readable/usable content, and reversible assumptions. Only the 1440 state is compared directly to `Webpage.png`.

## Visual-Delta Recording Contract

Future asset/decor discrepancies use stable `V-###` records and include viewport, section, category, asset key, measurement/overlap IDs, pending IDs, reference/current evidence, expected/observed subject and box geometry, signed deltas, suspected cause, correction, before/after evidence, and regression result.

Applicable canonical categories are `crop`, `scale`, `position`, `size`, `color`, `radius`, `shadow`, `decoration`, `interaction-state`, and `responsive-overflow`. Asset sharpness, alpha, contamination, source availability, and optimization are recorded as suspected cause/evidence details under the nearest canonical category rather than silently creating incompatible category names.

No delta closes from an aggregate score. A fresh render is mandatory. `layout-only`, `not-viable`, missing-original, licensing, and unapproved-icon limitations remain `Blocked` or `Awaiting Approval` unless authoritative replacement/approval evidence exists.

## Pending-ID Disposition

| Pending | Phase 3 asset/decor disposition |
| --- | --- |
| `P-004` | Reversible logo/badge placeholders permit geometry; approved originals are required for final brand-asset fidelity. |
| `P-005` | Temporary food/packshot crops permit measured comparison; missing production sources remain blockers to final quality. |
| `P-006` | Temporary illustration crops permit layout; original transparent/vector artwork remains required. |
| `P-007` | CSS only for simple non-branded marks; distinctive patterns/ingredients remain crop/replacement review items. |
| `P-008` | Applies to all 38 screenshot-derived records; no Phase 3 action resolves rights. |
| `P-019` | Feature/editorial collage transformations are reversible responsive assumptions awaiting owner approval. |
| `P-020` | Reposition/scale/clip first; every omission requires owner approval and confirmed decorative role. |
| `P-023` | Sampled surfaces/curves/radii/shadows remain provisional and overlay-validated. |
| `P-026` | Preserve marks visually without inferring certification or meaning. |
| `P-030` | Provisional informative/decorative classification remains reviewable; omission and alt policy cannot be finalized silently. |
| `P-031` | Unclear purpose-product identities remain provisional; asset appearance cannot resolve copy. |
| `P-033` | Optimization/format policy is deferred; preserve masters and accepted crop invariance. |
| `P-034` | Generic symbols may be CSS/native; branded platform marks require approved assets. |

## Assumptions

- A future Phase 2 implementation will provide a centralized 56-key registry and temporary asset root while preserving the Phase 1 manifest keys.
- The registry, not component branches, will distinguish temporary, production, CSS-native, layout-only, and blocked records.
- PNG remains the candidate for alpha-bearing temporary visuals and high-quality WebP for opaque editorial crops; final delivery policy remains `P-033`.
- Responsive asset behavior derives from the existing canonical DOM and responsive matrix; it does not alter 1440 geometry.
- Decorative omission is never automatic, even where the still image suggests a non-informative role.
- Layout-only composites may remain visible for geometry review but are always visibly marked non-final in evidence.

## Dependencies

- Phase 2 must first produce the runtime, source tree, 56-key asset registry, extracted viable crops, CSS-native implementations, and deterministic baseline evidence.
- Desktop boundary and section geometry work must stabilize before image placement and decoration tuning.
- Typography must be stable enough to distinguish media overlap from font/wrap drift.
- Responsive section layouts must exist before P3-T24 can validate all six widths.
- Interaction/accessibility ownership must confirm contextual labels without changing manifest identity.
- Visual-validation ownership must provide deterministic capture, overlays, diffs, measurement reports, and ledger workflow.

## Conflicts Requiring Lead Awareness

1. **Current evidence versus future gates:** Phase 2 execution artifacts are absent. This plan cannot claim an extracted crop, registry key, render, overlay, diff, optimization result, or viewport behavior currently passes.
2. **Crop versus display bounds:** manifest and measurement rectangles intentionally differ in places; `A-001` resolves authority by purpose.
3. **Clean-count interpretation:** 27 clean records include all 18 CSS-native records; only 9 screenshot-derived records are clean.
4. **Not-viable filenames:** manifest identity may include a semantic filename, but no misleading runtime screenshot file should be produced for the three not-viable records.
5. **Duplicate visual identities:** badge and vegetarian-mark variants remain distinct keys until approved masters prove safe reuse.
6. **Asset sharpness versus pixel parity:** screenshot contamination may make a temporary crop resemble the reference while remaining unsuitable for production; reference parity and production readiness are separate states.

No authority conflict was found that changes the required 56 total, 38/18 source split, or 27/23/3/3 quality split.

## Blockers

- **Current execution blocker:** no Phase 2 implementation artifacts exist, so P3-T09, P3-T10, and P3-T24 cannot execute yet. This does not block completion of this planning workstream.
- **Final-fidelity blockers:** three layout-only records, three not-viable records, missing approved logos/packshots/illustrations/decorations/icons, screenshot-use rights, and unresolved format/alt/omission approvals.
- **Responsive approval blockers:** any hidden decoration, uncertain collage transformation, or inferred image-purpose change remains pending under `P-019`, `P-020`, and `P-030`.

## Workstream Acceptance Evidence

The lead may validate this planning workstream when it confirms:

- Exactly three future tasks are proposed: `P3-T09`, `P3-T10`, and `P3-T24`.
- All 56 exact manifest keys appear once in the treatment map.
- The 38 screenshot-derived / 18 CSS-native split and 27 clean / 23 usable-temporary / 3 layout-only / 3 not-viable split are preserved explicitly.
- Every record has a desktop fidelity contract, responsive treatment, and measurement/pending linkage.
- Crop, scale, focal point, alpha, contamination, sharpness, semantic replacement, responsive delivery, decoration, layering, clipping, overflow, loading, and optimization have decision-complete rules.
- 1440 source-truth validation is distinct from 1280/1024/768/390/320 derived-layout validation.
- The plan requires 336 key/viewport evidence states without pretending those states currently exist.
- No layout-only or not-viable record can be marked fidelity-complete.
- Every screenshot-derived record remains temporary under `P-008`.
- Every omission requires `P-020` and confirmed decorative purpose under `P-030`.
- No implementation, package, asset, pending-ledger, visual-delta-ledger, master Phase 3, ledger, or other workstream file was changed.
