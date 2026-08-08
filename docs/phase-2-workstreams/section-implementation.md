# Phase 2 Section Reconstruction Workstream

## Workstream Authority

This planning-only document owns `P2-T07` through `P2-T15`. It translates the Phase 1 geometry and architecture authorities into an executable structural reconstruction sequence without creating application code. `Webpage.png` at `1440 × 7820` is the visual source of truth; measured evidence overrides conventions, inferred boundaries, reusable-layout preferences, and generic responsive patterns.

The canonical page contains eleven contiguous ownership bands in this order:

1. `AnnouncementBar` — y `0–60`, height `60`
2. `SiteHeader` — y `60–176`, height `116`
3. `HeroSection` — y `176–925`, height `749`
4. `BrandStorySection` — y `925–1709`, height `784`
5. `PurposeSection` — y `1709–3650`, height `1941`
6. `BrandTicker` — y `3650–3711`, height `61`
7. `ProductsSection` — y `3711–5145`, height `1434`
8. `TestimonialsSection` — y `5145–5790`, height `645`
9. `FeaturedProductSection` — y `5790–6600`, height `810`
10. `FaqCommunitySection` — y `6600–7414`, height `814`
11. `SiteFooter` — y `7414–7820`, height `406`

The heights reconcile exactly to `7820 px`. Hard transitions remain at y `60`, `1176`, `1709`, `3650`, `3711`, `7414`, `7752`, and document end `7820`. Ownership boundaries without a full-width color transition must not be fabricated as visible rules.

## Structural Invariants

- Keep the canonical DOM order above; visual overlap never changes source order.
- Cap and center the 1440 reference composition on wider screens, but do not use one universal content container: each section retains its measured anchor.
- Put readable content and semantic controls in normal flow wherever possible. Use section-local absolute positioning only for art-directed compositions, measured overlaps, edge decorations, and controls whose coordinates cannot be reproduced by flow without shifting unrelated content.
- Each overlapping section establishes its own stacking context. Map layers only through `L0-surface`, `L1-pattern`, `L2-edge-decor`, `L3-layout`, `L4-media`, `L5-overlay`, `L6-content`, and `L7-emphasis`; no page-global absolute layers or arbitrary z-index escalation.
- Do not apply global horizontal overflow suppression. Clip only inside the section that owns a measured edge treatment.
- Bind every major rectangle and CTA to a stable measurement ID. Store source-space compliance values close to the owning section, not in generic primitives.
- Preserve exactly eleven `ProductTile` instances in rows `4–3–4`; never synthesize a twelfth slot.
- Keep unresolved text, assets, URLs, and interactions data-driven and reversible. This workstream does not resolve any `P-###` item.

## Canonical Component Tree

```text
Page
├── AnnouncementBar
├── SiteHeader
│   └── PrimaryNavigation
└── main
    ├── HeroSection
    │   ├── HeroDisplayLockup
    │   ├── HeroProductComposition
    │   └── HeroActionRow
    ├── BrandStorySection
    │   ├── StoryMediaComposition
    │   └── StoryBeliefComposition
    ├── PurposeSection
    │   ├── PurposeTitleComposition
    │   ├── PurposeEditorialCollage
    │   └── PurposePrinciplesComposition
    ├── BrandTicker
    ├── ProductsSection
    │   ├── ProductsTitleLockup
    │   ├── ProductGrid
    │   │   └── ProductTile × 11
    │   └── ProductsActionBlock
    ├── TestimonialsSection
    │   └── TestimonialCard
    ├── FeaturedProductSection
    │   └── FeaturedProductComposition
    ├── FaqCommunitySection
    │   ├── FaqList
    │   └── CommunityActions
    └── SiteFooter
        ├── FooterInformationField
        └── FooterClosingStrip
```

Shared primitives remain limited to `CtaLink`, `EdgeCtaLink`, `BrandLogo`, `BrandBadge`, `ManifestImage`, `NavigationLink`, `EditorialMediaTile`, `ProductTile`, `TestimonialCard`, `CarouselControls`, `FaqItem`, `SectionLabel`, and `FooterLinkGroup`. Parents own coordinates; primitives own semantics and visual variants. Do not add a generic `Section`, `Card`, `Button`, or `Decoration` abstraction unless two measured contracts are demonstrably identical.

## Normal Flow, Positioning, and Layer Ownership

