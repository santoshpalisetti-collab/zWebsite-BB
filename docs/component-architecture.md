# Component Architecture and Interaction Contract

## Document Authority

This document executes `P1-T08` for the 1440 × 7820 reference in `Webpage.png`. It fixes Phase 2 ownership, DOM order, semantic control policy, conceptual data boundaries, and interaction assumptions without defining implementation code.

Evidence terms are used consistently:

- **Measured:** directly established from source pixels or source metadata.
- **Observed:** plainly visible in the reference but not reduced to a final pixel measurement here.
- **Inferred:** the most conservative behavior or ownership interpretation supported by the still image.
- **Assumed:** a reversible implementation default required because the still image cannot establish intent; every assumption cites a pending ID.

Geometry in this document uses source-pixel coordinates with origin `(0, 0)`. The provisional section ranges below are architectural ownership envelopes, not replacements for `docs/reference-measurements.md`. Their boundary tolerance is `±8 px` unless the geometry analyst publishes a tighter measured value. Phase 2 must consume the final measurement IDs rather than copy provisional numbers.

## Architectural Invariants

1. The application is one document and one page route. No client router, cart, checkout, authentication, CMS, form workflow, analytics, or tracking system belongs to Phase 2. Analytics remains intentionally absent under `P-028`.
2. The DOM follows narrative reading order even where assets visually overlap section boundaries.
3. Every top-level section owns its surface, local stacking context, decorative overflow, content, and overlap geometry. There is no page-global decorative layer.
4. Normal flow, grid, and flex layout own readable content. Absolute positioning is limited to measured section-local media, patterns, edge decoration, and overlays.
5. All non-CSS imagery is addressed through semantic asset-manifest keys. Components never embed crop filenames or screenshot coordinates directly.
6. Repeated links and controls use shared semantic primitives; bespoke display lockups and editorial collages remain section-owned.
7. Desktop at 1440 CSS pixels is authoritative. Responsive DOM order remains identical; only visual arrangement changes under `P-018`–`P-020`.
8. Unknown copy, URLs, icon identity, image purpose, and interaction policy remain centralized and reversible under their pending IDs.
9. Decoration is non-interactive, excluded from the accessibility tree, and unable to intercept pointer events.
10. A component may create a local stacking context only when its recorded `L0`–`L7` layer relationships require one.

## Canonical DOM and Component Hierarchy

```text
AppShell
├── AnnouncementBar
├── SiteHeader
│   ├── BrandLogo
│   ├── PrimaryNavigation
│   │   └── NavigationLink × N
│   └── CtaLink[header-order]
├── MainContent
│   ├── HeroSection
│   │   ├── HeroDisplayLockup
│   │   ├── ManifestImage[hero-product]
│   │   ├── ManifestImage[hero-foreground-nuts]
│   │   ├── ManifestImage[vegetarian-mark]
│   │   └── CtaLink[hero-order]
│   ├── BrandStorySection
│   │   ├── EdgeCtaLink[story-order]
│   │   ├── BrandBadge
│   │   ├── StoryMediaCard
│   │   ├── AttributeBadgeList
│   │   └── CtaLink[about-link]
│   ├── PurposeSection
│   │   ├── PurposeTitleLockup
│   │   ├── EditorialMediaTile × N
│   │   ├── EditorialCopyBlock × N
│   │   └── CtaLink[purpose-order]
│   ├── BrandTicker
│   ├── ProductsSection
│   │   ├── ProductsTitleLockup
│   │   ├── ProductGrid
│   │   │   └── ProductTile × 11
│   │   └── CtaLink[products-order]
│   ├── TestimonialsSection
│   │   ├── TestimonialCard
│   │   └── CarouselControls
│   ├── FeaturedProductSection
│   │   ├── BrandBadge
│   │   ├── ManifestImage × N
│   │   └── FeaturedClaim
│   └── FaqCommunitySection
│       ├── FaqHeading
│       ├── SectionLabel[faq]
│       ├── FaqList
│       │   └── FaqItem × N
│       ├── CommunityActions
│       │   ├── CtaLink[whatsapp]
│       │   ├── CtaLink[order]
│       │   └── CtaLink[social]
│       └── ManifestImage[baker-decoration]
└── SiteFooter
    ├── FooterBrandBlock
    ├── FooterLinkGroup × N
    ├── FooterLegalBlock
    └── FooterClosingStrip
```

`AppShell` and `MainContent` are structural owners, not visible wrappers with independent geometry. Each named section is a direct child of `MainContent` so anchor targets, landmarks, screenshot cropping, and visual-delta ownership stay stable.

