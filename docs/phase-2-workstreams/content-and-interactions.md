# Phase 2 Content and Interaction Workstream

## Authority and Scope

This document is the Subagent 4 planning deliverable for `P2-W04`. It defines implementation ownership for `P2-T05` and `P2-T16` only. It does not implement application code, resolve pending items, or replace any Phase 1 authority.

Authority order:

1. `Webpage.png` at 1440 × 7820 is the visual source of truth.
2. `docs/content-typography-register.md` governs all 66 `C-###` records, confidence, visible wording, and deliberate desktop wraps.
3. `docs/component-architecture.md` governs DOM ownership, semantic controls, anchor assumptions, and supported interaction state.
4. `docs/reference-measurements.md` governs coordinates and occupied bounds.
5. `docs/pending.md` governs unresolved copy, URLs, and behavior.

Measured evidence overrides conventional UX patterns. No `Probable` or `Unclear` record becomes confirmed copy during Phase 2.

## Workstream Outcomes

- One centralized content model owns every registered text block without duplicating literals in section components.
- One centralized integration configuration owns every unresolved internal target and external destination.
- Exactly 11 product records preserve the measured 4–3–4 desktop arrangement; unknown products remain explicitly unknown.
- The 1440 reference state renders all three FAQ answers open through independent multi-open disclosures.
- The single confirmed testimonial renders with both visible arrow controls disabled.
- Native semantics, keyboard behavior, visible focus, and reduced-motion behavior are fixed before decorative tuning.
- Unsupported ecommerce, routing, remote-content, carousel, analytics, and animation behaviors remain absent.

## Evidence Classification Policy

Every content record retains these fields through implementation:

| Field | Allowed values / rule |
| --- | --- |
| `id` | Original stable `C-###` ID; never regenerated or inferred from array position |
| `value` | Source presentation, including observed punctuation and casing |
| `confidence` | `Exact`, `Probable`, or `Unclear`, copied unchanged from Phase 1 |
| `evidenceClass` | `Measured` or `Observed`, copied unchanged from the register |
| `role` | Original typography role |
| `deliberateLines` | Ordered line strings matching each authored `<br>` at 1440 |
| `wrapMode` | `fixed-1440`, `single-line-1440`, `segmented-lockup`, `rotated`, or `asset-owned` |
| `pendingIds` | Existing governing `P-###` IDs; never removed by implementation |
| `canonicalStatus` | `confirmed` only for `Exact`; `provisional` for `Probable`; `blocked-copy` for `Unclear` |

Implementation must render the source-visible wording for comparison while retaining its noncanonical status in data. Editorial correction, grammar normalization, capitalization changes, punctuation cleanup, or guessed completion is prohibited without owner evidence recorded in `docs/pending.md` by the lead.

## Complete 66-Record Ownership Map

