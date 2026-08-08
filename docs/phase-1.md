# Phase 1 — Reference Decomposition & Foundation

## Objective

Translate `Webpage.png` into a measured, traceable reconstruction specification that Phase 2 can implement without inventing layout, asset, content, interaction, or validation policy.

Phase 1 is documentation and reference-analysis work only. It does not initialize npm, install dependencies, scaffold Vite, create application source files, or begin frontend implementation. The desktop screenshot at 1440 × 7820 pixels is the primary source of truth; all inferred behavior and unresolved production inputs remain explicitly linked to `docs/pending.md`.

## Entry Criteria

- `Webpage.png` exists at the project root and verifies as a 1440 × 7820 RGBA PNG.
- `docs/plan.md` remains the architectural source for the four-phase workflow.
- `docs/pending.md` remains the authoritative unresolved-decision ledger.
- The Git worktree is inspected before Phase 1 work so existing user files and changes are preserved.
- No application scaffold, package manifest, dependency directory, or implementation source exists before this phase.
- Reference analysis is performed against the original-resolution image, not a rescaled preview.

Phase 1 may proceed with open pending items when its assumption is reversible and documented. It must stop at the Phase 2 gate if a missing input prevents deterministic geometry, asset identity, or content ownership from being specified.

## Reference Measurements

### Measurement conventions

- Use screenshot coordinates with origin `(0, 0)` at the top-left corner.
- Express rectangles as `x, y, width, height` in source pixels.
- Treat horizontal ranges as left-inclusive/right-exclusive and vertical ranges as top-inclusive/bottom-exclusive; therefore the complete canvas is `0, 0, 1440, 7820`.
- Record every measurement with one of four evidence classes:
  - `Measured`: derived directly from pixel inspection or edge/color analysis.
  - `Observed`: visually unambiguous but not yet edge-sampled to a final pixel.
  - `Inferred`: behavior or ownership interpreted from composition.
  - `Assumed`: temporary choice governed by one or more `P-###` entries.
- Store measured coordinates as integers. Store uncertain boundaries as a target coordinate plus tolerance, for example `y=925 ± 8 px`.
- Re-measure against `Webpage.png` whenever a later crop or overlay contradicts this baseline; do not silently adjust the baseline to match implementation output.

### Canvas and hard transitions

The following full-width transitions are measured facts from the original image:

| Boundary | Y coordinate | Transition | Ownership |
| --- | ---: | --- | --- |
| Canvas top | 0 | Start of muted-gold announcement bar | Announcement |
| Announcement bottom | 60 | Muted gold to white | Header/navigation |
| Story navy band start | 1176 | White to dark navy | Brand story |
| Story navy band end | 1709 | Dark navy to white | Purpose/editorial |
| Purpose/editorial end | 3650 | White to muted gold | Brand ticker |
| Brand ticker end | 3711 | Muted gold to pale peach | Products onward |
| Footer start | 7414 | Pale peach to dark navy | Footer |
| Footer bottom strip | 7752 | Dark navy to muted gold | Footer closing strip |
| Canvas bottom | 7820 | End of reference | Document end |

Expected sampled core colors, subject to final token sampling under `P-023`, are:

| Role | Reference RGB | Reference hex | Evidence |
| --- | --- | --- | --- |
| White section surface | `255, 255, 255` | `#FFFFFF` | Measured |
| Pale peach surface | `240, 227, 214` | `#F0E3D6` | Measured |
| Dark navy surface | `52, 71, 104` | `#344768` | Measured |
| Muted gold surface | `181, 158, 111` | `#B59E6F` | Measured |

These values establish comparison anchors, not final production tokens. Anti-aliasing, overlays, and local artwork introduce nearby variants that must not be promoted into separate tokens without repeated evidence.

### Provisional content boundaries

The screenshot has shared backgrounds and intentional overlaps, so some content boundaries are composition ownership boundaries rather than full-width color changes. Phase 1 must refine the following provisional targets with section crops and edge inspection before handing them to Phase 2:

| Region | Provisional Y range | Height | Evidence | Boundary rule |
| --- | ---: | ---: | --- | --- |
| Announcement | `0–60` | 60 | Measured | Full-width gold band |
| Primary navigation | `60–176` | 116 | Observed | White header ending before hero display lettering dominates |
| Hero | `176–925` | 749 | Observed | Includes display lettering, hero jar/nuts, support line, and primary CTA |
| Brand story | `925–1709` | 784 | Inferred | Includes white icon/product lead-in and navy lower band; overlap belongs here |
| Purpose/editorial story | `1709–3650` | 1941 | Measured outer bounds | Includes purpose title lockup, large food collage, copy, captions, and lower CTA |
| Brand ticker | `3650–3711` | 61 | Measured | Full-width gold separator |
| Product grid | `3711–5145` | 1434 | Observed | Includes heading, 3-row rounded grid, edge ingredients, statement, and CTA |
| Testimonial | `5145–5790` | 645 | Inferred | White testimonial card and brownie fragments over shared peach/botanical field |
| Nut-butter feature | `5790–6600` | 810 | Inferred | Stacked jars, nut bed, badge, bakers, and product claim |
| FAQ/community | `6600–7414` | 814 | Inferred | FAQ heading/list, community/social/CTA controls, and whisking baker |
| Footer | `7414–7820` | 406 | Measured outer bounds | Navy information area plus gold closing strip |

The provisional boundaries are not final acceptance coordinates. Task `P1-T03` must replace each provisional value with a measured target or explicitly retain a tolerance and rationale.

### Required measurement sheet

Phase 1 must produce a measurement sheet within this document or a future planning-only table referenced by it. Each row uses this schema:

| Field | Required content |
| --- | --- |
| `measurement_id` | Stable ID in the form `M-SECTION-###` |
| `section_id` | Canonical section identifier |
| `element` | Human-readable visual element |
| `evidence_class` | `Measured`, `Observed`, `Inferred`, or `Assumed` |
| `x`, `y`, `width`, `height` | Source-pixel rectangle; use `null` only when genuinely non-rectangular |
| `anchor` | Canvas, section, container, or sibling used for positioning |
| `alignment` | Left, center, right, baseline, edge overlap, or free decoration |
| `tolerance_px` | Allowed measurement uncertainty before implementation comparison |
| `layer_id` | Visual layer from the layer model |
| `notes` | Crop, clipping, overlap, text-wrap, or uncertainty details |
| `pending_ids` | Related `P-###` IDs, or `none` |

At minimum, the measurement sheet must include every section boundary, primary content container, major headline block, dominant image rectangle, CTA rectangle, editorial image tile, product-grid envelope and tile dimensions, testimonial card, feature stack, FAQ list envelope, and footer content columns.

## Section Decomposition

Use the following canonical section IDs, DOM ownership, and planned Phase 2 component names. Names are stable unless a recorded decision changes them.

| Section ID | Planned component | Visual/content responsibility | Key layers and overlaps |
| --- | --- | --- | --- |
| `announcement` | `AnnouncementBar` | Top message and any actionable ordering text | Flat gold surface; compact sans-serif copy |
| `site-header` | `SiteHeader` | Logo, primary navigation, header Order Now link | White surface; centered logo; left/right nav groups |
| `hero` | `HeroSection` | Display headline, nut-butter jar, foreground nuts, vegetarian mark, support text, primary CTA | Low-contrast type behind product; packshot and nuts above type |
| `about` | `BrandStorySection` | Granola/package image, icon badge row, belief statement, edge Order Now label, About Us control | White upper zone crossing into navy lower zone; card and text overlap transition |
| `purpose` | `PurposeSection` | Purpose title art, illustrated figures, editorial food collage, principles copy, captions, CTA | White editorial canvas; asymmetrical media tiles and vertical annotations |
| `brand-ticker` | `BrandTicker` | Single-line brand statement separator | Gold full-width strip; clipped or continuous text treatment to match reference |
| `products` | `ProductsSection` | “What We Bake” lockup, 11 rounded product tiles, edge ingredients, statement, CTA | Peach canvas; measured staggered 4–3–4 desktop grid; oats and red-grain edge photography |
| `testimonials` | `TestimonialsSection` | Testimonial card, quote, rating, attribution, arrows, brownie fragments | White rounded card over peach botanical illustration field |
| `featured-product` | `FeaturedProductSection` | Nut-butter jars, nuts, bakers, round badge, product claim | Product stack centered; decorative figures flank it |
| `faq` | `FaqCommunitySection` | FAQ title/list, FAQ label, WhatsApp, Follow Us, Order Now, baker illustration | Peach canvas shared with feature; compact rows and bottom control cluster |
| `site-footer` | `SiteFooter` | Brand/contact block, footer navigation, legal/social details, botanical pattern, closing strip | Navy surface with subtle plant pattern; gold bottom band |

### Section ownership rules

- A decorative element belongs to the section whose content it reinforces, even when it crosses a color boundary.
- A visual crossing two sections remains in one section-local positioned wrapper; do not create a global absolute layer.
- The brand ticker is an independent section because it is a measured full-width boundary and a narrative separator.
- Testimonials, featured product, and FAQ remain separate semantic sections even though they share one peach background field.
- Navigation labels, repeated CTA labels, products, FAQs, testimonials, and footer links are data-owned content; bespoke display lockups and collage composition remain section-owned markup.
- Phase 2 must implement sections in this DOM order regardless of decorative visual offsets.

## Visual Layer Model

Every measured element and asset manifest record must reference one of these section-local layer roles:

| Layer ID | Role | Positioning policy | Typical contents |
| --- | --- | --- | --- |
| `L0-surface` | Full section background | Normal flow or section pseudo-element | White, peach, navy, gold fields |
| `L1-pattern` | Low-contrast repeated texture | Absolute inside section wrapper; pointer-events disabled | Botanical footer/testimonial line art |
| `L2-edge-decor` | Cropped edge decoration | Absolute inside section wrapper; clipped by section | Oats, grains, corner food fragments |
| `L3-layout` | Primary content/grid | Normal document flow using grid/flex | Copy columns, product grid, FAQ list |
| `L4-media` | Product/editorial imagery | Grid item or section-local absolute element | Jars, bread, granola, cookies, brownies |
| `L5-overlay` | Content overlapping media or boundaries | Section-local positioning only | CTA over bread image, jar foreground nuts |
| `L6-content` | Readable text and controls | Normal flow where possible | Headings, body copy, navigation, buttons |
| `L7-emphasis` | Highest local accent | Section-local and sparingly used | Round brand badge, foreground fragments, carousel arrows |

Rules:

- Z-index values are local tokens mapped to layer roles, not arbitrary per-element numbers.
- `L0` through `L7` describe visual order, not mandatory CSS stacking contexts.
- Create a stacking context only when overlap requires it; otherwise preserve natural painting order.
- Decorative layers use `pointer-events: none` and empty alternative text when rasterized.
- Essential text and controls must never sit beneath decorative layers at any acceptance width.
- Section wrappers own clipping. Global `overflow-x: hidden` must not be used to conceal layout errors.
- Responsive transformations may scale, shift, clip, or conditionally omit `L1`/`L2` elements under `P-019` and `P-020`; they may not omit content or informative media.

## Typography and Design Tokens

### Typography roles

The final font identities remain open under `P-001` through `P-003`. Phase 1 must specify roles and measured metrics without hard-coding an unverified brand font as fact.