### Manifest key integration map

Phase 2 uses these exact manifest keys; it must not substitute ad hoc filenames or conceptual aliases:

| Component | Manifest keys consumed |
| --- | --- |
| `SiteHeader` | `brand.logo.header` |
| `HeroSection` | `hero.jar.nut-seed-choco`, `hero.nuts.foreground`, `hero.mark.vegetarian`, `hero.cta.dot` |
| `BrandStorySection` | `about.badge.round`, `about.granola.packaging-bowl`, `about.granola.scatter`, `about.attribute.badges`, `about.edge-order-tab`, `about.cta-dot` |
| `PurposeSection` | `purpose.illustration.eater.left`, `purpose.mark.green-loop`, `purpose.illustration.baker-scale.right`, `purpose.heading.underline`, `purpose.bread`, `purpose.granola`, `purpose.mark.vegetarian`, `purpose.brownie`, `purpose.blondie.left`, `purpose.brownie.right`, `purpose.cookie`, `purpose.biscotti`, `purpose.cta-dot` |
| `BrandTicker` | `brand-ticker.surface` |
| `ProductsSection` | `products.heading.tabs`, `products.tile.grid`, `products.tile.wheat-glyph`, `products.oats.edge`, `products.red-grain.edge`, `products.cta-dot` |
| `TestimonialsSection` | `testimonials.botanical.pattern`, `testimonials.brownie.left`, `testimonials.brownie.right`, `testimonials.card`, `testimonials.stars`, `testimonials.arrow.previous`, `testimonials.arrow.next` |
| `FeaturedProductSection` | `featured-product.badge.round`, `featured-product.jar.real-butter`, `featured-product.jar.nut-seed-choco`, `featured-product.nuts.foreground`, `featured-product.baker.left`, `featured-product.baker.right` |
| `FaqCommunitySection` | `faq.heading.underline`, `faq.row.rules`, `faq.label.dot`, `faq.community.whatsapp-icon`, `faq.social.instagram-icon`, `faq.order.cta-rings`, `faq.baker.whisk` |
| `SiteFooter` | `footer.logo.inverse`, `footer.botanical.pattern`, `footer.social.instagram-icon`, `footer.social.facebook-icon`, `footer.closing-strip` |

Text remains owned by stable `C-SECTION-###` records in `docs/content-typography-register.md`; geometry remains owned by stable `M-SECTION-###` records in `docs/reference-measurements.md`.

## Section and Anchor Map

| DOM order | Section ID | Component | Provisional source Y range | Evidence | Landmark / heading contract | Header mapping | Pending IDs |
| ---: | --- | --- | ---: | --- | --- | --- | --- |
| 1 | `announcement` | `AnnouncementBar` | `0–60` | Measured | Non-landmark status/promotional region; no heading required | Not a section target | `P-027`, `P-035` |
| 2 | `site-header` | `SiteHeader` | `60–176` | Observed | Page banner containing primary navigation | Persistent source of anchors | `P-009`, `P-010`, `P-018` |
| 3 | `hero` | `HeroSection` | `176–925` | Observed | First content section; hero display text supplies the page-level heading if transcription confirms semantic copy | No confirmed header label | `P-001`, `P-003`, `P-026`, `P-035` |
| 4 | `about` | `BrandStorySection` | `925–1709` | Inferred | Labelled by the visible belief/about composition; hidden accessible heading only if no visible phrase can label it without duplicating art | `About` → `#about`; `About Us` control → `#about` provisionally | `P-010`, `P-032`, `P-035` |
| 5 | `purpose` | `PurposeSection` | `1709–3650` | Measured outer bounds | Visible “our purpose…” lockup is the section heading; art-directed line breaks preserved | `Why Us?` and `Values` both map to distinct in-section anchors only after content ownership is confirmed; default mappings below | `P-010`, `P-031`, `P-035` |
| 6 | `brand-ticker` | `BrandTicker` | `3650–3711` | Measured | Narrative separator, not a heading or navigation target | None | `P-035` |
| 7 | `products` | `ProductsSection` | `3711–5145` | Observed | “What We Bake” lockup labels the section | `Products` → `#products` | `P-010`, `P-024`, `P-025`, `P-035` |
| 8 | `testimonials` | `TestimonialsSection` | `5145–5790` | Inferred | Accessible section label required; visible quote is not promoted to section heading | No confirmed header label | `P-016`, `P-017`, `P-035` |
| 9 | `featured-product` | `FeaturedProductSection` | `5790–6600` | Inferred | Visible product claim labels the section where suitable; otherwise use an accessible heading | No confirmed header label | `P-004`, `P-005`, `P-035` |
| 10 | `faq` | `FaqCommunitySection` | `6600–7414` | Inferred | Visible questions heading labels the section; the FAQ pill overlaps upward to y=6559 | `FAQs` → `#faq` | `P-010`, `P-014`, `P-015`, `P-032`, `P-035` |
| 11 | `site-footer` | `SiteFooter` | `7414–7820` | Measured outer bounds | Page content-information landmark; internal groups use headings only where visible/needed | Footer navigation reuses canonical targets | `P-012`, `P-013`, `P-035` |