| Section | Normal-flow structure | Section-local positioned structure | Layers | Clipping and overlap contract |
| --- | --- | --- | --- | --- |
| Announcement | Message and optional action phrase centered inside the fixed band | None | `L0`, `L6` | Keep all content within 60 px; no clipping |
| Header | Navigation container; left group, centered logo, right group | Only exact desktop logo alignment may use a local grid overlay if normal grid placement cannot reach measurements | `L0`, `L3`, `L4`, `L6` | No clipping; no sticky behavior inferred |
| Hero | Semantic headline followed by support/action content in reading order | Display lockup, jar, nut bed, vegetarian mark, and action-row placement within a hero-local reference plane | `L0`, `L3`–`L7` | Headline behind jar; nuts above jar; all overflow remains hero-owned |
| About | Belief copy in normal reading order after media semantics | Badge, granola card, badge sheet, edge CTA, rotated About control on an about-local plane | `L0`–`L7` | Badge crosses y=925; media crosses hard y=1176 transition; do not clip these intended overlaps |
| Purpose | Heading, support copy, principle copy, and lower copy preserve DOM reading order | Title-side illustrations, editorial media tiles, vertical annotations, bread-overlap CTA, lower media and CTA | `L0`, `L2`–`L7` | Media/CTA overlaps remain local; no global offset compensation |
| Ticker | One semantic statement line | Repeated visual text spans only if needed to match edge clipping | `L0`, `L6` | Horizontal clipping is local; no animation inferred |
| Products | Title, ordered product list, statement, CTA | Edge oats/grains; measured row placement may use explicit grid-area/offset rules | `L0`, `L2`–`L7` | Clip edge decoration at section/canvas edges; never clip product tiles |
| Testimonials | Quote, attribution, rating, controls in card reading order | Card placement and brownie corner fragments | `L0`–`L7` | Fragments overlap card corners; controls remain card-owned and keyboard reachable |
| Featured product | Product claim remains readable in DOM | Entire jar/baker/badge/nut collage on a section-local plane | `L0`–`L7` | Preserve jar/lid/nut/baker order; shared peach background does not merge ownership with neighbors |
| FAQ | Heading, three disclosures, then community actions | Upward FAQ label and lower-right baker | `L0`, `L2`–`L7` | Label overlaps section top by 41 px; baker stays FAQ-owned and clips at footer start if required |
| Footer | Three logical columns in source order and closing strip | Botanical pattern only | `L0`, `L1`, `L3`, `L4`, `L6` | Pattern stays behind content and within navy information field |

## Section Reconstruction Specifications

### Announcement and Header

- `AnnouncementBar` owns the exact gold surface from y `0–60` and the `Order Fresh Today` segment. Treat the phrase as a configured link only under `P-027`; its occupied rectangle is still implemented for fidelity.
- `SiteHeader` owns y `60–176`. Use a measured 1010 px content container at x `215`, with the logo bounds at x `613`, y `91`, and the header Order Now text link at x `1110`, y `126`.
- Keep primary navigation semantic and in normal flow. An asymmetric three-column CSS grid is preferred over global absolute positioning: left links, a fixed center-logo track, and right links. Per-link spacing remains content/typography-owned.
- The logo is a `ManifestImage`/`BrandLogo`; the order action is an underlined anchor, not a pill.

### Hero

- Own y `176–925`; use a local `position: relative` reference plane whose source coordinate origin is the section top.
- Place `HeroDisplayLockup` at source bbox `(64,226,1298,551)` on `L3`; preserve deliberate three-line segmentation and right clipping.
- Coordinate the jar `(552,304,331,373)`, nut bed `(224,589,946,183)`, and their union envelope `(224,304,946,468)` rather than scaling either asset independently.
- Place the vegetarian mark `(1268,281,59,59)` at `L7`, without inferring certification semantics.
- Keep support copy `(365,840,489,38)` before the Order Now anchor in DOM order, while matching the measured CTA `(867,830,239,59)` through the hero-local action row.
- Preserve overlap contract `O-001`: headline `L3`, jar `L4`, nuts `L5`, CTA/mark `L7`.

### Brand Story