| Record range | Count | Data owner | Component consumers | 1440 treatment | Confidence / pending safeguards |
| --- | ---: | --- | --- | --- | --- |
| `C-ANN-001` | 1 | `announcementContent` | `AnnouncementBar` | One fixed line with authored separator | Exact; action boundary and URL remain `P-027`; copy `P-035` |
| `C-NAV-001`–`C-NAV-007` | 7 | `primaryNavigation`, `brandContent`, `ctaInstances` | `SiteHeader`, footer navigation reuse | Preserve left/right groups, logo lockup, underline, and no-wrap labels | Exact; destinations `P-009`, `P-010`; brand/copy `P-004`, `P-035` |
| `C-HERO-001`–`C-HERO-003` | 3 | `heroContent`, `ctaInstances` | `HeroSection`, `HeroDisplayLockup`, `CtaLink` | Three display lines, one support line, one CTA; do not complete obscured third line | 2 Exact, 1 Unclear; typography `P-001`–`P-003`; URL `P-009`; copy `P-035` |
| `C-STORY-001`–`C-STORY-003` | 3 | `storyContent`, `ctaInstances` | `BrandStorySection`, `EdgeCtaLink`, `CtaLink` | Preserve six-line belief statement and angled About treatment | 2 Exact, 1 Probable; URL `P-009`; About intent `P-032`; copy `P-035` |
| `C-PURPOSE-001`–`C-PURPOSE-014` | 14 | `purposeContent`, `ctaInstances` | `PurposeSection`, title lockup, annotations, copy blocks, CTAs | Preserve all explicit lines, emphasis spans, rotations, and two Order CTAs | Exact/Probable unchanged; typography `P-001`–`P-003`; URL `P-009`; annotations `P-031`; copy `P-035` |
| `C-TICKER-001` | 1 | `tickerContent` | `BrandTicker` | One uninterrupted, clipped static line; no animation | Probable; punctuation/copy `P-035` |
| `C-PRODUCTS-001`–`C-PRODUCTS-005` | 5 | `productsContent`, `productSlots`, `ctaInstances` | `ProductsSection`, heading lockup, `ProductGrid`, `ProductTile`, CTA | Three-token heading, one known tile label, closing two-line statement, CTA | Exact except visual observations retained; catalog `P-024`, blank-state intent `P-025`, URL `P-009`, copy `P-035` |
| `C-TESTIMONIAL-001`–`C-TESTIMONIAL-003` | 3 | `testimonials` | `TestimonialCard`, `CarouselControls` | Two-line quote, five-star row, lowercase attribution; one item only | 2 Exact, 1 Probable; count/content `P-016`; behavior `P-017`; copy `P-035` |
| `C-FEATURE-001`–`C-FEATURE-002` | 2 | `featuredProductContent` plus asset metadata | `FeaturedProductSection`, packshot image | Three-line claim is DOM content; packshot lettering remains asset-owned | Exact claim, Probable asset lettering; `P-001`, `P-003`, `P-005`, `P-024`, `P-035` |
| `C-FAQ-001`–`C-FAQ-014` | 14 | `faqSectionContent`, `faqItems`, `communityActions`, `ctaInstances` | `FaqCommunitySection`, `FaqList`, `FaqItem`, action links | Heading/label, three numbered disclosures all open, three action links | Exact/Probable unchanged; URL `P-009`, `P-011`, `P-012`; behavior `P-014`; copy `P-015`, `P-026`, `P-032`, `P-035`; icons `P-034` |
| `C-FOOTER-001`–`C-FOOTER-013` | 13 | `footerContent`, canonical navigation, integrations | `SiteFooter`, brand/contact/legal blocks, link groups | Preserve logo lockup, compact navigation, and observed line structure | 9 Exact, 3 Probable, 1 Unclear; logo `P-004`; targets `P-009`, `P-010`, `P-012`; legal/contact `P-013`; copy `P-035` |
| **Total** | **66** | Central content/config modules | All eleven canonical page regions | All source records represented | **53 Exact, 11 Probable, 2 Unclear** |

### Explicit record inventory

The future coverage assertion uses this complete ID set, not range expansion or array length alone:

```text
C-ANN-001
C-NAV-001 C-NAV-002 C-NAV-003 C-NAV-004 C-NAV-005 C-NAV-006 C-NAV-007
C-HERO-001 C-HERO-002 C-HERO-003
C-STORY-001 C-STORY-002 C-STORY-003
C-PURPOSE-001 C-PURPOSE-002 C-PURPOSE-003 C-PURPOSE-004 C-PURPOSE-005 C-PURPOSE-006 C-PURPOSE-007
C-PURPOSE-008 C-PURPOSE-009 C-PURPOSE-010 C-PURPOSE-011 C-PURPOSE-012 C-PURPOSE-013 C-PURPOSE-014
C-TICKER-001
C-PRODUCTS-001 C-PRODUCTS-002 C-PRODUCTS-003 C-PRODUCTS-004 C-PRODUCTS-005
C-TESTIMONIAL-001 C-TESTIMONIAL-002 C-TESTIMONIAL-003
C-FEATURE-001 C-FEATURE-002
C-FAQ-001 C-FAQ-002 C-FAQ-003 C-FAQ-004 C-FAQ-005 C-FAQ-006 C-FAQ-007
C-FAQ-008 C-FAQ-009 C-FAQ-010 C-FAQ-011 C-FAQ-012 C-FAQ-013 C-FAQ-014
C-FOOTER-001 C-FOOTER-002 C-FOOTER-003 C-FOOTER-004 C-FOOTER-005 C-FOOTER-006 C-FOOTER-007
C-FOOTER-008 C-FOOTER-009 C-FOOTER-010 C-FOOTER-011 C-FOOTER-012 C-FOOTER-013
```