### Canonical navigation mapping

The following mapping is **Assumed** under `P-010` and must live in navigation data, never in component conditionals:

| Visible label | Canonical target | Rationale | Resolution behavior |
| --- | --- | --- | --- |
| `About` | `#about` | Matching story/about composition is visible | Replace centrally if production destination is a separate page |
| `Why Us?` | `#purpose` | Purpose statement is the closest semantic target | If a more precise measured subheading exists, assign `id="why-us"` to that in-flow block without changing DOM order |
| `Values` | `#values` | Editorial principles content appears inside Purpose | `#values` is an in-section anchor on the principles copy block; fall back to `#purpose` until copy register confirms exact block |
| `FAQs` | `#faq` | Direct visible FAQ region | Stable unless owner confirms a separate page |
| `Products` | `#products` | Direct visible product grid | Stable unless owner confirms a separate page |
| `Order Now` | centralized external order URL | Repeated conversion action | Placeholder remains inert/non-production until `P-009` resolves |

Anchor targets receive scroll offset for the measured header height only if the header becomes sticky; stickiness is not established by the still image and must not be introduced without evidence. Smooth scrolling is an **Assumed** enhancement under `P-010`; reduced-motion preference disables animation and uses immediate navigation.

## Section Ownership and Visual Layers

| Component | Owned visible regions | Layer ownership | Overlap and clipping contract | Evidence / tolerance |
| --- | --- | --- | --- | --- |
| `AnnouncementBar` | Gold strip, message, possible actionable phrase | `L0`, `L6` | No overlap; text stays inside the 60 px band | Band is Measured; internal alignment Observed, `±4 px` |
| `SiteHeader` | White header, centered logo, two navigation groups, order link | `L0`, `L4`, `L6` | Header clips nothing; logo and links remain in normal flow at desktop | Observed, `±8 px`; behavior pending `P-010`, `P-018` |
| `HeroSection` | Background display lettering, jar, nuts, veg mark, support line, CTA | `L0`, `L3`–`L7` | Display lockup behind product; nuts and CTA above product/background as recorded by measurements; all decoration section-local | Observed, major rectangles `±6 px`; copy/assets pending `P-004`–`P-008`, `P-026` |
| `BrandStorySection` | Circular badge, icon row, granola media card, navy belief panel, edge Order Now, About Us | `L0`–`L7` | Owns white-to-navy transition and every crossing element; edge CTA remains keyboard reachable and must not be clipped | Inferred ownership, `±8 px`; control intent pending `P-032` |
| `PurposeSection` | Title lockup, figures, food tiles, annotations, principle copy, lower CTA | `L0`, `L2`–`L7` | Each editorial tile is anchored to the section composition; vertical annotations remain semantic text if legible, not baked into decoration | Observed, `±8 px`; copy pending `P-031`, `P-035` |
| `BrandTicker` | Gold separator and continuous statement | `L0`, `L6` | Clips only repeated/overflowing ticker copy when reference measurement requires it; no implied animation | Measured band, `±2 px`; motion is unsupported |
| `ProductsSection` | Peach surface, title pills, 12-tile grid, ingredient edges, statement, CTA | `L0`, `L2`–`L7` | Grid remains content-owned; edge ingredients clip at section boundary and never alter grid geometry | Grid count Observed; `±6 px`; content pending `P-024`, `P-025` |
| `TestimonialsSection` | Botanical field, brownie corners, white card, quote, rating, author, arrows | `L0`–`L7` | Card owns controls; corner fragments are decorative; quote and attribution remain in normal reading order | Observed, `±6 px`; behavior pending `P-016`, `P-017` |
| `FeaturedProductSection` | Botanical continuation, jars, nuts, bakers, badge, claim | `L0`–`L7` | Own section-local composition despite shared peach surface; product claim remains readable above decoration | Inferred boundary, `±8 px`; assets pending `P-004`–`P-008` |
| `FaqCommunitySection` | FAQ heading/list, section label, three action pills, baker illustration | `L0`, `L2`–`L7` | FAQ content precedes actions in DOM; baker is decoration unless asset review proves informative | Observed, `±6 px`; semantics pending `P-014`, `P-015`, `P-030`, `P-032` |
| `SiteFooter` | Navy field, botanical pattern, logo/contact, nav groups, legal/social, gold close | `L0`, `L1`, `L3`, `L4`, `L6` | Pattern is local and non-interactive; closing gold strip belongs to footer | Observed, `±8 px`; copy/URLs pending `P-012`, `P-013` |