- Own y `925–1709`, including the white lead-in and navy band beginning at hard transition y `1176`.
- Establish an about-local stacking context; do not split the visual composition into two top-level sections.
- Place the composition envelope `(151,875,1145,765)`, round badge `(150,875,163,151)`, granola card `(218,950,518,636)`, badge-grid `(761,955,466,186)`, belief copy `(770,1225,532,302)`, edge Order Now `(0,1244,184,65)`, and rotated About control `(1071,1514,225,126)`.
- Preserve `O-002` and `O-003`: the round badge crosses the hero/about boundary, and the granola card spans the white/navy transition. These are section-local negative-top/absolute placements, not global page coordinates.
- Belief text and CTA labels remain semantic content above decoration. The edge CTA must remain focusable and must not be lost to local clipping.

### Purpose / Editorial

- Own y `1709–3650`, bounded by exact outer transitions.
- Build three subsection owners: `PurposeTitleComposition`, `PurposeEditorialCollage`, and `PurposePrinciplesComposition` so local coordinates remain independently tunable.
- Place the title composition `(221,1781,1026,622)` and its two character illustrations, title, support copy, green mark, and underline according to their asset/content records.
- Place bread tile `(215,2371,511,661)`, granola process tile `(755,2371,274,270)`, brownie tile `(925,2668,260,359)`, and bread CTA `(637,2697,239,59)`. Preserve `O-004`: CTA at `L5/L7` over bread `L4`.
- Expose `#values` on the principles block `(215,3094,1015,128)` while retaining the top-level `#purpose` target under `P-010`.
- Place lower product pair `(215,3308,289,153)`, lower-right copy/media union `(815,3237,381,357)`, and lower CTA `(210,3464,239,59)` without flattening them into a generic two-column layout.
- Vertical annotations remain text when the content register identifies them as readable; do not bake readable copy into decorative images.

### Brand Ticker and Products

- `BrandTicker` owns the exact y `3650–3711` gold band. Render a semantic statement line and clip only horizontal edge overflow; do not infer marquee motion.
- `ProductsSection` owns y `3711–5145`. Place the title lockup `(520,3787,400,100)`, product-grid envelope `(216,3930,992,967)`, statement `(231,4970,978,75)`, and CTA `(601,5085,238,59)`.
- Implement `ProductGrid` as an ordered list of exactly eleven slots. At 1440, row one uses x `216, 471, 726, 980`; row two uses x `343, 598, 853`; row three uses x `216, 471, 726, 980`. Tile widths are `227–228`, heights `319–320`, and row starts are y `3930`, `4252`, `4577`.
- Use explicit row groups or named grid areas so the middle row is centered by `127 px`; do not create a hidden/empty twelfth card because it changes accessibility, layout calculation, and diff evidence.
- Keep oats `(0,4143,268,641)` at `L2` and red grain `(1134,4090,306,702)` at `L2`, locally clipped by the products section/canvas edges and behind the grid.
- Only the first tile has confirmed visible product copy. The remaining content stays explicitly pending under `P-024`/`P-025`.

### Testimonials

- Own y `5145–5790` despite the shared peach/botanical field.
- Place the complete composition `(107,5188,1226,466)`, card `(221,5213,991,416)`, left brownie `(109,5188,235,208)`, right brownie `(1095,5222,238,205)`, quote/rating/attribution `(385,5314,664,219)`, and controls `(1019,5504,123,62)`.
- Keep semantic quote content in card flow; place corner fragments at `L7` relative to the card according to `O-006`.
- Render both 59 px controls for fidelity. With one confirmed testimonial, controls are visible but disabled; no autoplay, loop, swipe, or library is planned.

### Featured Product

- Own y `5790–6600`; create one section-local composition plane `(286,5800,849,744)`.
- Place upper tilted jar `(514,5815,350,363)`, lower jar `(527,6150,278,327)`, nut bed `(304,6400,706,148)`, round badge `(399,5932,163,163)`, left baker `(330,6113,181,337)`, right baker `(823,6270,254,262)`, and claim `(824,6082,276,127)`.
- Preserve `O-007` ordering: bakers and jars at `L4`, foreground nuts at `L5`, badge at `L7`, readable claim at `L6`. Do not merge this composition with testimonials or FAQ merely because their surfaces are visually continuous.

### FAQ / Community

- Own y `6600–7414`; the measured content union begins at y `6559`, so establish a local plane with permitted `-41 px` top overlap.
- Place heading `(215,6645,580,60)`, FAQ label `(1051,6559,161,58)`, three-row FAQ list `(215,6719,949,401)`, WhatsApp CTA `(219,7176,424,59)`, bottom Order Now `(697,7176,217,59)`, Follow Us `(219,7265,230,59)`, and whisking baker `(979,7030,356,377)`.
- Keep FAQ content first in DOM order, then action links. At the reference state all three answers are visible; use independent multi-open disclosures under `P-014`.
- Treat the gold FAQ pill as a non-interactive `SectionLabel` until `P-032` resolves. Preserve `O-008` and `O-009`; clip the baker at the hard footer boundary only when comparison proves it necessary.