### Record-level special handling

- `C-HERO-001`: store the third line as explicitly incomplete source evidence; render only the observed glyph content or an asset-backed treatment approved by the lead. Never invent the obscured phrase.
- `C-STORY-002`: retain visible grammar for screenshot comparison and mark `provisional`; do not silently change `deserve`.
- `C-PURPOSE-001`, `C-PURPOSE-003`, and `C-PURPOSE-005`: remain provisional and linked to `P-031`.
- `C-TICKER-001`: remains static. Apparent edge clipping does not imply marquee behavior.
- `C-PRODUCTS-003`: is the only confirmed product label. It belongs to slot 1 unless the measurement/asset authorities map it differently; the lead must reconcile by measurement ID, not convention.
- `C-TESTIMONIAL-003`: preserve lowercase attribution and leading hyphen.
- `C-FEATURE-002`: is asset-owned package lettering and must not be duplicated as visible DOM text merely to inflate record coverage.
- `C-FAQ-005`: remains probable; preserve its two visible lines and observed grammar.
- `C-FOOTER-002`: remains `blocked-copy`; the unsafe building/name fragment must be visibly marked in centralized development data and must not be represented as owner-confirmed contact information.
- `C-FOOTER-010`, `C-FOOTER-011`, and `C-FOOTER-013`: remain provisional and cannot become production truth without `P-012`/`P-013` resolution.

## Planned Data and Configuration Shapes

These are language-neutral contracts for future implementation. Exact filenames are owned by the lead/tooling plan, but modules must remain separated by responsibility.

### Shared records

| Record | Required fields | Invariants |
| --- | --- | --- |
| `ContentRecord` | `id`, `value`, `confidence`, `evidenceClass`, `role`, `deliberateLines`, `wrapMode`, `pendingIds`, `canonicalStatus` | Every `C-###` appears exactly once; lines are data, not inserted ad hoc in JSX |
| `InternalTarget` | `key`, `labelRecordId`, `targetId`, `enabled`, `pendingIds` | Target ID must exist before link becomes enabled; no router |
| `ExternalDestination` | `key`, `href`, `openMode`, `enabled`, `pendingIds` | Unknown destination uses `href: null` and `enabled: false`; never `#`, fake domains, or executable placeholders |
| `CtaInstance` | `id`, `labelRecordId`, `variant`, `destinationKey`, `sectionId`, `measurementId`, `pendingIds` | Every Order Now instance resolves `order`; visual variant and geometry stay per-instance |
| `AccessibleImageUse` | `manifestKey`, `purpose`, `alt`, `decorative`, `pendingIds` | `decorative: true` requires empty alt and no redundant accessible name; final review `P-030` |

### Page-specific records

| Record | Required fields | Invariants |
| --- | --- | --- |
| `NavigationItem` | `id`, `labelRecordId`, `kind`, `targetKey`, `placement`, `pendingIds` | Header and footer reuse canonical target keys; visual order remains data-owned |
| `ProductSlot` | `id`, `position`, `row`, `column`, `measurementId`, `nameRecordId`, `assetKey`, `presentationState`, `pendingIds` | Exactly positions 1–11; row counts 4, 3, 4; only confirmed name is `C-PRODUCTS-003`; no inferred products |
| `TestimonialItem` | `id`, `quoteRecordId`, `authorRecordId`, `rating`, `sourceOrder`, `confirmed`, `pendingIds` | Initial array length is exactly one; rating exposes text equivalent “5 out of 5 stars” |
| `FaqItem` | `id`, `numberRecordId`, `questionRecordId`, `answerRecordId`, `confidence`, `defaultOpenAtReference`, `pendingIds` | Exactly three, stable order, all `defaultOpenAtReference: true`; missing copy never invented |
| `CommunityAction` | `id`, `labelRecordId`, `destinationKey`, `iconAssetKey`, `variant`, `pendingIds` | WhatsApp, order, and social remain separate semantic anchors; unresolved external actions disabled safely |
| `FooterGroup` | `id`, `label`, `links`, `pendingIds` | Internal navigation reuses canonical targets; no invented policy/legal links |
| `FooterContactItem` | `id`, `contentRecordId`, `kind`, `destinationKey`, `confidence`, `pendingIds` | Email/tel/social activation only after canonical value is confirmed; visible provisional copy is not automatically a live link |