| Token role | Reference use | Temporary family class | Required measurements |
| --- | --- | --- | --- |
| `font-display` | Hero background headline | High-contrast editorial serif/display | Size, weight, cap height, tracking, line height, line breaks |
| `font-heading-serif` | Purpose statement, testimonial quote, product claim | Editorial serif | Size, weight, line height, width and wrap |
| `font-ui` | Navigation, pills, product labels | Rounded/clean sans-serif | Size, weight, tracking, cap height |
| `font-body` | Story copy, FAQ answers, captions | Neutral sans-serif | Size, line height, paragraph width |
| `font-label` | Vertical annotations, small captions, footer utility text | Compact sans-serif | Size, weight, orientation, tracking |

Font comparison must prioritize line wrapping and occupied geometry before glyph-style similarity. Temporary font decisions remain `Assumed`, cite `P-001`–`P-003`, and expose one replaceable token per family.

### Token namespaces

Phase 1 defines tokens using CSS-custom-property-compatible semantic names, even though no CSS file is created in this phase:

- Color: `--color-surface-white`, `--color-surface-peach`, `--color-brand-navy`, `--color-brand-gold`, `--color-text-dark`, `--color-accent-green`, `--color-star-yellow`, `--color-line-gold`.
- Typography: `--font-display`, `--font-heading-serif`, `--font-ui`, `--font-body`, `--font-label`; plus role-specific size, line-height, weight, and tracking tokens.
- Layout: `--page-max`, `--content-wide`, `--content-reading`, `--section-gutter`, `--grid-gap`, and measured section-height targets.
- Spacing: a reference-derived set based on repeated observed values; do not force all measurements onto a generic scale when a unique value is required for compliance.
- Radius: `--radius-pill`, `--radius-product-tile`, `--radius-testimonial`, `--radius-story-card`, `--radius-circle`.
- Effects: section-specific shadow and border tokens only where visible.
- Layering: `--z-surface` through `--z-emphasis`, mapped to `L0` through `L7`.
- Motion: `--duration-fast`, `--duration-standard`, and reduced-motion override policy; exact interaction motion remains governed by `P-014` and `P-017`.

### Sampling rules

- Sample flat surfaces from at least three clean points and record median RGB.
- Sample text and line colors only from fully covered interior pixels, not anti-aliased edges.
- Cluster repeated colors within a small RGB distance and select one semantic token when visual roles match.
- Keep semantically different roles separate even when their sampled colors currently match.
- Record local gradients or opacity overlays as effects, not as dozens of colors.
- Link all unconfirmed values to `P-023`; do not mark them production-approved.

## Component Architecture

### Planned hierarchy

```text
App
├── AnnouncementBar
├── SiteHeader
│   ├── BrandLogo
│   ├── PrimaryNavigation
│   └── OrderLink
├── main
│   ├── HeroSection
│   ├── BrandStorySection
│   │   ├── BrandBadge
│   │   └── AttributeBadgeList
│   ├── PurposeSection
│   │   └── EditorialMediaTile
│   ├── BrandTicker
│   ├── ProductsSection
│   │   └── ProductTile
│   ├── TestimonialsSection
│   │   ├── TestimonialCard
│   │   └── CarouselControls
│   ├── FeaturedProductSection
│   └── FaqCommunitySection
│       ├── FaqList
│       └── CommunityActions
└── SiteFooter
    └── FooterLinkGroup
```

### Architecture decisions

- Use one page route for the reconstruction. Section IDs are `about`, `purpose`, `products`, `testimonials`, and `faq`; header labels map through centralized navigation data under `P-010`.
- Keep each top-level visual section as one component, even when it contains several local compositions.
- Extract a reusable component only when it appears at least twice or carries independent behavior/accessibility responsibility.
- Use one `CtaLink` primitive for pill-shaped navigation links, with visual variants `navy`, `gold`, and any measured section-specific treatment.
- Keep decorative imagery as section configuration rather than generic components unless the same rendering contract repeats.
- Represent navigation, product tiles, testimonials, FAQs, community actions, and footer links as typed data arrays in Phase 2.
- Keep display lockup spans and deliberate line breaks in section markup/data because they are reference-specific art direction.
- Centralize all external URLs and unresolved content placeholders; cite `P-009`–`P-017`, `P-027`, and `P-035` in the Phase 2 data contract.
- Use native link semantics for navigation/ordering/community destinations and native button semantics for carousel/accordion controls.
- Do not introduce routing, carousel, icon, animation, or disclosure libraries during foundation planning.

### Planned data contracts

Phase 1 specifies, but does not implement, these conceptual records:

- `NavigationItem`: `id`, `label`, `href`, `kind`, `pendingIds`.
- `AssetRef`: semantic manifest key plus alt/decorative policy.
- `ProductItem`: `id`, `name`, `assetKey`, `orderHref`, `visibleInReference`, `pendingIds`.
- `TestimonialItem`: `id`, `quote`, `author`, `rating`, `pendingIds`.
- `FaqItem`: `id`, `question`, `answer`, `defaultOpen`, `pendingIds`.
- `ExternalLink`: `id`, `label`, `href`, `newTab`, `pendingIds`.
- `FooterGroup`: `id`, `heading`, `links`, `pendingIds`.

Exact TypeScript interfaces belong to Phase 2 planning/implementation; Phase 1 fixes the ownership and required fields only.

## Asset Inventory and Extraction

### Classification

Every visible non-text visual must receive an inventory record in one of these classes:

- `photo`: food or ingredient photography.
- `packshot`: packaged product or jar photography.
- `illustration`: distinctive hand-drawn baker, purpose, or botanical artwork.
- `brand-mark`: logo, circular emblem, vegetarian mark, or approved certification.
- `icon`: small generic or branded pictogram.
- `texture`: repeated botanical or ingredient background treatment.
- `css`: simple shape, rule, pill, border, rounded tile, or non-distinctive ornament reproducible accurately in CSS.