### Footer

- Own y `7414–7820`: navy information field `(0,7414,1440,338)` and exact gold closing strip `(0,7752,1440,68)`.
- Place the content container `(203,7444,1028,283)` as a measured three-column layout: brand/contact `(203,7444,347,277)`, navigation `(639,7465,143,250)`, and legal/social `(878,7518,353,194)`.
- Paint the botanical field `(0,7580,1440,172)` at `L1` behind text and entirely inside the navy field.
- Keep footer content in logical source order; visual column placement must not use tabindex changes. Unknown links and details remain centralized under `P-012`/`P-013`.

## Tokenized Versus Unique Compliance Values

| Tokenize globally or by reusable variant | Keep section-specific / measurement-owned |
| --- | --- |
| Four structural colors and semantic color roles | All section y bounds and inferred ownership boundaries |
| `L0`–`L7` z-layer mapping | Element x/y coordinates and composition envelopes |
| Pill/circle conventions and repeated product/testimonial radii after measurement | Rotated About control bbox and angle |
| Typography roles, while preserving per-record metrics | Display lockup line segmentation and occupied geometry |
| Shared CTA semantic variants | Width, height, dot placement, orientation, and local CTA coordinates per instance |
| Repeated 11-tile radius and gold fill | Product row x positions, 127 px stagger, and 227/228 width corrections |
| Focus, reduced-motion, and pointer-inert decoration rules | Edge clipping, negative offsets, crop focal points, and overlap corrections |
| Fixed reference width, announcement height, ticker height, footer strip height | Header/about/purpose/products/testimonial/featured/FAQ section heights |

The provisional spacing scale may support internal gaps only after overlay validation. It must never replace a recorded source coordinate merely to create a cleaner system.

## Ordered Implementation Tasks

### P2-T07 — Global Shell and Canonical DOM

- **Purpose:** Establish the exact eleven-section page ownership model before local reconstruction.
- **Inputs:** Canonical section bounds, hard transitions, component architecture, layer tokens.
- **Preconditions:** Foundation, token entrypoints, centralized content/config records, and asset-manifest adapter from `P2-T01–P2-T06` exist.
- **Actions:** Create the page landmark tree in canonical order; assign stable section IDs and visual-delta keys; set the 1440 reference composition; encode section heights and hard surface transitions; create local stacking contexts only where this document requires them.
- **Future files/directories:** Page composition module, section module directories, geometry/reference data module, global token/style entrypoint.
- **Outputs:** Complete empty structural shell with all eleven ownership bands totaling 7820 px.
- **Validation:** 1440 screenshot and DOM inspection prove order, heights, total page extent, and transitions at y `60`, `1176`, `1709`, `3650`, `3711`, `7414`, `7752`.
- **Visual evidence:** Full-page baseline plus one-pixel horizontal transition probes.
- **Dependencies:** `P2-T01–P2-T06`.
- **Measurements:** All canonical `*-010` records; `M-ANNOUNCEMENT-001/002`, `M-ABOUT-001`, `M-PURPOSE-001`, `M-TICKER-001`, `M-PRODUCTS-001`, `M-FOOTER-001/002/003`.
- **Pending:** `P-021`, `P-022`, `P-023`.
- **Failure/recovery:** If inferred ownership boundaries cause drift, retain canonical DOM and adjust only the owning section height/offset; never move later sections with arbitrary page transforms.
- **Completion:** Eleven owners exist in order, heights reconcile, and no global overflow or z-index workaround is present.

### P2-T08 — Announcement, Header, and Hero