## Canonical Navigation and Destination Plan

### Internal anchors

| Key | Visible source | Provisional target | Phase 2 behavior | Pending |
| --- | --- | --- | --- | --- |
| `home` | Footer `Home` | `#top` or document root | Lead selects one stable existing target; no duplicate element IDs | P-010, P-013 |
| `about` | Header/footer `About`, angled `About Us` | `#about` | Native anchor; About control uses same target | P-010, P-032 |
| `whyUs` | Header/footer `Why Us?` | `#purpose` | Native anchor to Purpose heading | P-010 |
| `values` | Header/footer `Values` | `#values` within Purpose | Anchor principles block; fallback to `#purpose` only until block ID exists | P-010 |
| `faq` | Header/footer `FAQs` | `#faq` | Native anchor to FAQ section | P-010 |
| `products` | Header/footer `Products` | `#products` | Native anchor to product section | P-010 |

Smooth scrolling is provisional under `P-010`; `prefers-reduced-motion: reduce` must force immediate navigation. Sticky headers, scroll spying, active-section state, client routing, and route transitions are excluded.

### External destinations

| Key | Consumers | Initial configured state | Pending |
| --- | --- | --- | --- |
| `order` | Announcement if confirmed, header, hero, story edge, purpose CTAs, products CTA, FAQ CTA, footer | One `href: null`, disabled/non-live destination shared by every instance | P-009, P-027 |
| `announcement` | Actionable announcement segment only if its boundary is confirmed | `href: null`, disabled; message still renders as text | P-027 |
| `whatsappCommunity` | FAQ community link | `href: null`, disabled/non-live | P-011 |
| `socialPrimary` | FAQ Follow Us | `href: null`, disabled/non-live | P-012 |
| `socialInstagram`, `socialFacebook` | Footer icons only when approved and present | `href: null`, disabled/non-live | P-012, P-034 |
| `email`, `phone` | Footer contact items | Non-live until canonical values are confirmed | P-013 |

Unknown links must remain visibly faithful but non-activating during structural reconstruction. Use an anchor only when a real internal target or approved external destination exists; otherwise render a non-interactive visual equivalent with `aria-disabled="true"` and no fake `href`, while preserving the same primitive styling contract for later activation. External links configured for a new tab must use `rel="noopener noreferrer"`.

## Exactly 11 Product Records

The content layer creates exactly these stable structural records and no twelfth placeholder:

| Positions | Row | Count | Content state |
| --- | ---: | ---: | --- |
| `product-01`–`product-04` | 1 | 4 | `product-01` carries `C-PRODUCTS-003` only if confirmed by geometry; all others explicitly unnamed |
| `product-05`–`product-07` | 2 | 3 | Unnamed, screenshot-faithful low-detail/blank presentation |
| `product-08`–`product-11` | 3 | 4 | Unnamed, screenshot-faithful low-detail/blank presentation |

Each record stores its final `M-PRODUCTS-###` slot identifier supplied by the section/geometry workstream. `nameRecordId` and `assetKey` are nullable. Empty-looking cards remain deliberate presentation states under `P-024` and `P-025`, not missing implementation. Product tiles remain non-interactive and receive no links, hover reveals, prices, stock, or ordering controls.

## Interaction State Plan

### FAQ reference state

- Use exactly three FAQ records in source order: records `003–005`, `006–008`, and `009–011`.
- At the deterministic 1440 comparison state, all three answers are expanded because all are visible in `Webpage.png`.
- Use independent disclosure state represented as a set of expanded IDs; multiple rows may remain open simultaneously.
- Prefer native `<details>/<summary>` when it can reproduce measured structure without browser-marker leakage; otherwise use a heading-contained native button with `aria-expanded`, `aria-controls`, and a uniquely identified answer region.
- Remove native marker visuals only while preserving the disclosure's accessible name and keyboard behavior.
- Enter and Space toggle the focused trigger; Tab order follows questions 1–3; toggling one item does not close another; focus remains on the trigger.
- The gold `FAQs` pill is a non-interactive section label and is not in the tab order under `P-032`.
- No search, filtering, deep-link state, remote FAQ data, or animated-height package.

### Testimonial reference state