## Reusable Primitive Boundaries

| Primitive | Extraction rule | Required responsibilities | Explicit non-responsibilities |
| --- | --- | --- | --- |
| `CtaLink` | Reused for every pill-shaped destination link | Native anchor semantics, variant styling, focus state, optional icon slot, safe external-link policy, minimum accessible name | Does not decide destination, analytics, tracking, disabled behavior, or section positioning |
| `EdgeCtaLink` | Story edge label has a distinct measured orientation/placement | Wraps `CtaLink` semantics with section-owned edge layout | Not a generic page-edge control; not reused unless another measured edge treatment matches |
| `BrandLogo` | Header/footer share brand identity | Resolve manifest key and accessible home-link label | Does not embed source filename; inverse visual treatment stays asset/token-driven |
| `BrandBadge` | Round mark visibly repeats | Resolve one shared manifest record if asset analysis confirms visual identity | Does not approximate unavailable brand artwork |
| `ManifestImage` | All non-CSS raster/vector visuals | Resolve semantic asset key, dimensions/aspect contract, fit/focal metadata, alt/decorative policy | Does not own layout coordinates, crop source coordinates, or fallback copy |
| `NavigationLink` | Repeated header/footer internal destinations | Native anchor behavior, current focus state, centralized target data | No router semantics or active-route state on a single page |
| `EditorialMediaTile` | Purpose collage repeats photo + optional label/caption | Own media frame, manifest reference, caption association, measured fit | Does not generalize the collage layout; parent owns coordinates |
| `ProductTile` | Exactly 11 repeated rounded grid positions are visible in a staggered 4–3–4 arrangement | Own tile surface, optional product label/media state, accessible text if interactive | Non-interactive by default; no hover reveal, product page, or ordering action until `P-024`/`P-025` resolves |
| `TestimonialCard` | Independent semantic content unit | Quote, attribution, rating description, current-slide identity | Does not implement carousel transitions or source additional slides |
| `CarouselControls` | Two visible arrow controls imply previous/next behavior | Native buttons, labels, disabled state, keyboard activation | No autoplay, looping, swipe, pagination, or library dependency without `P-016`/`P-017` resolution |
| `FaqItem` | Repeated question/answer disclosure | Native or equivalent accessible disclosure semantics, focus, expanded state, heading association | Does not decide single-open policy or supply missing answers |
| `SectionLabel` | Small gold FAQ pill is visually label-like | Presentational/semantic label only under current assumption | Must not be rendered as a button unless `P-032` confirms interaction |
| `FooterLinkGroup` | Repeated compact footer columns | Group heading and list semantics, canonical links | Does not duplicate URL strings or invent legal destinations |

No generic `Section`, `Card`, `Button`, or `Decoration` abstraction is required in Phase 2 unless two concrete owners share the same measured rendering contract. Avoiding premature wrappers preserves section-specific pixel control.

## Content and Asset Ownership Matrix

| Content/asset class | Authoritative owner | Consumer(s) | Contract |
| --- | --- | --- | --- |
| Canonical copy strings | Central page-content data | All sections | Preserve confidence and deliberate line-break metadata; unresolved punctuation/case cites `P-035` |
| Display lockup segmentation | Owning section | Hero, purpose, products | Section-owned line/spans because segmentation is visual art direction, not reusable prose formatting |
| Navigation labels/targets | Navigation data | Header and footer | One canonical target per item; mappings remain reversible under `P-010` |
| External URLs | Integration configuration | CTAs, community, social, footer | One key per destination; unknown URLs never duplicated in markup |
| Order URL | `externalLinks.order` concept | Announcement, header, hero, story, purpose, products, FAQ | Single source under `P-009`; every Order Now instance uses it |
| Asset identity and replacement metadata | Asset manifest | `ManifestImage` and section owners | Semantic keys only; no component references crop coordinates or temporary filenames |
| Alt/decorative intent | Asset manifest plus section usage override | All imagery | Final review under `P-030`; decorative images have empty alt and no redundant accessible name |
| Product records | Products data | `ProductGrid`, `ProductTile` | Exactly 11 measured positional slots for reference fidelity; unknown product identity remains nullable/pending under `P-024`/`P-025` |
| FAQ records | FAQ data | `FaqList`, `FaqItem` | Preserve source order, confidence, open-state default, and pending IDs |
| Testimonial records | Testimonial data | `TestimonialsSection`, `TestimonialCard` | Only visible slide is confirmed; future records append without changing card markup |
| Footer content | Footer data | `SiteFooter`, groups | Contact/legal text may be placeholder/unclear and cites `P-013`; no invented details |
| Layer coordinates | Measurement records | Owning sections | Stable measurement IDs and parent anchors drive Phase 2 implementation and visual delta checks |