- **Purpose:** Reconstruct the opening conversion hierarchy and dominant hero composition.
- **Inputs:** Announcement/header/hero geometry, content records, manifest keys, CTA variants.
- **Actions:** Implement announcement copy/action, semantic navigation, measured logo placement, hero display lockup, coordinated jar/nut layers, mark, support line, and primary CTA; bind each to its measurement ID.
- **Outputs:** Complete y `0–925` structure.
- **Validation:** Compare section crops, component bboxes, overlap order, headline wrapping, and CTA/link rectangles at 1440.
- **Visual evidence:** Announcement, header, and hero overlay crops.
- **Dependencies:** `P2-T07`.
- **Measurements:** `M-ANNOUNCEMENT-020`; `M-SITE-HEADER-020/021/022`; `M-HERO-020/021/022/023/024/025/026` plus owning section records.
- **Pending:** `P-001`–`P-005`, `P-009`, `P-010`, `P-023`, `P-026`, `P-027`, `P-033`, `P-035`.
- **Failure/recovery:** Correct headline metrics before moving imagery; correct union envelope before independent asset transforms.
- **Completion:** Every opening element exists, semantic controls work with placeholders, and geometry is comparison-ready.

### P2-T09 — Brand Story

- **Purpose:** Reproduce the cross-boundary media and navy belief composition.
- **Inputs:** About geometry, overlap contracts `O-002/O-003`, story content/assets.
- **Actions:** Build local plane; implement badge, granola card, attribute badges, belief text, edge CTA, and angled control; preserve hard navy transition.
- **Outputs:** Complete y `925–1709` story owner.
- **Validation:** Measure every bbox and prove intended overflow remains visible while the edge CTA remains keyboard reachable.
- **Visual evidence:** About crop with transition and layer overlay.
- **Dependencies:** `P2-T08` for preceding boundary.
- **Measurements:** `M-ABOUT-001/010/020/021/022/023/024/025/026`.
- **Pending:** `P-001`, `P-003`–`P-009`, `P-023`, `P-026`, `P-032`, `P-033`, `P-035`.
- **Failure/recovery:** If local clipping hides the badge/card, remove only the about-local clipping rule; do not elevate assets globally.
- **Completion:** Both overlaps and all story controls match their ownership and measured envelopes.

### P2-T10 — Purpose / Editorial Story

- **Purpose:** Reconstruct the longest editorial section without flattening its art direction.
- **Inputs:** Purpose measurements, content/asset registers, `O-004`.
- **Actions:** Implement title composition, three principal media tiles, annotations, bread CTA overlap, principles anchor/copy, lower media pair, lower-right composition, and lower CTA in three local subsection planes.
- **Outputs:** Complete y `1709–3650` section and stable `#purpose`/`#values` targets.
- **Validation:** Compare title, tiles, principle block, lower compositions, CTAs, and exact outer transitions.
- **Visual evidence:** Full purpose crop plus title/editorial/lower subcrops.
- **Dependencies:** `P2-T09`.
- **Measurements:** `M-PURPOSE-001/010/020/021/022/023/024/025/026/027/028`.
- **Pending:** `P-001`–`P-003`, `P-005`, `P-006`, `P-009`, `P-010`, `P-023`, `P-026`, `P-031`, `P-035`.
- **Failure/recovery:** Tune subsection-local coordinates; never compensate one collage error by shifting the 1941 px section boundary.
- **Completion:** All editorial compositions, semantic text, anchors, and CTA overlaps are present and measurable.

### P2-T11 — Brand Ticker and Products

- **Purpose:** Implement the exact separator and measured 11-tile product composition.
- **Inputs:** Ticker/product geometry, product data, edge assets, reconciled 4–3–4 decision.
- **Actions:** Build static clipped ticker; title lockup; ordered eleven-slot grid; section-local edge decoration; statement; CTA.
- **Outputs:** Complete y `3650–5145` structure with 4–3–4 rows.
- **Validation:** Count eleven DOM/list items; compare all eleven bboxes individually; prove middle-row 127 px offset; verify no hidden twelfth slot; check decoration clipping and CTA.
- **Visual evidence:** Full product crop, row overlays, DOM count, and per-tile coordinate table.
- **Dependencies:** `P2-T10`, product content/config from `P2-T05`, asset treatment from `P2-T06`.
- **Measurements:** `M-TICKER-001/010/020`; `M-PRODUCTS-001/010/020/021/022/023/024/025/026/027/028/029/030/031/032/034/035/036/037`.
- **Pending:** `P-002`–`P-005`, `P-007`–`P-009`, `P-023`–`P-025`, `P-034`, `P-035`.
- **Failure/recovery:** If grid abstraction generates a fourth middle slot or rounds coordinates, switch to explicit row groups/named areas while keeping the ordered data list unchanged.
- **Completion:** Exactly eleven visible tiles occupy measured bboxes and all surrounding structure is owned and diff-ready.