### Planned asset inventory

The following is the minimum expected inventory. Task `P1-T05` must add any overlooked visual found during systematic inspection.

| Manifest key | Planned filename | Class | Section | Extraction disposition |
| --- | --- | --- | --- | --- |
| `brand.logo.header` | `brand-logo-header.png` | brand-mark | Header | Temporary transparent crop; replace under `P-004` |
| `brand.logo.footer` | `brand-logo-footer.png` | brand-mark | Footer | Temporary crop may differ for inverse treatment |
| `brand.badge.round` | `brand-badge-round.png` | brand-mark | Story/feature | One shared semantic asset if appearance matches |
| `hero.jar.nut-seed-choco` | `hero-nut-seed-choco-jar.webp` | packshot | Hero | Crop feasibility review; likely overlapping background |
| `hero.nuts.foreground` | `hero-mixed-nuts-foreground.png` | photo | Hero | Transparency required; likely contaminated crop |
| `hero.mark.vegetarian` | `hero-vegetarian-mark.png` | brand-mark | Hero | Temporary only under `P-026` |
| `story.granola.packaging` | `about-granola-packaging.webp` | packshot | About | Crop product/package composition if separable |
| `story.granola.bowl` | `about-granola-bowl.webp` | photo | About | May remain combined with packaging crop |
| `story.attribute.badges` | `about-attribute-badges.png` | icon | About | Inventory individually if clean originals arrive |
| `purpose.title.illustration` | `purpose-title-illustration.png` | illustration | Purpose | Includes title-side baker figures only if inseparable |
| `purpose.bread` | `purpose-bread.webp` | photo | Purpose | Rectangular crop practical |
| `purpose.granola` | `purpose-granola.webp` | photo | Purpose | Rectangular crop practical |
| `purpose.brownie` | `purpose-brownie.webp` | photo | Purpose | Rectangular crop practical |
| `purpose.blondie` | `purpose-blondie.webp` | photo | Purpose | Left lower pair; exact labels pending `P-031` |
| `purpose.cookie` | `purpose-cookie.webp` | photo | Purpose | Right lower hero tile |
| `purpose.biscotti` | `purpose-biscotti.webp` | photo | Purpose | Right small tile |
| `products.oats.edge` | `products-oats-edge.png` | photo | Products | Transparent edge crop; contamination likely |
| `products.red-grain.edge` | `products-red-grain-edge.png` | photo | Products | Transparent edge crop; contamination likely |
| `testimonial.brownie.left` | `testimonial-brownie-left.png` | photo | Testimonials | Transparent fragment crop |
| `testimonial.brownie.right` | `testimonial-brownie-right.png` | photo | Testimonials | Transparent fragment crop |
| `testimonial.botanical.pattern` | `testimonial-botanical-pattern.png` | texture | Testimonials | Crop only if clean repeat cannot be reconstructed |
| `feature.jar.real-butter` | `feature-real-butter-jar.webp` | packshot | Feature | Angled jar; transparency required |
| `feature.jar.nut-seed-choco` | `feature-nut-seed-choco-jar.webp` | packshot | Feature | Upright jar; may differ from hero crop |
| `feature.nuts.foreground` | `feature-mixed-nuts-foreground.png` | photo | Feature | Transparent foreground bed |
| `feature.baker.left` | `illustration-baker-feature-left.png` | illustration | Feature | Temporary crop under `P-006` |
| `feature.baker.right` | `illustration-baker-feature-right.png` | illustration | Feature | Temporary crop under `P-006` |
| `faq.baker.whisk` | `illustration-baker-faq-whisk.png` | illustration | FAQ | Temporary crop under `P-006` |
| `footer.botanical.pattern` | `footer-botanical-pattern.png` | texture | Footer | Prefer original artwork; screenshot crop for reference only |

### Extraction workflow

1. Inspect the visual at original resolution and assign section, class, semantic role, and manifest key.
2. Define the smallest crop rectangle that contains the complete visible asset plus required anti-aliased edge padding.
3. Record crop coordinates before exporting anything.
4. Mark contamination sources: background, text, overlapping product, shadow, clipping, or insufficient source resolution.
5. Classify extraction as `clean`, `usable-temporary`, `layout-only`, or `not-viable`.
6. Export only assets classified `clean` or `usable-temporary` when extraction is authorized; do not export in this planning task.
7. Use PNG for transparency-dependent assets and WebP for opaque photographic rectangles; preserve a lossless master crop when lossy export could affect comparison.
8. Register the semantic filename and manifest key before any component references it.
9. Validate crop at 100% and at intended reference display size against an overlay.
10. Set replacement status and related pending IDs; screenshot extractions always remain temporary under `P-008` unless rights are confirmed.

No asset extraction is performed during creation of this document. Temporary inspection bands under `/tmp` are non-deliverable analysis artifacts and must never be referenced by application code.

## Asset Naming Convention

### Filename grammar

Use:

`<section>-<subject>-<qualifier>-<placement>.<ext>`

- `section`: `brand`, `hero`, `about`, `purpose`, `products`, `testimonial`, `feature`, `faq`, or `footer`.
- `subject`: plain-language identity such as `nut-seed-choco-jar`, `bread`, `baker`, or `botanical-pattern`.
- `qualifier`: optional distinguishing product/flavor/state; omit when redundant.
- `placement`: optional `left`, `right`, `foreground`, `edge`, or `background` when visually distinct variants exist.
- `ext`: `.webp` for opaque photographic output, `.png` for transparency, or `.svg` only when an original approved vector is supplied.

### Naming rules