- Create exactly one confirmed `TestimonialItem` from `C-TESTIMONIAL-001`–`003`.
- Render both previous and next buttons because they are visible in the reference.
- Set both native buttons to disabled when the collection length is one; expose descriptive names such as “Previous testimonial” and “Next testimonial”.
- Disabled controls remain visible at measured opacity/color but cannot receive activation or change state.
- Expose the five-star rating with a textual equivalent; decorative star glyphs are hidden from assistive technology if duplicate text is present.
- No autoplay, looping, swipe, pagination, timer, drag, remote reviews, or third-party carousel library.
- Future approved testimonials append to data without changing the card contract; manual finite navigation is the provisional behavior under `P-016` and `P-017`.

### Navigation, community, social, and footer

- Header and footer navigation use native anchors and the same centralized target map; no duplicated URL strings.
- The announcement remains plain text unless `P-027` confirms a link boundary and destination.
- Every Order Now visual instance resolves the single `order` destination key.
- WhatsApp Community and Follow Us use native external anchors only after approved destinations exist; branded icons require approved manifest keys under `P-034`.
- Footer contact/legal values render according to confidence but only confirmed URI-safe values become `mailto:`, `tel:`, or external links.
- The footer is a `footer` landmark. Internal link groups may be labelled `nav` regions only when the grouping has a meaningful accessible label; do not create empty or redundant navigation landmarks.
- The logo becomes a home link only when the `home` target is intentionally configured; its accessible name must not duplicate adjacent brand text.

## Semantic HTML, Keyboard, Focus, and Motion Contract

| Concern | Required implementation behavior | Acceptance evidence |
| --- | --- | --- |
| Document landmarks | One banner/header, one labelled primary `nav`, one `main`, one content-information `footer`; sections labelled by visible headings where possible | Accessibility tree/DOM inspection shows logical landmarks without duplicates |
| Heading order | One meaningful page-level heading; heading levels follow document hierarchy, never visual size | Automated heading audit plus manual outline review |
| Destination actions | Native anchors for valid destinations; buttons only for local state changes | DOM inspection shows no button used for navigation and no anchor used to toggle state |
| Keyboard order | DOM/source order follows announcement, header, sections, FAQ controls, actions, footer; no positive `tabindex` | Keyboard walkthrough reaches each enabled control once in narrative order |
| Focus | Every enabled interactive element has a visible focus indicator that is not clipped by section overflow | 1440 focus-state screenshots plus keyboard audit |
| Disabled unresolved actions | No fake navigable URL; disabled visual state is announced and cannot activate | Click/Enter tests produce no navigation or console error |
| Fragment navigation | Every enabled internal target exists exactly once and does not add an unnecessary tab stop | ID uniqueness check and keyboard/URL-fragment verification |
| FAQ | Expanded state is conveyed programmatically; all three open in baseline; toggles remain independent | Accessibility inspection plus all-open 1440 screenshot and toggle walkthrough |
| Testimonial | Quote/attribution semantics, textual rating, visible disabled arrows with one item | DOM/accessibility inspection and reference-state screenshot |
| Images/icons | Informative uses receive role-appropriate alt; decoration is empty-alt/hidden and non-focusable | Asset-use audit under `P-030`/`P-034` |
| Reduced motion | Disable smooth scrolling and nonessential transitions when preference is reduce | Emulated reduced-motion walkthrough shows immediate state/navigation behavior |
| Narrow controls | Future responsive implementation maintains at least 44 × 44 CSS px targets without changing desktop measured control boxes | Deferred responsive acceptance linked to architecture; Phase 2 introduces no conflicting markup |

## Explicit Unsupported Functionality

Phase 2 must not introduce:

- client-side routing, additional pages, sticky navigation, scroll spy, active-section highlighting, submenus, or route transitions;
- cart, checkout, quantity, pricing, inventory, authentication, accounts, product-detail links, filtering, search, selection, or hover-reveal product data;
- FAQ search, remote FAQ content, single-open enforcement, deep-linked FAQ state, or animation libraries;
- testimonial autoplay, looping, swipe/drag, pagination dots, timers, remote reviews, or carousel packages;
- CMS/API fetching, form submission, persistence, local storage, analytics, conversion tracking, campaign parameters, cookie consent, or experimentation;
- fabricated order, WhatsApp, social, legal, policy, email, telephone, or announcement destinations;
- inferred certification claims, invented product names, corrected source grammar, or promoted provisional footer details.