### P2-T12 — Testimonials

- **Purpose:** Build the testimonial card and fidelity-visible control state.
- **Inputs:** Testimonial measurements, one confirmed content record, control assumptions.
- **Actions:** Implement card semantics, quote/rating/attribution, two disabled controls, and two overlapping brownie fragments.
- **Outputs:** Complete y `5145–5790` owner.
- **Validation:** Compare composition/card/fragments/content/control bboxes and verify controls remain visible, labelled, and disabled with one slide.
- **Visual evidence:** Testimonial overlay and keyboard-state capture.
- **Dependencies:** `P2-T11`.
- **Measurements:** `M-TESTIMONIALS-010/020/021/022/023/024/025`.
- **Pending:** `P-001`, `P-003`, `P-005`, `P-008`, `P-016`, `P-017`, `P-023`, `P-034`, `P-035`.
- **Failure/recovery:** Do not add synthetic testimonials to activate controls; preserve visible disabled state and log visual differences.
- **Completion:** The card is complete, semantic, and geometrically measurable without unsupported carousel behavior.

### P2-T13 — Featured Product

- **Purpose:** Reconstruct the layered hero-like product collage in its independent ownership band.
- **Inputs:** Feature geometry, asset manifest, `O-007`.
- **Actions:** Place jar stack, nut bed, badge, bakers, and claim on one section-local reference plane using manifest keys and stable layer order.
- **Outputs:** Complete y `5790–6600` owner.
- **Validation:** Compare union and individual bboxes, rotation, occlusion, and claim readability.
- **Visual evidence:** Feature overlay plus layer-isolation capture.
- **Dependencies:** `P2-T12`.
- **Measurements:** `M-FEATURED-PRODUCT-010/020/021/022/023/024/025/026/027`.
- **Pending:** `P-001`, `P-003`–`P-006`, `P-008`, `P-023`, `P-030`, `P-033`, `P-035`.
- **Failure/recovery:** Correct parent composition scale before individual offsets; never repair the union through unrelated section transforms.
- **Completion:** All seven visible sub-elements match section ownership, layer order, and source-space targets.

### P2-T14 — FAQ / Community

- **Purpose:** Reproduce the visible expanded FAQ state and community action composition.
- **Inputs:** FAQ geometry, content records, disclosure/control assumptions, overlaps `O-008/O-009`.
- **Actions:** Implement heading, label, three independently open FAQ items, three action anchors, and baker art; preserve upward label overlap and footer-edge treatment.
- **Outputs:** Complete y `6600–7414` owner.
- **Validation:** Compare all seven bboxes; verify all three answers visible in baseline; test disclosure keyboard semantics and CTA focus; verify label is not focusable.
- **Visual evidence:** FAQ overlay, open-state capture, keyboard/focus evidence.
- **Dependencies:** `P2-T13`, interaction wiring plan `P2-T16`.
- **Measurements:** `M-FAQ-010/020/021/022/023/024/025/026/027`.
- **Pending:** `P-002`, `P-003`, `P-006`, `P-009`, `P-011`, `P-012`, `P-014`, `P-015`, `P-019`, `P-020`, `P-032`, `P-034`, `P-035`.
- **Failure/recovery:** Keep disclosures semantic and adjust only presentation wrappers; do not flatten answers into decorative static text.
- **Completion:** Reference-visible state, semantic interactions, action placement, and boundary overlaps are all represented.

### P2-T15 — Footer

- **Purpose:** Complete the page with exact hard boundaries, three-column content, pattern, and closing strip.
- **Inputs:** Footer measurements, content/link configuration, logo/pattern manifest entries.
- **Actions:** Implement navy field, logical three-column content, botanical layer, and exact gold strip; reuse canonical navigation/link configuration.
- **Outputs:** Complete y `7414–7820` footer and full-page structural reconstruction.
- **Validation:** Compare footer start, all column bboxes, pattern envelope, strip transition, and document bottom; audit link semantics and DOM order.
- **Visual evidence:** Footer overlay and final full-page section-boundary capture.
- **Dependencies:** `P2-T14`.
- **Measurements:** `M-FOOTER-001/002/003/010/020/021/022/023/024/025/026`.
- **Pending:** `P-004`, `P-007`–`P-013`, `P-023`, `P-030`, `P-034`, `P-035`.
- **Failure/recovery:** Correct content/pattern layers independently; never move the exact y `7414` or `7752` boundaries to hide internal drift.
- **Completion:** Footer geometry closes at y `7820`, all content groups exist, and the entire page is ready for deterministic rendering.