## CTA Taxonomy

All destination CTAs are anchors, not buttons. Buttons are reserved for controls that change local interface state.

| CTA role | Primitive / variant | Location | Destination source | Evidence and uncertainty |
| --- | --- | --- | --- | --- |
| Announcement action | `CtaLink` / `announcement-inline` | Announcement | Configured announcement href | Actionable boundary and URL Assumed, `P-027` |
| Header order | `CtaLink` / `header-underlined` | Header | `externalLinks.order` | Observed link styling; URL `P-009` |
| Primary order | `CtaLink` / `navy-pill` | Hero, products | `externalLinks.order` | Observed; URL `P-009` |
| Secondary order | `CtaLink` / `gold-pill` | Purpose and measured repeats | `externalLinks.order` | Observed; URL `P-009` |
| Story edge order | `EdgeCtaLink` / `navy-edge` | Brand story | `externalLinks.order` | Observed placement; URL `P-009` |
| About Us | `CtaLink` / `gold-angled` | Brand story | `#about` provisionally | Navigational intent Assumed, `P-032` |
| FAQ label | `SectionLabel` / `gold-label` | FAQ | None | Non-interactive Assumed, `P-032` |
| WhatsApp Community | `CtaLink` / `navy-community` | FAQ | `externalLinks.whatsappCommunity` | External behavior Assumed, `P-011` |
| FAQ order | `CtaLink` / `outlined-order` | FAQ | `externalLinks.order` | Observed; URL `P-009` |
| Follow Us | `CtaLink` / `navy-social` | FAQ | Central social destination or approved profile menu target | Destination Assumed, `P-012` |

Variants encode measured visual treatments, not behavior. All external links use the same security policy: when configured to open a new tab, pair `target="_blank"` behavior with `rel="noopener noreferrer"`; whether ordering and WhatsApp open a new tab remains data-owned under `P-009` and `P-011`.

Unknown destinations must not use fabricated production URLs. During structural reconstruction, use explicit non-production configuration values and prevent accidental deployment as live links; exact placeholder mechanics belong to Phase 2.

## Conceptual Data Contracts

These records define required fields and ownership. They are language-neutral specifications, not TypeScript interfaces.

### Shared records

| Record | Required fields | Rules / pending IDs |
| --- | --- | --- |
| `PendingRef` | `id`, `statusAtAuthoring` | Must reference an existing `P-###`; no component resolves status |
| `ContentText` | `value`, `confidence`, `sourceRole`, `deliberateLines`, `pendingIds` | Confidence is `Exact`, `Probable`, or `Unclear`; canonical ambiguity `P-035` |
| `AssetRef` | `manifestKey`, `purpose`, `alt`, `decorative`, `pendingIds` | `decorative=true` requires empty alt; final policy `P-030`; source rights `P-008` |
| `ExternalLink` | `key`, `label`, `href`, `openMode`, `pendingIds` | `href` may be unresolved but cannot be invented; keys centralize `P-009`, `P-011`, `P-012`, `P-027` |
| `AnchorLink` | `key`, `label`, `targetId`, `pendingIds` | Target must exist in DOM before link is enabled; mapping `P-010` |

### Page records