## Proposed Ordered Tasks

### P2-T05 — Establish Central Content and Configuration Records

**Purpose:** Build the reversible data/configuration foundation that represents all source copy, content confidence, line composition, navigation, CTAs, products, FAQs, testimonials, community actions, and footer details before repeated markup is implemented.

**Inputs:** All 66 content records; component architecture contracts; pending ledger; product 4–3–4 geometry; asset manifest keys; tooling-planner directory conventions.

**Preconditions:** Project initialization and module-path conventions from `P2-T01`–`P2-T04` are complete; final content/config filenames are agreed by the lead; no implementation component embeds source copy yet.

**Exact actions:**

1. Create the shared content, navigation, integration, product, FAQ, testimonial, community, and footer records using the contracts above.
2. Enter all 66 `C-###` records exactly once and run uniqueness/count checks.
3. Preserve all confidence, evidence, role, line, wrap, and pending metadata.
4. Create canonical internal target keys and unresolved external destination keys with safe disabled defaults.
5. Create every observed CTA instance and bind every Order Now instance to `order` while retaining per-instance variant and measurement ownership.
6. Create exactly 11 product slots in rows 4–3–4, with only confirmed content populated.
7. Create exactly three FAQ items, all open in the baseline configuration.
8. Create exactly one confirmed testimonial and its textual five-star rating.
9. Create community/footer records without inventing URLs or promoting provisional details.
10. Export read-only data consumed by section owners; keep layout classes and interaction state out of content modules.

**Future files/directories affected:** Only content/data/config modules chosen by the foundation workstream; no component styling or asset binaries.

**Outputs:** Complete centralized records; stable lookup by content ID; canonical link/CTA registry; 11 product slots; 3 FAQ records; 1 testimonial record; footer/contact confidence metadata.

**Validation procedures:**

- Assert 66 unique content IDs and totals of 53 Exact, 11 Probable, 2 Unclear.
- Assert no content ID is missing or duplicated.
- Assert all `<br>` records produce matching `deliberateLines` counts.
- Assert 11 products with row counts 4, 3, 4 and no invented names.
- Assert all Order Now CTA instances reference one destination key.
- Assert unknown external URLs are null/disabled and no fake URL exists.
- Assert exactly 3 FAQ items and 1 testimonial item.
- Search component/source files for duplicated registered copy after sections consume the data.

**Visual evidence required:** At implementation integration, section screenshots must show every source text block at its measured owner; exact line-wrap evidence is collected during the first 1440 render rather than closing typography deltas in this task.

**Dependencies:** `P2-T01`–`P2-T04`; section and geometry owners provide final module paths and measurement joins; asset workstream provides semantic icon/image keys.

**Related content IDs:** `C-ANN-001`; `C-NAV-001`–`007`; `C-HERO-001`–`003`; `C-STORY-001`–`003`; `C-PURPOSE-001`–`014`; `C-TICKER-001`; `C-PRODUCTS-001`–`005`; `C-TESTIMONIAL-001`–`003`; `C-FEATURE-001`–`002`; `C-FAQ-001`–`014`; `C-FOOTER-001`–`013`.

**Related pending IDs:** `P-001`–`P-005`, `P-009`–`P-017`, `P-024`–`P-027`, `P-030`–`P-032`, `P-034`, `P-035`.

**Failure/recovery behavior:** A count mismatch, confidence promotion, invented value, duplicate literal, twelfth product, fake URL, or missing pending reference fails the task. Restore from the Phase 1 register and regenerate only the affected data record; never patch the discrepancy in a consuming component.

**Completion criteria:** All 66 records and all repeated data structures are centrally represented, machine-countable, confidence-safe, reversible, and ready for section consumption with no unsupported behavior encoded.

### P2-T16 — Wire Supported Interactions and Accessibility Semantics

**Purpose:** Activate only screenshot-supported navigation and local controls while preserving the deterministic 1440 reference state and baseline accessibility.

**Inputs:** Completed `P2-T05`; implemented section landmarks from `P2-T07`–`P2-T15`; canonical target map; CTA registry; three FAQ records; one testimonial record; manifest icon purposes.

**Preconditions:** All eleven canonical sections exist in DOM order; every intended internal target has one stable ID; content records are consumed without duplication; CTA geometry exists; reference-visible controls are structurally present.