## Geometry Ownership and Delegated Validation Set

The ledger baseline says 93 geometry records, but `docs/reference-measurements.md` currently exposes 94 unique `M-*` identifiers. This workstream maps all 94 rather than discarding `M-ANNOUNCEMENT-020`, which appears in the CTA register. The lead must reconcile whether the baseline count excludes that CTA-only record.

| Owner / task | Measurement IDs | Count | Validation responsibility |
| --- | --- | ---: | --- |
| Shell / `P2-T07` | `M-ANNOUNCEMENT-001`, `M-ANNOUNCEMENT-002`, `M-ANNOUNCEMENT-010`, `M-SITE-HEADER-010`, `M-HERO-010`, `M-ABOUT-001`, `M-ABOUT-010`, `M-PURPOSE-001`, `M-PURPOSE-010`, `M-TICKER-001`, `M-TICKER-010`, `M-PRODUCTS-001`, `M-PRODUCTS-010`, `M-TESTIMONIALS-010`, `M-FEATURED-PRODUCT-010`, `M-FAQ-010`, `M-FOOTER-001`, `M-FOOTER-002`, `M-FOOTER-003`, `M-FOOTER-010` | 20 | Full-page extent, ownership bands, hard transitions |
| Opening / `P2-T08` | `M-ANNOUNCEMENT-020`, `M-SITE-HEADER-020`, `M-SITE-HEADER-021`, `M-SITE-HEADER-022`, `M-HERO-020`, `M-HERO-021`, `M-HERO-022`, `M-HERO-023`, `M-HERO-024`, `M-HERO-025`, `M-HERO-026` | 11 | Component bboxes and hero overlap |
| Story / `P2-T09` | `M-ABOUT-020`, `M-ABOUT-021`, `M-ABOUT-022`, `M-ABOUT-023`, `M-ABOUT-024`, `M-ABOUT-025`, `M-ABOUT-026` | 7 | About-local composition and crossing assets |
| Purpose / `P2-T10` | `M-PURPOSE-020`, `M-PURPOSE-021`, `M-PURPOSE-022`, `M-PURPOSE-023`, `M-PURPOSE-024`, `M-PURPOSE-025`, `M-PURPOSE-026`, `M-PURPOSE-027`, `M-PURPOSE-028` | 9 | Editorial tiles, copy, and CTAs |
| Ticker/products / `P2-T11` | `M-TICKER-020`, `M-PRODUCTS-020`, `M-PRODUCTS-021`, `M-PRODUCTS-022`, `M-PRODUCTS-023`, `M-PRODUCTS-024`, `M-PRODUCTS-025`, `M-PRODUCTS-026`, `M-PRODUCTS-027`, `M-PRODUCTS-028`, `M-PRODUCTS-029`, `M-PRODUCTS-030`, `M-PRODUCTS-031`, `M-PRODUCTS-032`, `M-PRODUCTS-034`, `M-PRODUCTS-035`, `M-PRODUCTS-036`, `M-PRODUCTS-037` | 18 | Static ticker, all 11 tiles, decorations, statement, CTA |
| Testimonials / `P2-T12` | `M-TESTIMONIALS-020`, `M-TESTIMONIALS-021`, `M-TESTIMONIALS-022`, `M-TESTIMONIALS-023`, `M-TESTIMONIALS-024`, `M-TESTIMONIALS-025` | 6 | Card, fragments, content, controls |
| Feature / `P2-T13` | `M-FEATURED-PRODUCT-020`, `M-FEATURED-PRODUCT-021`, `M-FEATURED-PRODUCT-022`, `M-FEATURED-PRODUCT-023`, `M-FEATURED-PRODUCT-024`, `M-FEATURED-PRODUCT-025`, `M-FEATURED-PRODUCT-026`, `M-FEATURED-PRODUCT-027` | 8 | Composition union and seven sub-elements |
| FAQ / `P2-T14` | `M-FAQ-020`, `M-FAQ-021`, `M-FAQ-022`, `M-FAQ-023`, `M-FAQ-024`, `M-FAQ-025`, `M-FAQ-026`, `M-FAQ-027` | 8 | Content, disclosures, CTAs, label, baker |
| Footer / `P2-T15` | `M-FOOTER-020`, `M-FOOTER-021`, `M-FOOTER-022`, `M-FOOTER-023`, `M-FOOTER-024`, `M-FOOTER-025`, `M-FOOTER-026` | 7 | Fields, columns, pattern, strip |
| **Total mapped** | **Every unique current `M-*` identifier** | **94** | **Implementation owner assigned; desktop validation workstream performs independent rendered-coordinate comparison** |