- Use lowercase kebab case and ASCII characters only.
- Name by semantic role, never crop order, coordinates, hash, date, or tool output.
- Use the same filename when a clean production asset replaces a temporary crop with the same rendering contract.
- Use distinct filenames when reference variants have different crop, orientation, color treatment, or transparency requirements.
- Do not encode dimensions, density, or temporary status into the public semantic filename; store those facts in the manifest.
- Responsive renditions share the semantic stem and use a controlled suffix such as `-640w` only if build policy requires separate files.
- Manifest keys use dot-separated semantic namespaces and remain stable even if file format changes.

## Asset Manifest Schema

The future manifest is the authoritative mapping between components and visual files. Phase 1 must specify each record with these fields:

| Field | Type | Requirement |
| --- | --- | --- |
| `key` | string | Stable dot-separated semantic key |
| `filename` | string | Deterministic semantic filename |
| `section` | enum | Canonical section ID |
| `class` | enum | `photo`, `packshot`, `illustration`, `brand-mark`, `icon`, `texture`, or `css` |
| `source` | enum | `reference-crop`, `production`, `css`, or `missing` |
| `sourceFile` | string/null | `Webpage.png` for crops; production origin when supplied |
| `crop` | object/null | Integer `x`, `y`, `width`, `height` in source pixels |
| `visibleBounds` | object/null | Visible subject bounds inside crop |
| `referenceDisplay` | object | Target `x`, `y`, `width`, `height` at 1440 viewport |
| `format` | string/null | Planned or supplied output format |
| `alphaRequired` | boolean | Whether transparent output is required |
| `fit` | enum | `contain`, `cover`, `fill`, or `native` |
| `objectPosition` | string | Measured focal alignment |
| `layerId` | string | `L0`–`L7` role |
| `quality` | enum | `clean`, `usable-temporary`, `layout-only`, or `not-viable` |
| `contamination` | string[] | Background/text/overlap/shadow/clipping issues |
| `replacementStatus` | enum | `temporary`, `requested`, `supplied`, `approved`, or `css-native` |
| `altPolicy` | enum | `informative`, `decorative`, or `pending` |
| `altText` | string/null | Temporary/final text according to policy |
| `pendingIds` | string[] | Related unresolved ledger IDs |
| `notes` | string | Rendering and replacement constraints |

Manifest validation rules:

- Keys and filenames are unique.
- Every non-CSS visible asset has one record.
- Every crop uses valid coordinates within 1440 × 7820.
- Every temporary screenshot crop includes `P-008`.
- Every logo, packshot, illustration, certification, or custom icon links to the corresponding source pending ID.
- A `not-viable` asset cannot be treated as fidelity-ready in Phase 2; it must use an explicit layout placeholder or block the affected acceptance item.
- Production replacement must preserve `key`, visible bounds contract, intended aspect behavior, and component reference.

## Visual-Delta Ledger Schema

The implementation-stage visual ledger is distinct from `docs/pending.md`. Pending items track unknown decisions; visual deltas track measured mismatches between reference and render.

Each visual-delta record must contain:

| Field | Required content |
| --- | --- |
| `delta_id` | Stable sequential `V-###` ID |
| `opened_at` | Date/time or iteration identifier |
| `viewport` | Width, height policy, and device scale factor |
| `browser` | Browser name and exact version |
| `section_id` | Canonical section ID |
| `measurement_id` | Related `M-SECTION-###` record where applicable |
| `category` | `page-height`, `section-boundary`, `position`, `size`, `typography`, `wrap`, `crop`, `scale`, `color`, `radius`, `shadow`, `decoration`, or `interaction-state` |
| `reference` | Expected coordinate/value and evidence path |
| `observed` | Rendered coordinate/value |
| `delta` | Numeric pixel/color/metric difference or concise mismatch description |
| `severity` | `critical`, `high`, `medium`, `low`, or `noise` |
| `correction` | Specific proposed adjustment, not “make closer” |
| `owner_phase` | Phase responsible for correction |
| `status` | `open`, `in-progress`, `blocked`, `verified`, or `accepted-exception` |
| `pending_ids` | Blocking or explanatory `P-###` IDs |
| `evidence` | Paths to reference crop, render crop, overlay, and/or diff |
| `verification_iteration` | Iteration where correction was freshly confirmed |
| `regression_checks` | Adjacent sections and viewports rechecked |
| `notes` | Acceptance source or exception rationale |

Severity policy:

- `critical`: wrong/missing section, gross page-height drift, broken content, or unusable interaction.
- `high`: section boundary, dominant image, primary heading, or CTA visibly displaced or incorrectly sized.
- `medium`: local spacing, secondary typography, crop, or decorative placement mismatch.
- `low`: small effect, minor icon, or sub-pixel/anti-aliasing-adjacent issue.
- `noise`: browser rasterization difference with no meaningful geometry/color impact.

An item becomes `verified` only after a fresh render and comparison. An item becomes `accepted-exception` only with owner approval linked to evidence and any relevant pending item.

## Deterministic Rendering Baseline

Phase 1 fixes the intended validation contract; Phase 2/4 records exact installed tool versions when implementation is authorized.

- Reference viewport: 1440 CSS pixels wide; full-page height captured from document content.
- Device scale factor: `1` for the canonical geometry comparison.
- Browser: pinned stable Chromium available at implementation time, exact version recorded under `P-021`.
- Browser chrome: excluded; capture page viewport only.
- Zoom: 100%.
- Color scheme: light.
- Locale: fixed to `en-IN` unless supplied copy requires another locale; no locale-dependent dates/numbers are expected.
- Time zone: fixed and irrelevant to static copy, but recorded for reproducibility.
- Font readiness: wait for `document.fonts.ready`; capture only after all declared fonts settle.
- Image readiness: wait until every visible image is complete and natural dimensions are non-zero.
- Motion: disable animations, transitions, blinking cursors, and auto-advancing content during capture.
- Interaction state: navigation closed, FAQ default state documented, testimonial first confirmed slide active, no hover, focus only in dedicated state captures.
- Scrollbar: use one consistent headless/full-page capture policy and record whether scrollbar width is included.
- Network: no remote asset dependency for acceptance captures; all visual inputs are local and deterministic.
- Output: lossless PNG with stable names containing viewport, section/full-page indicator, and iteration.
- Comparison: generate full-page render, section crops, 50% opacity overlay, and absolute-difference image where tooling permits.