| Record | Required fields | Invariants |
| --- | --- | --- |
| `NavigationItem` | `id`, `label`, `kind`, `targetKey`, `placement`, `pendingIds` | `kind` is internal anchor or external destination; placement preserves observed left/right grouping |
| `CtaInstance` | `id`, `label`, `variant`, `destinationKey`, `sectionId`, `measurementId`, `pendingIds` | Repeated Order Now instances all use one destination key; geometry remains per-instance |
| `ProductSlot` | `id`, `position`, `name`, `assetKey`, `presentationState`, `pendingIds` | Positions `1–11` are stable and map to measured tile IDs; unknown content remains explicitly unknown; `P-024`, `P-025` |
| `TestimonialItem` | `id`, `quote`, `author`, `rating`, `sourceOrder`, `pendingIds` | Only reference-visible item is confirmed; `rating` must expose a textual equivalent; `P-016` |
| `FaqItem` | `id`, `question`, `answer`, `confidence`, `defaultOpen`, `pendingIds` | Source order stable; missing content not invented; behavior `P-014`, copy `P-015` |
| `CommunityAction` | `id`, `label`, `iconAssetKey`, `destinationKey`, `variant`, `pendingIds` | Branded icons require approved assets under `P-034`; destinations `P-011`, `P-012` |
| `FooterLink` | `id`, `label`, `destinationKey`, `confidence`, `pendingIds` | Unknown legal/contact destinations stay unresolved under `P-013` |
| `FooterGroup` | `id`, `heading`, `links`, `pendingIds` | Group order and column ownership follow screenshot measurement |
| `DecorativeLayerItem` | `id`, `assetKeyOrCssRole`, `layerId`, `measurementId`, `responsivePolicyKey`, `pendingIds` | Parent section is mandatory; never focusable; responsive uncertainty `P-019`, `P-020` |

## Semantic HTML and Control Policy

| UI concern | Required semantic policy | Keyboard / accessibility policy | Uncertainty |
| --- | --- | --- | --- |
| Page title | One page-level heading derived from the hero or first confirmed meaningful heading | No heading levels chosen solely for visual size | Exact copy `P-035` |
| Header navigation | `nav` landmark with an accessible label and list of links | Native Tab/Enter behavior; visible focus must fit reference treatment | Destinations `P-010`; mobile `P-018` |
| Logo | Home anchor only if a home destination is intentionally configured | Accessible brand/home name; image alt avoids duplicated adjacent text | Asset `P-004`, alt review `P-030` |
| Sections | Semantic `section` only when labelled; otherwise neutral structural container inside `main` | Each navigated section has a stable focusable-by-fragment target without adding tab stops | Copy `P-035` |
| CTA destinations | Native anchors | Enter activates; no Space-only button behavior; external destination announced only where useful | URLs `P-009`, `P-011`, `P-012`, `P-027` |
| Product tiles | Non-interactive list/grid content by default | Must not be focusable merely because cards are visually prominent | Intent `P-024`, `P-025` |
| Testimonial quote | Semantic quotation with attribution | Rating has a text equivalent; hidden slides, if added, are excluded from reading/focus order | Count `P-016` |
| Carousel arrows | Native previous/next buttons | Descriptive names; disabled when only one slide; no autoplay; focus remains on activated control | Behavior `P-016`, `P-017`; icons `P-034` |
| FAQ | Heading followed by disclosure list | Prefer native disclosure semantics or equivalent button + controlled region; focus remains on question trigger | Single/multi/default state `P-014`; copy `P-015` |
| FAQ pill | Non-interactive label under current assumption | Not focusable | Intent `P-032` |
| Social/community | Native external anchors | Branded icon receives text label; no icon-only control without accessible name | URLs `P-011`, `P-012`; icon `P-034` |
| Footer | `footer` content-information landmark; internal link groups are labelled navigation only when truly navigational | Logical source order follows visual columns without tabindex manipulation | Copy/URLs `P-012`, `P-013` |
| Decorative visuals | CSS background/pseudo-element or image with empty alt | `aria-hidden` where appropriate, non-focusable, pointer-events disabled | Final classification `P-030` |

Visible focus indicators may use reference colors and geometry but must not be removed. Target controls should provide a minimum 44 × 44 CSS-pixel interactive area at narrow widths. Reduced-motion preference disables smooth scrolling and any future non-essential transition. These are accessibility constraints, not inferred screenshot behaviors.

## Interaction State Assumptions

### Navigation and anchors

- **Observed:** Header labels and repeated footer labels indicate navigation.
- **Assumed (`P-010`):** Links target in-page anchors using the canonical mapping above.
- **Assumed (`P-018`):** Narrow layouts require an accessible compact menu; exact trigger, breakpoint, and open-panel design are deferred to the responsive specification. Desktop architecture exposes the same navigation data and does not duplicate links.
- **Not supported:** Sticky header, active-section highlighting, scroll spying, route transitions, or submenu behavior.

### Ordering and external destinations