**Exact actions:**

1. Bind enabled header/footer/internal links to canonical fragment targets and leave unresolved external destinations non-live.
2. Apply one destination source to every Order Now instance; activate only when `order` has an approved URL.
3. Implement three independent FAQ disclosures with all answers open in the deterministic 1440 baseline.
4. Implement one testimonial state with both visible arrow buttons disabled.
5. Apply native landmark, heading, link, button, quotation, attribution, rating, list, and footer semantics.
6. Add accessible names to controls and approved informative imagery; hide decorative duplicates from the accessibility tree.
7. Provide visible, unclipped focus states and verify source-order keyboard traversal without positive `tabindex`.
8. Apply reduced-motion behavior to smooth scrolling and nonessential transitions.
9. Verify community/social/footer actions cannot navigate to fabricated destinations.
10. Confirm unsupported feature and dependency exclusions through source and package audits.

**Future files/directories affected:** Existing section/primitive interaction modules and global motion/focus styles selected by other workstreams; no router, service, persistence, or external integration module.

**Outputs:** Functional anchors; accessible three-item multi-open FAQ; visible disabled single-item testimonial controls; safe CTA/community/footer behavior; keyboard/focus/reduced-motion baseline.

**Validation procedures:**

- Keyboard-walk every enabled control using Tab, Shift+Tab, Enter, and Space where semantically applicable.
- Confirm all three FAQ answers are visible at baseline and independently toggle without closing siblings.
- Confirm both testimonial arrows are visible, disabled, named, and state-inert.
- Confirm every enabled fragment target exists exactly once.
- Confirm every Order Now instance resolves the same configuration key.
- Confirm external new-tab links, if any are approved, carry `noopener noreferrer`.
- Run automated accessibility checks, then manually inspect landmarks, heading order, accessible names, rating text, focus clipping, and decorative assets.
- Emulate reduced motion and confirm immediate fragment navigation/no nonessential transitions.
- Audit console/runtime output and source/package manifests for unsupported behavior or dependencies.

**Visual evidence required:** 1440 screenshots of the all-open FAQ state, testimonial card with disabled arrows, normal CTA states, and keyboard-focus states; reference overlay confirms controls remain at measured positions after semantic wiring.

**Dependencies:** `P2-T05`; structural tasks `P2-T07`–`P2-T15`; asset/icon purpose classification; desktop render task consumes the resulting deterministic state.

**Related content IDs:** Navigation/CTA records `C-ANN-001`, `C-NAV-001`–`007`, `C-HERO-003`, `C-STORY-001`, `C-STORY-003`, `C-PURPOSE-006`, `C-PURPOSE-014`, `C-PRODUCTS-005`, `C-FAQ-001`–`014`, `C-FOOTER-001`–`013`; testimonial records `C-TESTIMONIAL-001`–`003`.

**Related pending IDs:** `P-009`–`P-018`, `P-027`, `P-028`, `P-030`, `P-032`, `P-034`, `P-035`.

**Failure/recovery behavior:** If semantics alter measured geometry, retain native behavior and adjust only section-local presentation against the measurement authority. If a destination remains unknown, keep it non-live. If FAQ or testimonial behavior differs from the reference state, restore the deterministic state before capture. Remove any unsupported state/library rather than documenting it as an exception.

**Completion criteria:** Every reference-visible control exists with correct semantics and deterministic state; all three FAQ answers are open; testimonial arrows are visible and disabled with one slide; enabled links work, unresolved links are safe, focus is visible, reduced motion is honored, and no unsupported functionality exists.

## Dependencies and Cross-Workstream Handoffs

| Dependency | Needed from owner | This workstream returns |
| --- | --- | --- |
| Foundation/tooling | Final module paths, validation command conventions, test capability | Content/config contracts and exact record-count assertions |
| Section reconstruction | Final measurement joins, component owners, stable section IDs, complete CTA instance list | Content IDs, line metadata, target keys, state requirements |
| Asset extraction | Approved semantic icon/logo keys and informative/decorative classification | Accessible-use intent and content labels without filename coupling |
| Desktop validation | Capture-state contract and evidence naming | Deterministic all-open FAQ and single-testimonial state |
| Integration/QA | Audit command capabilities and requirement matrix | Acceptance checks, exclusions, blockers, and record-coverage evidence |