Recommended evidence naming:

- `reference-1440-full.png`
- `render-1440-full-i01.png`
- `overlay-1440-full-i01.png`
- `diff-1440-full-i01.png`
- `render-1440-purpose-i01.png`

Numerical pass thresholds remain open under `P-022`. Until confirmed, material geometry, line-wrap, crop, and color mismatches must be individually resolved or explicitly accepted; aggregate similarity percentages cannot substitute for review.

## Ordered Implementation Tasks

### P1-T01 — Establish the evidence register

- **Purpose:** Create a traceable distinction between measured facts, observations, inferences, and assumptions before detailed analysis begins.
- **Inputs:** `Webpage.png`, `docs/plan.md`, `docs/pending.md`, measurement conventions in this document.
- **Actions:** Verify image dimensions and mode; record source checksum; record analysis date/tooling; adopt canonical section IDs; create the initial measurement ID register and evidence-class definitions; preserve current Git status.
- **Outputs:** Source evidence header, checksum record, canonical section list, initial empty measurement register.
- **Validation:** Canvas is exactly 1440 × 7820; all source facts identify their evidence class; no implementation files or packages exist.
- **Dependencies:** None.
- **Related pending IDs:** `P-021`, `P-022`.

### P1-T02 — Measure global bands and canvas transitions

- **Purpose:** Lock the full-width geometry that controls total page height and major section surfaces.
- **Inputs:** Original-resolution screenshot and source evidence register.
- **Actions:** Pixel-scan left, center, and right columns; confirm the hard transitions documented above; sample clean surface colors at multiple points; register each boundary and surface token candidate.
- **Outputs:** Verified global boundary table and primary surface swatches.
- **Validation:** Boundaries reconcile continuously from y=0 through y=7820 with no gap or overlap; samples are taken from clean pixels and retain raw RGB evidence.
- **Dependencies:** `P1-T01`.
- **Related pending IDs:** `P-023`.

### P1-T03 — Measure section and major-element geometry

- **Purpose:** Replace provisional composition boundaries with implementable desktop targets.
- **Inputs:** Global boundary table, section decomposition, original image.
- **Actions:** Create original-resolution section crops for inspection only; measure content ownership boundaries, containers, dominant text blocks, image rectangles, CTA positions, grid envelope, card geometry, footer columns, and intentional overlaps; assign `M-SECTION-###` IDs and tolerance values.
- **Outputs:** Completed minimum measurement sheet and section-boundary map.
- **Validation:** Every top-level section and required major element has coordinates, anchor, layer, evidence class, and uncertainty; all composition boundaries fit within hard canvas bands.
- **Dependencies:** `P1-T02`.
- **Related pending IDs:** `P-003`, `P-021`, `P-022`, `P-023`, `P-031`.

### P1-T04 — Transcribe and classify visible content

- **Purpose:** Separate confirmed screenshot copy from uncertain or external content before data contracts are implemented.
- **Inputs:** Original image, section crops, `docs/pending.md`.
- **Actions:** Transcribe navigation, headlines, body copy, labels, captions, FAQ text, testimonial, product name, footer text, and CTA labels; attach confidence (`exact`, `probable`, `unclear`); map uncertain strings to existing pending IDs; identify decorative lettering versus semantic text.
- **Outputs:** Section-by-section content register with confidence and ownership.
- **Validation:** Every visible text block has a register entry; unclear strings are not presented as confirmed; deliberate line breaks are recorded independently from source prose.
- **Dependencies:** `P1-T03`.
- **Related pending IDs:** `P-013`, `P-015`, `P-016`, `P-024`, `P-027`, `P-031`, `P-035`.

### P1-T05 — Complete the visual asset inventory

- **Purpose:** Ensure every non-CSS visual has a replacement-safe identity and extraction disposition.
- **Inputs:** Section map, content register, planned inventory, original image.
- **Actions:** Inspect each section systematically; add all photos, packshots, illustrations, marks, icons, textures, and CSS-native shapes; assign manifest keys, semantic filenames, classes, layers, and pending IDs; identify shared versus visually distinct variants.
- **Outputs:** Complete asset inventory with no unnamed visual region.
- **Validation:** Every visible non-text visual is either represented in the manifest or explicitly classified as CSS; filenames satisfy the naming grammar; no generic or sequence-only names exist.
- **Dependencies:** `P1-T03`, `P1-T04`.
- **Related pending IDs:** `P-004`, `P-005`, `P-006`, `P-007`, `P-008`, `P-026`, `P-033`, `P-034`.

### P1-T06 — Assess crop feasibility and replacement contracts

- **Purpose:** Determine which screenshot regions can support layout reconstruction and which require clean production assets.
- **Inputs:** Complete asset inventory and original image.
- **Actions:** Define crop rectangles without exporting deliverable assets; inspect edge padding, overlap, background contamination, resolution, and transparency requirements; classify quality; specify visible-bounds, fit, object-position, and production replacement contract.
- **Outputs:** Crop feasibility records and blocker list; no committed asset exports.
- **Validation:** All crop coordinates are within the source canvas; every `layout-only`/`not-viable` result states its Phase 2 consequence; all screenshot crops cite `P-008`.
- **Dependencies:** `P1-T05`.
- **Related pending IDs:** `P-004`, `P-005`, `P-006`, `P-007`, `P-008`, `P-026`, `P-033`.

