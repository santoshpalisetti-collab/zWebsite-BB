# Phase 2 Asset Extraction Workstream

## Workstream Contract

- Workstream: `P2-W03`; proposed implementation task: `P2-T06`.
- Objective: create deterministic temporary assets and a stable runtime asset registry for every one of the 56 Phase 1 manifest records without changing layout contracts or treating screenshot crops as production-cleared assets.
- Authority order: `Webpage.png` is visual truth; `docs/asset-manifest.md` controls crop envelopes, filenames, formats, alpha, fit, object position, quality, contamination, replacement status, and alt policy; `docs/reference-measurements.md` controls rendered coordinates and dimensions; `docs/pending.md` controls uncertainty.
- Inventory invariant: 56 records = 38 `reference-crop` records + 18 `css` records; quality = 27 `clean` + 23 `usable-temporary` + 3 `layout-only` + 3 `not-viable`.
- Every screenshot-derived output is temporary under `P-008`. No crop is evidence of copyright clearance or production approval.
- This document is planning-only. It does not authorize extraction, package installation, application scaffolding, or changes to the Phase 1 manifest.

## Future Directory and Registry Contract

Phase 2 execution creates only the directories needed by the chosen Vite structure:

```text
src/
  assets/
    temporary/
      brand/
      hero/
      about/
      purpose/
      products/
      testimonials/
      featured-product/
      faq/
      footer/
    asset-registry.js
```

- `src/assets/temporary/` makes temporary provenance explicit and keeps replacement scope auditable.
- `asset-registry.js` exports one lookup keyed by the exact manifest key. Components resolve assets by key and never embed filenames or crop coordinates.
- A registry entry carries `key`, imported file or `null`, `sourceKind`, `quality`, `fit`, `objectPosition`, `altPolicy`, temporary status, and related pending IDs. Crop coordinates remain planning/build evidence and are not used for rendered placement.
- CSS-native records receive registry metadata but no image file. Their visual realization belongs to tokens/components and must retain the exact manifest key in implementation traceability.
- Semantic filenames from the Phase 1 manifest are immutable temporary contracts. No hashes, coordinates, ordinal-only names, or generic names such as `image-1.png` are allowed in source-controlled asset names.

## Extraction and Export Method

During future execution, the implementer must use a deterministic image tool already available locally or an explicitly approved minimal tool. The conceptual command sequence for each `reference-crop` is:

1. Verify `Webpage.png` is 1440 × 7820 and SHA-256 is `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.
2. Read the manifest crop `{x,y,w,h}` and verify `x >= 0`, `y >= 0`, `x+w <= 1440`, and `y+h <= 7820`.
3. Crop from the original image at 100% source scale with no resampling, color conversion, sharpening, or auto-trim.
4. For opaque rectangular photos, export lossless/high-quality WebP using the manifest filename. For alpha-required marks, packshots, illustrations, ingredient beds, icons, and edge decorations, export PNG with preserved RGBA.
5. If background removal is required, preserve an untouched raw crop outside the runtime asset directory until the cleaned temporary output passes review. Never erase intended contact shadows, clipped edges, rotations, or overlap silhouettes.
6. Record tool/version, source checksum, crop rectangle, output dimensions, output checksum, alpha state, and inspection result in the P2-T06 evidence log.
7. Do not upscale. A crop that is too small or contaminated remains temporary, layout-only, or blocked according to its manifest quality.

PNG alpha validation must inspect edge halos over both light and dark checkerboards. WebP validation must ensure the encoded crop retains exact aspect ratio, no visible chroma shift, no unintended sharpening, and no crop drift. Format policy remains provisional under `P-033`.

## Contamination Policy

- `clean`: export at the declared crop when the 100% inspection confirms the subject or rectangular composition is intact. “Clean” does not remove `P-008` temporary status.
- `usable-temporary`: export only after documenting every declared contaminant. Retain intended shadows and inseparable overlap where required for parity; remove background only when a clean edge can be demonstrated. Any visible halo, missing silhouette, or accidental neighboring content becomes a visual delta.
- `layout-only`: retain the full rectangular composite solely as a geometry/reference placeholder. Do not claim subject isolation or fidelity completion. Create a blocker for production replacement while allowing structural rendering.
- `not-viable`: do not export or register the screenshot crop as a fidelity-ready runtime image. Register a blocked replacement contract or keep the visual represented by its owning composite. Only an approved original can close the blocker.
- Text, CTA labels, product labels, and other readable copy must never be flattened into an extracted image.

## Complete 56-Record Treatment Map

The `Action` column is the future P2-T06 treatment. `Temp` means screenshot-derived and governed by `P-008`; `CSS` means no exported file.

| # | Manifest key | Kind | Quality | Stable file | Action and acceptance note |
| ---: | --- | --- | --- | --- | --- |
| 1 | `brand.logo.header` | Temp | usable-temporary | `brand/brand-logo-header.png` | Crop RGBA; preserve lettering and scale; flag white-background contamination; replace under `P-004`. |
| 2 | `hero.jar.nut-seed-choco` | Temp | usable-temporary | `hero/hero-nut-seed-choco-jar.png` | Mask only after 100% edge review; retain lid, jar shadow, and full visible silhouette. |
| 3 | `hero.nuts.foreground` | Temp | usable-temporary | `hero/hero-mixed-nuts-foreground.png` | Keep one inseparable foreground bed; preserve clipping and contact shadow. |
| 4 | `hero.mark.vegetarian` | Temp | clean | `hero/hero-vegetarian-mark.png` | Crop without inferred certification semantics; replacement required under `P-026`. |
| 5 | `hero.cta.dot` | CSS | clean | — | Render as CSS circle; no asset export. |
| 6 | `about.badge.round` | Temp | usable-temporary | `about/brand-badge-round.png` | Preserve ring and linework; do not deduplicate with feature rendition until approved master exists. |
| 7 | `about.granola.packaging-bowl` | Temp | layout-only | `about/about-granola-packaging-bowl.webp` | Export opaque rectangular composite only; retain package, bowl, scatter, card background, and shadow together. |
| 8 | `about.granola.scatter` | Temp | not-viable | — | Do not export; represent through record 7 composite until an original replacement exists. |
| 9 | `about.attribute.badges` | Temp | usable-temporary | `about/about-attribute-badges.png` | Keep ten badges as one temporary RGBA sheet; meaning and alt policy remain pending. |
| 10 | `about.edge-order-tab` | CSS | clean | — | CSS geometry plus live text; no rasterization. |
| 11 | `about.cta-dot` | CSS | clean | — | Render as CSS circle; no asset export. |
| 12 | `purpose.illustration.eater.left` | Temp | usable-temporary | `purpose/purpose-baker-eating-left.png` | Preserve fine linework; reject halos at intended display scale. |
| 13 | `purpose.mark.green-loop` | Temp | usable-temporary | `purpose/purpose-green-loop-mark.png` | Preserve unknown mark exactly; do not assign meaning. |
| 14 | `purpose.illustration.baker-scale.right` | Temp | usable-temporary | `purpose/purpose-baker-scale-right.png` | Keep baker and scale as one composition. |
| 15 | `purpose.heading.underline` | CSS | clean | — | Recreate as CSS/native vector-capable decoration and overlay-validate; no image export. |
| 16 | `purpose.bread` | Temp | clean | `purpose/purpose-bread.webp` | Export exact opaque crop; preserve baked-in contact shadow. |
| 17 | `purpose.granola` | Temp | clean | `purpose/purpose-granola.webp` | Export exact opaque editorial crop. |
| 18 | `purpose.mark.vegetarian` | Temp | clean | `purpose/purpose-vegetarian-mark.png` | Keep section-specific key/file until approved shared source is proven. |
| 19 | `purpose.brownie` | Temp | clean | `purpose/purpose-brownie.webp` | Export exact opaque editorial crop. |
| 20 | `purpose.blondie.left` | Temp | clean | `purpose/purpose-blondie-left.webp` | Export exact crop; identity and alt remain pending `P-031`. |
| 21 | `purpose.brownie.right` | Temp | clean | `purpose/purpose-brownie-right.webp` | Export exact crop; identity and alt remain pending `P-031`. |
| 22 | `purpose.cookie` | Temp | clean | `purpose/purpose-cookie.webp` | Export exact opaque editorial crop. |
| 23 | `purpose.biscotti` | Temp | clean | `purpose/purpose-biscotti.webp` | Export without upscaling; record source-size limitation. |
| 24 | `purpose.cta-dot` | CSS | clean | — | Render as CSS circle; no asset export. |
| 25 | `brand-ticker.surface` | CSS | clean | — | Render sampled gold surface; no image export. |
| 26 | `products.heading.tabs` | CSS | clean | — | Render three rotated capsules with live text. |
| 27 | `products.tile.grid` | CSS | clean | — | Render exactly 11 tiles in measured 4–3–4 arrangement; this is one CSS manifest record, not 11 image assets. |
| 28 | `products.tile.wheat-glyph` | Temp | usable-temporary | `products/products-wheat-glyph.png` | Crop temporary glyph; replace with approved icon only after `P-034` review. |
| 29 | `products.oats.edge` | Temp | usable-temporary | `products/products-oats-edge.png` | Preserve left-canvas clipping, loose flakes, overlap silhouette, and shadows in one RGBA asset. |
| 30 | `products.red-grain.edge` | Temp | usable-temporary | `products/products-red-grain-edge.png` | Preserve right-canvas clipping, scattered grains, pile silhouette, and shadows in one RGBA asset. |
| 31 | `products.cta-dot` | CSS | clean | — | Render as CSS circle; no asset export. |
| 32 | `testimonials.botanical.pattern` | Temp | layout-only | `testimonials/testimonial-botanical-pattern.png` | Export whole-field guide only; never claim pattern isolation or final fidelity. |
| 33 | `testimonials.brownie.left` | Temp | usable-temporary | `testimonials/testimonial-brownie-left.png` | Preserve rotation, card overlap edge, clipping, and shadow; inspect alpha cleanup. |
| 34 | `testimonials.brownie.right` | Temp | usable-temporary | `testimonials/testimonial-brownie-right.png` | Preserve rotation, card overlap edge, clipping, and shadow; inspect alpha cleanup. |
| 35 | `testimonials.card` | CSS | clean | — | Render panel, radius, and shadow in CSS. |
| 36 | `testimonials.stars` | CSS | clean | — | Render generic stars accessibly; expose rating text. |
| 37 | `testimonials.arrow.previous` | CSS | clean | — | Render semantic button and generic chevron; no raster icon. |
| 38 | `testimonials.arrow.next` | CSS | clean | — | Render semantic button and generic chevron; no raster icon. |
| 39 | `featured-product.badge.round` | Temp | usable-temporary | `featured-product/feature-brand-badge-round.png` | Preserve section-specific rendition; replacement may later derive from shared approved master. |
| 40 | `featured-product.jar.real-butter` | Temp | usable-temporary | `featured-product/feature-real-butter-jar.png` | Preserve tilt, full silhouette, lower overlap boundary, and shadow. |
| 41 | `featured-product.jar.nut-seed-choco` | Temp | usable-temporary | `featured-product/feature-nut-seed-choco-jar.png` | Preserve upright rendition, upper overlap boundary, and shadow. |
| 42 | `featured-product.nuts.foreground` | Temp | usable-temporary | `featured-product/feature-mixed-nuts-foreground.png` | Keep one inseparable foreground bed; retain contact shadow. |
| 43 | `featured-product.baker.left` | Temp | usable-temporary | `featured-product/feature-baker-left.png` | Preserve linework and section-local overlaps; reject background halos. |
| 44 | `featured-product.baker.right` | Temp | usable-temporary | `featured-product/feature-baker-right.png` | Preserve linework and section-local overlaps; reject background halos. |
| 45 | `faq.heading.underline` | CSS | clean | — | Render measured navy rule; no asset export. |
| 46 | `faq.row.rules` | CSS | clean | — | Render semantic row separators; no asset export. |
| 47 | `faq.label.dot` | CSS | clean | — | Render as CSS circle; no asset export. |
| 48 | `faq.community.whatsapp-icon` | Temp | usable-temporary | `faq/faq-whatsapp-icon.png` | Temporary branded crop only; replace with approved icon under `P-034`. |
| 49 | `faq.social.instagram-icon` | Temp | usable-temporary | `faq/faq-instagram-icon.png` | Temporary branded crop only; platform and destination remain unconfirmed. |
| 50 | `faq.order.cta-rings` | CSS | clean | — | Render concentric line-art rings in CSS/native vector-capable markup. |
| 51 | `faq.baker.whisk` | Temp | usable-temporary | `faq/faq-baker-whisk-right.png` | Preserve fine linework, bottom clipping, and footer-boundary overlap. |
| 52 | `footer.logo.inverse` | Temp | usable-temporary | `footer/brand-logo-footer.png` | Preserve inverse treatment; replace with approved vector/transparent logo. |
| 53 | `footer.botanical.pattern` | Temp | layout-only | `footer/footer-botanical-pattern.png` | Export full footer field as placement guide only; text/logo occlusion prevents pattern isolation. |
| 54 | `footer.social.instagram-icon` | Temp | not-viable | — | Do not export screenshot crop; block on approved platform icon. |
| 55 | `footer.social.facebook-icon` | Temp | not-viable | — | Do not export screenshot crop; block on confirmed platform and approved icon. |
| 56 | `footer.closing-strip` | CSS | clean | — | Render exact closing surface transition; no asset export. |

## P2-T06 — Extract and Register Temporary Assets

### Purpose

Materialize the Phase 1 asset contracts into deterministic temporary files and a key-based registry while preserving provenance, replacement safety, accessibility semantics, and pixel-comparison usefulness.

### Inputs and Preconditions

- Inputs: `Webpage.png`, all 56 rows in `docs/asset-manifest.md`, matching geometry in `docs/reference-measurements.md`, `docs/design-tokens.md`, `docs/component-architecture.md`, and `docs/pending.md`.
- Depends on the P2 foundation task establishing the actual Vite source root, module convention, and permitted local image tool.
- Requires source checksum and dimensions to match the Phase 1 baseline before any crop is generated.
- Requires registry schema and destination directories to be reviewed before components reference keys.

### Ordered Actions

1. Create the temporary asset directory tree and key-based registry contract.
2. Import all 56 manifest keys into the registry inventory: 38 screenshot-derived and 18 CSS-native; fail if counts, key uniqueness, or quality totals differ from Phase 1.
3. Validate every crop rectangle against the source dimensions and record the source checksum.
4. Export the nine clean screenshot crops first to validate tooling, color, format, and checksum logging.
5. Export usable-temporary crops section by section, documenting contaminants and alpha decisions before registration.
6. Export the three layout-only rectangular guides with explicit non-fidelity metadata.
7. Register the three not-viable records as blockers with no runtime screenshot file; use only an owning composite or approved replacement.
8. Register all 18 CSS-native records with `file: null` and implementation ownership; do not create blank image files.
9. Run 100% source-scale and intended display-scale inspections for every exported asset.
10. Validate every component-facing key, filename, alt policy, fit, object position, quality, pending ID, and temporary flag against the manifest.
11. Produce extraction evidence and open visual deltas/blockers for every failed crop; never silently alter crop bounds or quality.

### Outputs

- Stable temporary asset files for viable `reference-crop` records.
- A runtime asset registry containing exactly 56 unique keys.
- Extraction evidence containing source/output checksums, dimensions, crop rectangles, tool version, alpha state, contamination review, and validation outcome.
- Explicit blocker records for all not-viable and failed layout-only/usable-temporary outputs.

### Validation and Acceptance Evidence

- Automated/static count check proves 56 registry keys, 38 screenshot-derived treatments, 18 CSS-native treatments, and the unchanged 27/23/3/3 quality split.
- Every non-null filename is unique, semantic, and located in its section directory; every CSS-native and not-viable entry has no fabricated file.
- Every crop rectangle is in bounds and the output pixel dimensions equal the manifest crop dimensions before any permitted encoding transformation.
- 100% inspection records crop completeness, contamination, edge quality, alpha correctness, text exclusion, and color preservation.
- Display-scale comparison uses geometry-owned width, height, fit, object position, anchor, clipping, and layer; passing extraction does not imply passing placement.
- Overlay/diff evidence verifies crop, scale, silhouette, and overlap at 1440 CSS pixels. Material mismatch enters the visual-delta ledger and cannot be waived by aggregate similarity.
- Acceptance requires all 56 records to have one deterministic treatment and evidence state. It does not require production originals or allow `layout-only`/`not-viable` records to be called fidelity-complete.

### Failure and Recovery

- Source checksum/dimensions mismatch: stop all extraction and restore the authoritative `Webpage.png` before retrying.
- Unsupported or inconsistent image tool: stop before generating mixed outputs; select one approved deterministic tool and rerun the full extraction batch.
- Crop bounds conflict: do not edit geometry or manifest silently; record reconciliation, with manifest controlling extraction and geometry controlling display.
- Alpha halo, lost shadow, clipped subject, contamination, or unreadable embedded text: retain the raw crop, mark validation failed, open a delta/blocker, and retry non-destructively or await an original.
- `layout-only` cannot support structural comparison: mark blocked and use the reference rectangle as placement evidence without claiming visual completion.
- `not-viable` source unavailable: keep the key and blocker, render no misleading approximation, and await an approved original.
- Production asset arrives: follow the replacement procedure below; never change consuming component keys.

## Production Replacement Procedure

1. Confirm source rights, identity, and approval; associate the replacement with `P-004`, `P-005`, `P-006`, `P-007`, `P-008`, `P-026`, or `P-034` as applicable.
2. Preserve the existing manifest key, semantic role, component ownership, fit, object position, anchor, layer, and visible aspect contract.
3. Store the approved master separately from temporary crops; generate the runtime rendition without changing component code.
4. If format changes, update only registry/file metadata after validating the `P-033` optimization policy.
5. Compare the replacement at 100% and at the measured 1440 display rectangle. Record crop, scale, color, shadow, alpha, and overlap deltas.
6. Update alt text only after purpose review under `P-030`; production replacement does not automatically change decorative/informative classification.
7. Remove a temporary file only after all consumers resolve the approved replacement by the same key and fresh overlay/diff evidence passes.

## Accessibility and Loading Policy

- `informative`: render the manifest alt text when confirmed; provisional descriptions remain reviewable under `P-030`. Logos use the brand name, product/editorial images describe visible subject, and branded control icons retain semantic control labels.
- `decorative`: use empty `alt` on rendered `<img>` elements and exclude redundant CSS decoration from the accessibility tree.
- `pending`: do not invent meaning. Use context-provided accessible text where the owning component already names the content; otherwise require `P-026`/`P-030` resolution before production sign-off.
- CSS-native informative controls must be real semantic controls with accessible names; the registry key is traceability metadata, not an accessibility substitute.
- Load the header logo and above-the-fold hero packshot/nut bed eagerly at their intrinsic dimensions; preload only if capture evidence shows it is necessary for deterministic first paint.
- Load below-fold editorial, decorative, testimonial, feature, FAQ, and footer images lazily in production. Deterministic screenshot mode must wait for all registered images and fonts to decode before capture, without changing visual layout.
- Always provide intrinsic width/height or a measured aspect-ratio box to prevent layout shift. Loading priority must not alter stacking, clipping, or section heights.

## Pending IDs

- Core asset blockers: `P-004`, `P-005`, `P-006`, `P-007`, `P-008`.
- Meaning and accessibility: `P-026`, `P-030`, `P-031`, `P-034`.
- Format and delivery: `P-033`.
- Asset-backed destinations/behavior referenced by records: `P-009`, `P-011`, `P-012`, `P-014`, `P-016`, `P-017`, `P-023`, `P-024`, `P-025`, `P-032`.
- No pending item is resolved by this workstream. `P-008` applies to all 38 screenshot-derived records without exception.

## Assumptions, Dependencies, and Conflicts

### Assumptions

- The future Vite scaffold uses `src/`; if the foundation workstream selects a different source root, preserve this directory taxonomy beneath that root.
- Manifest filenames remain stable even when an approved production source later uses a different master format; registry indirection prevents component churn.
- Lossless/high-quality WebP is suitable for opaque rectangular editorial crops, while PNG is required for alpha-bearing temporary assets; final policy remains open under `P-033`.
- The 18 CSS-native records require implementation traceability but no files.
- The product grid remains exactly 11 CSS tiles in the measured 4–3–4 arrangement; it must not generate 11 image records.

### Dependencies

- Foundation/tooling must establish source root, module format, package scripts, and deterministic image tooling before P2-T06 executes.
- Section reconstruction must consume manifest keys and geometry IDs, never raw filenames or crop coordinates.
- Content/interaction planning must finalize contextual accessible names without overriding manifest alt-policy uncertainty.
- Desktop validation must capture only after all registered images decode and must compare display placement against geometry.
- Integration QA must audit key counts, missing files, duplicate filenames, unresolved blockers, and temporary provenance.

### Conflicts for Lead Reconciliation

- `A-001` remains active: manifest crop rectangles control extraction; matching measurement records control rendered placement. Differences are intentional unless source inspection proves an error.
- The requested quality split counts all 56 records, including 18 CSS-native clean records. Therefore only nine screenshot-derived records are `clean`; implementation checks must not misread “27 clean” as 27 exported clean crops.
- Three `not-viable` manifest rows have semantic filenames in Phase 1 but must not produce misleading runtime screenshot files. The registry should retain keys with no file and an explicit blocker.
- Two badge renditions and two vegetarian-mark renditions remain separate keys/files until approved originals prove safe deduplication.

## Workstream Completion Evidence

This planning workstream is acceptable when the lead verifies:

- All 56 exact manifest keys appear once in the treatment map.
- The 38/18 source split and 27/23/3/3 quality split are preserved.
- `P2-T06` has ordered actions, inputs, dependencies, outputs, validation, visual evidence, failure recovery, and completion criteria.
- Geometry is explicitly authoritative for display and the manifest for extraction.
- Every screenshot crop remains temporary under `P-008`.
- The three layout-only and three not-viable records cannot be mistaken for fidelity-complete assets.
- Semantic naming, formats, alpha, contamination, 100% review, display-scale review, replacement, alt/decorative policy, loading order, and blocker handling are decision-complete.
- No asset was extracted and no application or configuration file was created during planning.