## Assumptions and Pending Authority

### Reversible Phase 2 assumptions

- Header and footer labels use provisional in-page anchors under `P-010`.
- Every Order Now treatment shares one unresolved destination under `P-009`.
- About Us points to `#about`, while the gold FAQ pill remains a label under `P-032`.
- FAQ behavior is independent multi-open, with all three open in the 1440 reference state under `P-014`.
- The testimonial collection contains only the visible item; arrows remain visible and disabled under `P-016` and `P-017`.
- Product cards are non-interactive; blank-looking tiles remain intentionally unpopulated under `P-024` and `P-025`.
- Unknown external destinations remain non-live and centralized under `P-009`, `P-011`, `P-012`, `P-013`, and `P-027`.
- Smooth scrolling is allowed only as a reversible enhancement and is disabled for reduced motion under `P-010`.

### Pending IDs referenced

`P-001`, `P-002`, `P-003`, `P-004`, `P-005`, `P-009`, `P-010`, `P-011`, `P-012`, `P-013`, `P-014`, `P-015`, `P-016`, `P-017`, `P-018`, `P-024`, `P-025`, `P-026`, `P-027`, `P-028`, `P-030`, `P-031`, `P-032`, `P-034`, `P-035`.

No pending item is resolved or added by this workstream.

## Conflicts Requiring Lead Reconciliation

| Conflict ID | Issue | Authority-based recommendation | Status |
| --- | --- | --- | --- |
| `CI-R01` | Architecture map describes one product label but does not prove which numbered slot owns `C-PRODUCTS-003`. | Join the content record to the measured tile containing the visible label using geometry/asset evidence; do not assume array position if the other workstreams map it differently. | Needs lead reconciliation |
| `CI-R02` | Unknown external destinations must look pixel-faithful, but native disabled anchors are not a standard semantic control. | Render a non-interactive styled equivalent with `aria-disabled` and no fake `href` until a real URL exists; activate the same primitive contract when configured. | Needs lead confirmation |
| `CI-R03` | `home` target is conceptually referenced in footer data but no explicit canonical `#top` owner is fixed. | Lead assigns one existing top-level target (`#top` or document root) before enabling Footer Home; do not create competing IDs. | Needs lead reconciliation |
| `CI-R04` | Native `<details>/<summary>` may introduce geometry/marker behavior inconsistent with measured FAQ rows. | Prefer native details only if styling preserves geometry; otherwise use button plus controlled region while retaining equivalent semantics. | Implementation-time evidence decision |

## Acceptance Evidence for Lead Validation

The lead can mark `P2-W04` validated when this document proves:

- all 66 `C-###` records have one owner and consumer path;
- confidence totals remain 53 Exact, 11 Probable, and 2 Unclear;
- deliberate 1440 wraps and segmented lockups are data-owned;
- exactly 11 product slots are specified in 4–3–4 rows with no invented products;
- all Order Now instances share one centralized destination contract;
- exactly three FAQ items default open for reference capture and permit multi-open behavior;
- exactly one testimonial exists and both visible arrow controls are disabled;
- navigation, community, social, and footer destinations remain centralized and reversible;
- semantic HTML, keyboard, focus, reduced-motion, disabled-link, and rating policies are decision-complete;
- unsupported functionality is explicitly excluded;
- `P2-T05` and `P2-T16` include purpose, inputs, preconditions, exact actions, outputs, validation, evidence, dependencies, pending IDs, recovery, and completion criteria;
- no pending item is silently resolved, and the four conflicts above are surfaced for lead reconciliation.

## Return Summary

- **Exclusive file:** `docs/phase-2-workstreams/content-and-interactions.md`
- **Proposed task count:** 2 (`P2-T05`, `P2-T16`)
- **Content coverage:** 66 of 66 records
- **Product coverage:** exactly 11 records in 4–3–4 rows
- **Interaction baseline:** 3 FAQ disclosures open; 1 testimonial; 2 visible disabled arrows
- **Pending IDs:** 25 existing IDs referenced; none added or resolved
- **Dependencies:** foundation paths, section measurement joins, asset-purpose keys, deterministic capture state, integration audit capabilities
- **Conflicts:** 4 lead reconciliation items (`CI-R01`–`CI-R04`)