### P1-T07 — Derive typography and visual tokens

- **Purpose:** Build a centralized measured token baseline without claiming unknown brand specifications.
- **Inputs:** Measurement sheet, content register, clean pixel samples.
- **Actions:** Group type roles; measure occupied bounds, line count, line height, tracking behavior, alignment, and case; sample repeated colors; measure radii, borders, rules, and visible shadows; define semantic token names and temporary fallback criteria.
- **Outputs:** Token specification with values, evidence class, confidence, and replacement policy.
- **Validation:** Tokens cover every repeated visual role; unique compliance values remain permitted; font assumptions explicitly cite open pending IDs; no unverified family is labeled final.
- **Dependencies:** `P1-T03`, `P1-T04`.
- **Related pending IDs:** `P-001`, `P-002`, `P-003`, `P-023`.

### P1-T08 — Finalize component and content architecture

- **Purpose:** Fix implementation ownership, semantics, and data boundaries for Phase 2.
- **Inputs:** Section decomposition, content register, asset inventory, functional assumptions from `docs/plan.md`.
- **Actions:** Confirm component hierarchy; assign content/data ownership; define section IDs and navigation mapping; specify native semantic element policy; define CTA variants and conceptual data records; map interactions to pending decisions without implementing them.
- **Outputs:** Approved component tree, section/anchor map, content ownership matrix, and data-contract outline.
- **Validation:** Every visible region has one owning component; repeated behavior has one primitive; no unsupported route, cart, CMS, analytics, or complex integration is introduced.
- **Dependencies:** `P1-T04`, `P1-T05`, `P1-T07`.
- **Related pending IDs:** `P-009`, `P-010`, `P-011`, `P-012`, `P-014`, `P-016`, `P-017`, `P-027`, `P-028`, `P-032`, `P-035`.

### P1-T09 — Define the responsive transformation matrix

- **Purpose:** Give Phase 3 explicit constraints for deriving unseen tablet/mobile compositions while keeping desktop geometry authoritative.
- **Inputs:** Component architecture, layer model, section measurements, responsive strategy in `docs/plan.md`.
- **Actions:** For each section and each target width (1280, 1024, 768, 390, 320), classify layout as `preserve`, `reflow`, `stack`, `clip/reposition decoration`, or `owner approval required`; preserve semantic order; identify decorative risk zones and minimum content constraints.
- **Outputs:** Section-by-viewport transformation matrix and responsive risk register.
- **Validation:** Every section has a strategy at every acceptance width; no essential content is hidden; absolute decoration remains section-local; unknown visual decisions cite pending IDs.
- **Dependencies:** `P1-T03`, `P1-T08`.
- **Related pending IDs:** `P-018`, `P-019`, `P-020`, `P-030`.

### P1-T10 — Define visual-validation records and capture contract

- **Purpose:** Make future pixel-compliance iterations reproducible and measurable.
- **Inputs:** Measurement sheet, deterministic rendering baseline, `docs/plan.md` validation cycle.
- **Actions:** Finalize visual-delta schema, severity policy, evidence filenames, iteration naming, capture readiness checks, overlay/diff outputs, correction order, and closure rules; identify implementation-time tool choices without installing them.
- **Outputs:** Visual-delta ledger template and deterministic capture specification.
- **Validation:** The schema can represent every comparison category required by the master plan; a closed delta requires fresh evidence and regression checks; unknown tolerances remain linked to `P-022`.
- **Dependencies:** `P1-T02`, `P1-T03`, `P1-T07`.
- **Related pending IDs:** `P-021`, `P-022`, `P-029`.

### P1-T11 — Reconcile pending decisions and phase blockers

- **Purpose:** Ensure no assumption is silently embedded in Phase 2 inputs.
- **Inputs:** All Phase 1 outputs and `docs/pending.md`.
- **Actions:** Map every assumption to existing pending IDs; add a new ID only for a material ambiguity not already covered; distinguish blocking from reversible items; record the assumed Phase 2 behavior for each non-blocker; leave statuses unchanged unless authoritative resolution evidence exists.
- **Outputs:** Referenced-pending matrix, blocker classification, and any justified ledger additions.
- **Validation:** Every `Assumed` fact has a pending ID; no open item is marked resolved without owner/source evidence; no duplicate pending item is added.
- **Dependencies:** `P1-T04` through `P1-T10`.
- **Related pending IDs:** `P-001` through `P-035`, as applicable.

### P1-T12 — Package and audit the Phase 2 handoff

- **Purpose:** Prove Phase 1 is complete and Phase 2 can begin without hidden decisions.
- **Inputs:** Measurement sheet, content register, asset inventory/manifest specification, token specification, architecture, responsive matrix, validation contract, pending reconciliation.
- **Actions:** Run the validation procedure below; verify all required document sections; confirm task outputs and dependencies; list Phase 2 inputs and blockers; inspect repository contents and Git status; confirm no npm/Vite/React/CSS or extracted deliverable assets were introduced.
- **Outputs:** Phase 1 acceptance record and explicit Phase 2 handoff package.
- **Validation:** Every acceptance criterion passes or identifies a named blocker; all required outputs are present and internally consistent; repository remains planning-only.
- **Dependencies:** `P1-T01` through `P1-T11`.
- **Related pending IDs:** All pending IDs referenced by the final handoff.

## Validation Procedure