The desktop pixel-validation workstream is delegated to verify rendered coordinates and tolerances independently for all mapped records; this document retains implementation ownership and may not treat that delegation as evidence of structural completion.

## Dependencies and Handoffs

- `P2-T07` requires foundation/tooling, content/config, and asset-manifest interfaces from `P2-T01–P2-T06`.
- `P2-T08–P2-T15` execute in visual order to keep section-boundary regressions attributable, but independent section modules may be built concurrently after `P2-T07` if exclusive file ownership is established by the lead.
- `P2-T11` blocks product-count acceptance; exactly eleven records and bboxes are non-negotiable.
- `P2-T14` consumes interaction semantics from `P2-T16` but owns FAQ geometry and baseline open state.
- `P2-T17–P2-T19` independently capture, compare, and ledger deltas after `P2-T15`; structural owners correct only their own section deltas.
- `P2-T20` audits runtime, accessibility, anchors, overflow, and evidence coverage after the full page exists.

## Acceptance Evidence

This workstream is implementation-ready when a future Phase 2 execution can produce:

- a DOM-order audit showing all eleven canonical owners and stable anchor IDs;
- a full-page 1440 screenshot measuring 7820 px before fidelity corrections;
- exact evidence for all hard transitions and footer end;
- section crops with local layer-isolation evidence for every `O-001`–`O-009` overlap;
- a coordinate report mapping every current `M-*` identifier to one rendered owner;
- an eleven-item DOM count and per-tile coordinate table proving 4–3–4 rows;
- CTA/control evidence for all thirteen entries in the Phase 1 CTA register;
- keyboard/focus evidence for header navigation, CTAs, testimonial controls, FAQ disclosures, and footer links;
- no horizontal overflow at 1440 and no global clipping workaround;
- a visual-delta entry for every material mismatch rather than an unsupported “visually similar” pass.

## Assumptions, Pending IDs, and Conflicts

### Assumptions

- Section heights are fixed compliance targets at the 1440 reference viewport; later responsive heights become content-driven without changing canonical DOM ownership.
- Normal-flow semantic content may be wrapped by positioned visual planes, provided DOM reading order and measurement ownership remain intact.
- The ticker is static because the screenshot does not prove animation.
- The testimonial controls remain visible and disabled with one confirmed record.
- All three FAQ answers are open in the deterministic 1440 baseline.
- Unknown assets use manifest-controlled temporary treatment; section components never reference screenshot crop filenames directly.

### Referenced pending IDs

`P-001`–`P-035` are all potentially consumed by the complete section reconstruction. The most direct structural dependencies are `P-001`–`P-017`, `P-019`, `P-020`, `P-021`–`P-027`, `P-030`–`P-035`. No item is resolved or added here.

### Conflicts requiring lead reconciliation

| Conflict ID | Issue | Evidence | Required lead decision |
| --- | --- | --- | --- |
| `SEC-R01` | Phase 2 ledger reports 93 unique geometry records; current geometry document exposes 94 unique `M-*` identifiers. | Unique-ID scan includes `M-ANNOUNCEMENT-020`, which exists in the CTA register but not a primary geometry table. | Confirm whether baseline counts exclude CTA-register-only records; retain implementation ownership for all 94 either way. |
| `SEC-R02` | `docs/component-architecture.md` contains one stale ownership-table phrase saying “12-tile grid,” while its primitives, reconciliation decision, and geometry authority require eleven. | `ARCH-R01`, `R-GEO-001`, and `M-PRODUCTS-022`–`032` prove eleven visible tiles. | Final Phase 2 synthesis must use exactly eleven in 4–3–4 and treat the stale phrase as superseded. |
| `SEC-R03` | The FAQ top and several lower sections use inferred ownership boundaries on a continuous surface. | Canonical bands are reconciled, but `M-FAQ-020` begins 41 px above the FAQ band and `O-008` assigns it locally. | Keep canonical bands and local overlaps; do not add visible boundaries or merge sections. |

No conflict blocks the workstream plan. Measured evidence already supplies the required implementation behavior pending lead ledger reconciliation.