- **Observed:** Multiple “Order Now” treatments represent one repeated conversion intent.
- **Assumed (`P-009`):** Every instance resolves one centralized order URL and uses link semantics.
- **Assumed (`P-011`, `P-012`, `P-027`):** WhatsApp, social, and announcement destinations remain independent centralized external-link keys.
- **Not supported:** Cart state, quantity controls, checkout modal, embedded storefront, lead form, or tracking (`P-028`).

### FAQ

- **Observed:** Three numbered questions with answers are visible, indicating disclosure-like content.
- **Assumed (`P-014`):** FAQ rows are accessible independent disclosures that permit multiple rows open. Reference-visible answers determine initial state only after geometry/content analysis; absent conclusive evidence, all rows start open at the 1440 comparison state because answers are visible in the reference.
- **Assumed (`P-015`):** Unclear wording remains data placeholders and does not alter component structure.
- **Not supported:** Search, filtering, deep-linked answers, animated height library, or remote content.

### Testimonials

- **Observed:** Previous/next arrow controls flank one visible testimonial card.
- **Assumed (`P-016`, `P-017`):** Data is carousel-ready but contains only the confirmed visible item. With one item, both controls are rendered for pixel compliance but disabled semantically; no slide transition occurs.
- **Assumed (`P-017`):** When additional approved items arrive, interaction is manual, finite by default, no autoplay, no looping, no swipe, and reduced-motion-safe.
- **Not supported:** Pagination dots, timers, drag physics, remote reviews, or third-party carousel package.

### Product grid

- **Measured:** Eleven rounded slots form a staggered 4–3–4 desktop composition, with one confirmed “Millet Brownie” label and largely blank/low-detail remaining slots.
- **Assumed (`P-024`, `P-025`):** Tiles are non-interactive presentation slots; blank-looking states are reproduced rather than populated with invented products.
- **Not supported:** Hover reveals, product detail navigation, filtering, add-to-cart, pricing, stock, or selection state.

### About and FAQ pills

- **Assumed (`P-032`):** “About Us” is a link to `#about`; the FAQ pill is a non-interactive section label. Their visual treatment alone must not determine button semantics.

## Phase 2 Module Guidance

Phase 2 should use the following ownership layout after Vite/React/Tailwind initialization is separately authorized. Names describe module boundaries and do not require exact filenames:

| Module area | Owns | Must not own |
| --- | --- | --- |
| Page composition | Canonical section order and top-level landmarks | Section-specific asset coordinates or content literals |
| Section modules | Section DOM, local layer wrappers, measured layout, lockup segmentation | External URL values, global asset filenames, unrelated sections |
| Primitive modules | `CtaLink`, navigation link, manifest image, carousel controls, FAQ item | Page composition, content sourcing, section coordinates |
| Content data | Visible copy, confidence, deliberate lines, repeated records | Layout classes, component state logic, source crop coordinates |
| Navigation/integration config | Anchor targets and centralized external URLs | Styling and rendering behavior |
| Asset manifest adapter | Semantic key resolution and asset metadata | Section positioning or replacement-specific component branches |
| Interaction state | FAQ expanded IDs, testimonial active index, mobile menu state | Persisted storage, server state, analytics, routing |
| Reference geometry | Measurement IDs and desktop targets consumed by sections | Runtime content or production URLs |

### Implementation sequencing constraints

1. Create the page and all section landmarks in canonical DOM order.
2. Establish centralized content, navigation, external-link, and asset-key records before repeating markup.
3. Implement inert structural content first; then add FAQ, testimonial, and mobile-menu state through native semantics.
4. Place readable content in normal flow before adding section-local decorative layers.
5. Bind every major desktop rectangle and CTA to a measurement ID before visual tuning.
6. Render the 1440 baseline before deriving responsive rearrangements.
7. Keep pending-backed defaults reversible through data/configuration; resolving a pending item must not require restructuring the page.

### State ownership

| State | Owner | Initial state | Persistence |
| --- | --- | --- | --- |
| Mobile navigation open/closed | `SiteHeader` | Closed | None; pending visual policy `P-018` |
| FAQ expanded items | `FaqCommunitySection` or `FaqList` | Reference-visible answers open; otherwise multi-open default | None; policy `P-014` |
| Testimonial active index | `TestimonialsSection` | `0` | None; content/behavior `P-016`, `P-017` |

No other application state is justified by the reference.

## Pixel-Compliance Handoff Rules