1. Verify `Webpage.png` dimensions, mode, and checksum against the evidence register.
2. Confirm all required headings in this document exist exactly once.
3. Confirm hard vertical transitions reconcile from y=0 to y=7820.
4. Confirm every provisional content boundary has been refined, assigned tolerance, or explicitly retained as an inference.
5. Confirm the measurement sheet contains every minimum required geometry record with stable IDs.
6. Confirm every visible text block appears in the content register with confidence and pending references where needed.
7. Confirm every non-text visual has one asset record or a documented CSS classification.
8. Validate all crop rectangles against the 1440 × 7820 source bounds without exporting deliverable assets.
9. Validate all filenames against the semantic naming grammar and check key/filename uniqueness.
10. Confirm token values identify evidence class and do not present unknown fonts/brand specifications as final.
11. Confirm every visual region has exactly one owning section/component and every interaction has semantic ownership.
12. Confirm the responsive matrix covers 1280, 1024, 768, 390, and 320 pixels for every section.
13. Confirm the visual-delta schema covers all required categories and evidence paths.
14. Cross-check every assumption against `docs/pending.md`; add no duplicate entries and silently resolve none.
15. Inspect the worktree for forbidden artifacts: `package.json`, lockfiles, `node_modules`, Vite config, React source, CSS implementation, generated app files, or committed asset crops.
16. Record final file changes, Phase 1 task count, referenced/added pending IDs, Phase 2 handoff outputs, and Git status.

## Acceptance Criteria

- The reference is verified as 1440 × 7820 and the measured global boundaries reconcile to its complete height.
- All eleven canonical page sections have named ownership, planned component responsibility, layer assignments, and measurable desktop bounds.
- Every major layout element required for structural reconstruction has a stable measurement record and uncertainty value.
- Every visible text block is transcribed or explicitly marked uncertain with the correct pending reference.
- Every non-CSS visual has a deterministic semantic manifest key, filename, class, section, crop disposition, and replacement policy.
- Crop feasibility is documented without committing extracted assets during this planning task.
- Typography, color, spacing, radius, shadow, and layer token namespaces are complete enough for Phase 2 implementation and distinguish measured values from assumptions.
- The component hierarchy, content ownership, section anchors, conceptual data contracts, and semantic interaction policy are decision-complete.
- The responsive transformation matrix covers all target viewports without weakening the 1440-pixel baseline.
- The visual-delta ledger and deterministic capture contract support the complete Reference → Implement → Render → Compare → Record delta → Correct → Repeat loop.
- All assumptions cite `P-###` IDs, no unresolved item is silently guessed, and no pending item is marked resolved without evidence.
- All twelve ordered tasks include purpose, inputs, actions, outputs, validation, dependencies, and related pending IDs.
- The repository remains planning-only: no npm initialization, dependencies, Vite scaffold, React/CSS implementation, later phase files, or deliverable asset extractions exist.

## Dependencies and Blockers

### Phase 1 dependencies

- `Webpage.png` at original resolution.
- `docs/plan.md` for architecture and cross-phase constraints.
- `docs/pending.md` for unresolved-decision authority.
- Local image inspection capable of preserving source coordinates.

### Non-blocking open items

The following can proceed with reversible documented assumptions during Phase 1: font identity and metrics (`P-001`–`P-003`), exact token approval (`P-023`), external URLs (`P-009`–`P-012`, `P-027`), interaction policy (`P-014`, `P-017`), mobile design (`P-018`–`P-020`), deployment (`P-029`), and final copy (`P-013`, `P-015`, `P-016`, `P-024`, `P-031`, `P-035`).

### Potential Phase 2 fidelity blockers

- A dominant asset classified `not-viable` with no clean original or acceptable layout-only substitute (`P-004`–`P-007`).
- Inability to identify a temporary font whose metrics can reproduce critical line wraps (`P-001`–`P-003`).
- Missing canonical text where the screenshot is too unclear to establish occupied geometry (`P-013`, `P-015`, `P-031`, `P-035`).
- Unknown browser/device scale that materially changes the agreed reference geometry (`P-021`).

These conditions block acceptance of the affected fidelity item, not necessarily all structural Phase 2 work. The handoff must state the exact impacted sections and reversible placeholder policy.

## Phase 2 Handoff

Phase 2 receives the following authoritative package:

- Verified source evidence record for `Webpage.png`.
- Final 1440-pixel section-boundary map and complete measurement sheet.
- Section-by-section content register with confidence and deliberate line-break notes.
- Complete asset inventory and manifest-ready records, including crop feasibility and replacement contracts.
- Reference-derived token specification with evidence classes and temporary font criteria.
- Canonical component hierarchy, DOM order, section IDs, content ownership, CTA variants, and conceptual data contracts.
- Visual layer model and section-local overlap/clipping rules.
- Responsive transformation matrix for 1280, 1024, 768, 390, and 320 pixels.
- Visual-delta ledger template, deterministic rendering baseline, comparison evidence naming, and severity/closure policy.
- Pending-item reconciliation identifying reversible assumptions, blockers, and affected sections.

Phase 2 may begin structural implementation only after these outputs pass the validation procedure. It must not reinterpret provisional values as measured facts or bypass manifest keys with ad hoc asset filenames.

## Referenced Pending Items

No new pending items are added by this document. Existing IDs remain authoritative and retain their current statuses.

| Pending IDs | Phase 1 relevance |
| --- | --- |
| `P-001`–`P-003` | Font identity, weight, tracking, line-height, and metric matching |
| `P-004`–`P-008` | Original visual assets, crop quality, illustrations, decorations, and rights |
| `P-009`–`P-013` | Ordering, navigation, community/social destinations, and footer content |
| `P-014`–`P-017` | FAQ and testimonial content/interaction behavior |
| `P-018`–`P-020` | Mobile navigation, responsive collage transforms, and decorative visibility |
| `P-021`–`P-023` | Rendering environment, diff policy, and design-token accuracy |
| `P-024`–`P-027` | Product grid intent, certification marks, and announcement behavior |
| `P-028`–`P-030` | Deferred analytics, deployment/browser floor, and image accessibility |
| `P-031`–`P-035` | Unclear captions, control intent, asset optimization, icons, and canonical copy |