- Every top-level component must expose a stable section identifier and stable visual-delta section key.
- Every major asset, CTA, card, grid, and overlap must be traceable to a measurement ID; architecture names remain stable even if final coordinates change.
- Section-local layer wrappers must correspond to `L0-surface` through `L7-emphasis`; arbitrary global z-index values are prohibited.
- Deliberate line breaks are content metadata or section lockup structure, not incidental browser wrapping at 1440 pixels.
- Reusable primitives may not normalize per-instance width, radius, padding, icon placement, or orientation when measurements show real variation; variant tokens preserve those differences.
- Decorative assets crossing an apparent boundary remain owned by one section and are compared within that section’s crop.
- A Phase 2 visual mismatch must be logged against the owning section or primitive, not repaired by unrelated page-level offsets.
- Final geometry authority belongs to `docs/reference-measurements.md`; final asset identity belongs to `docs/asset-manifest.md`; this document governs ownership and behavior when those outputs are reconciled.

## Validation Matrix for P1-T08

| Requirement | Evidence in this document | Result |
| --- | --- | --- |
| Every visible region has one owner | Canonical hierarchy, section map, ownership/layer table | Satisfied architecturally; geometry reconciliation required |
| DOM order is fixed | Canonical hierarchy and section map | Satisfied |
| Section and anchor IDs are fixed | Section/anchor map and canonical navigation mapping | Satisfied with pending-backed target assumptions |
| Repeated behavior has one primitive | Reusable primitive table and CTA taxonomy | Satisfied |
| Content and asset ownership is explicit | Ownership matrix and conceptual contracts | Satisfied |
| Semantic controls are decision-complete | Semantic policy and interaction assumptions | Satisfied with pending-backed behavior defaults |
| External URLs are centralized | CTA taxonomy, ownership matrix, `ExternalLink` contract | Satisfied; values remain unresolved |
| Decorative layers remain local | Invariants, ownership table, pixel handoff rules | Satisfied |
| Unsupported functionality is excluded | Invariants and interaction “Not supported” lists | Satisfied |
| Phase 2 module boundaries are defined | Module guidance, sequencing, and state tables | Satisfied |

## Assumptions, Pending IDs, and Conflicts

### Referenced pending IDs

`P-001`, `P-003`, `P-004`, `P-005`, `P-006`, `P-007`, `P-008`, `P-009`, `P-010`, `P-011`, `P-012`, `P-013`, `P-014`, `P-015`, `P-016`, `P-017`, `P-018`, `P-019`, `P-020`, `P-024`, `P-025`, `P-026`, `P-027`, `P-028`, `P-030`, `P-031`, `P-032`, `P-034`, `P-035`.

### Lead reconciliation decisions

| Decision ID | Issue | Reconciled architecture position | Remaining pending authority |
| --- | --- | --- | --- |
| `ARCH-R01` | Earlier planning text assumed 12 product slots. Exact geometry and independent content inspection find 11. | Use exactly 11 `ProductTile` records mapped to `M-PRODUCTS-022` through `M-PRODUCTS-032` in a staggered 4–3–4 layout. | Product names/content remain P-024 and P-025. |
| `ARCH-R02` | Concurrent content, asset, token, and geometry records were unavailable during initial architecture authoring. | Phase 2 joins by canonical section ID; placement uses measurement IDs, images use manifest keys, and copy uses content IDs. No component embeds coordinates or filenames. | Individual unresolved values retain their existing pending IDs. |
| `ARCH-R03` | Purpose contains both `Why Us?` and `Values` navigation concepts but only one top-level section. | Keep one `PurposeSection`; map `Why Us?` to `#purpose` and expose `#values` on the principles block measured by `M-PURPOSE-025`. | Final navigation intent remains P-010. |
| `ARCH-R04` | The still image shows FAQ answers but cannot prove accordion policy. | Capture all three reference-visible answers open at 1440; use independent multi-open disclosures provisionally. | Owner policy remains P-014. |
| `ARCH-R05` | Carousel arrows are visible while only one testimonial is confirmed. | Keep arrows visible for pixel fidelity and disabled with one confirmed slide; retain carousel-ready data. | Content/behavior remain P-016 and P-017. |

No pending item is resolved by this document. No new pending ID is required.

## Phase 2 Acceptance Inputs

This architecture is joined to the Phase 1 handoff through:

- final section and major-element measurement IDs;
- final content-record IDs and confidence values;
- final asset-manifest keys and informative/decorative classifications;
- final token and responsive documents;
- deterministic visual-validation rules; and
- the five lead decisions above and their remaining pending authorities.

After reconciliation, Phase 2 can implement the complete structural page without choosing new section boundaries, DOM order, component ownership, URL storage, CTA semantics, interaction owners, or unsupported features.
