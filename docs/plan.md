# Frontend Reconstruction Plan

## Goals

- Reproduce `Webpage.png` as a responsive React frontend with pixel-level compliance at the 1440 × 7820 reference viewport.
- Preserve the reference's hierarchy, proportions, section heights, typography, colors, imagery, decorative artwork, CTA placement, and intentional whitespace without redesigning it.
- Produce a maintainable implementation whose temporary extracted assets can be replaced by production assets without changing component code.
- Use a measurable visual-validation loop rather than subjective “looks close” approval.

## Hard Constraints

- Treat `Webpage.png` as the primary visual source of truth and desktop acceptance baseline.
- Use the latest stable Vite, React, and Tailwind CSS versions available when implementation begins; record exact resolved versions in the future phase documentation.
- Keep the stack lean: React, Tailwind CSS, and browser APIs first; add a library only when a verified interaction or accessibility requirement justifies it.
- Do not redesign, omit, simplify, or normalize difficult visual details merely for implementation convenience.
- Keep photographic/illustrative extractions deterministic and semantic; never use hashes, sequence-only names, or generic names.
- Preserve responsive usability without reducing desktop reference fidelity.
- During this planning stage, retain only Git metadata, the supplied reference, and planning documents. Do not initialize npm, install dependencies, scaffold Vite, or create application source files.

## Reference Analysis

- **Reference canvas:** 1440 × 7820 pixels, representing one tall desktop landing page.
- **Global language:** warm cream and peach surfaces, dark navy content/footer bands, muted gold accents, editorial serif display type, compact sans-serif utility text, organic food photography, and hand-drawn bakery illustrations.
- **Header:** narrow announcement strip; centered navigation with logo; links for About, Why Us?, Values, FAQs, Products, and Order Now.
- **Hero:** oversized low-contrast stacked headline, central nut-and-seed chocolate-butter jar, foreground nuts, vegetarian mark, supporting line, and prominent navy Order Now pill.
- **Brand story:** overlapping product-card composition bridging cream and navy backgrounds, an “Order Now” edge label, granola package/bowl image, belief statement, icon badges, and angled About Us control.
- **Purpose/values:** illustrated title lockup, asymmetric editorial collage of bread, brownie, granola/cookie imagery, small captions, vertical annotations, and repeated gold Order Now pills.
- **Brand ticker:** thin gold statement band separating the editorial story from products.
- **Products:** pale peach field, “What We Bake” tab-like heading, three-row staggered 4–3–4 grid of eleven rounded product tiles, edge ingredient photography, one visible product label, explanatory copy, and centered CTA.
- **Testimonials:** white rounded card floating over an illustrated peach background, food fragments at its corners, rating stars, customer attribution, and previous/next carousel controls.
- **Product feature:** stacked nut-butter jars with foreground nuts, baker/character illustrations, circular logo badge, and short product claim.
- **FAQ/community:** underlined FAQ title, compact accordion-style questions and answers, FAQ pill, WhatsApp Community, Order Now, and Follow Us controls plus a baker illustration.
- **Footer:** dark navy block with logo/contact details, compact navigation columns, legal/registration details, and subtle botanical patterning.
- **Likely reusable primitives:** announcement bar, navigation, pill CTA, section shell, editorial image tile, badge/icon row, product tile, carousel control, accordion item, social/community pill, and footer link group.

## Technical Direction

- Use semantic React components arranged by page section, with repeated visual primitives extracted only after the reference establishes genuine reuse.
- Use Tailwind for layout, responsive states, typography, colors, borders, radius, and shadows. Express reference-derived design tokens as CSS custom properties exposed through Tailwind so measured values remain centralized and adjustable.
- Keep content, hrefs, asset paths, and repeated cards in typed local data structures to prevent markup drift while preserving section-specific composition.
- Prefer normal document flow, CSS Grid, Flexbox, aspect ratios, and bounded containers. Reserve absolute positioning for decorative layers whose measured relationship to a section is explicit.
- Scope decorative overflow to positioned section wrappers, use `overflow: clip` where appropriate, and provide breakpoint-specific offsets/scales rather than globally shrinking the desktop composition.
- Use native buttons, links, details/summary or accessible React disclosure logic, and CSS transitions. Implement only screenshot-supported behavior.
- Establish a single reference viewport mode at 1440 CSS pixels wide for deterministic desktop comparison before deriving tablet and mobile variants.

## Asset Strategy

- Create an asset inventory before UI implementation, classifying each visible item as photograph/product packshot, illustration, logo/mark, icon, texture/pattern, or CSS-reproducible decoration.
- Crop usable assets from `Webpage.png` only when practical. Because the screenshot may contain overlapping text/background pixels, mark contaminated crops for eventual replacement rather than masking quality limitations in code.
- Store temporary raster extractions in a future dedicated asset directory and prefer WebP for photographic crops with transparency-preserving PNG where required. Preserve source-resolution crops until final optimization.
- Name files by semantic role and section, for example `hero-nut-seed-choco-bliss.webp`, `hero-nut-spread-jar.webp`, `about-product-packaging.webp`, `purpose-bread.webp`, `purpose-granola.webp`, `purpose-brownie.webp`, `testimonial-cookie-left.webp`, `testimonial-cookie-right.webp`, `faq-nut-butter-jars.webp`, and `illustration-baker-left.webp`.
- Maintain one future asset manifest mapping semantic filename, source crop coordinates, intended component, crop contamination, transparency needs, replacement status, and production-asset destination. Components reference only the semantic filename or manifest key.
- Recreate simple rules, pills, rounded shapes, backgrounds, and non-branded ornaments in CSS when that yields sharper, more responsive output; do not redraw logos, food images, or distinctive illustrations as approximations.
- Record missing originals and uncertain ownership/licensing in `docs/pending.md`; temporary screenshot crops are reconstruction aids, not assumed production-cleared assets.

## Functional Assumptions

- Header navigation scrolls to matching page sections; “Order Now” links share one external ordering destination once supplied.
- “About Us” scrolls to or targets the brand-story/about section.
- FAQ rows behave as an accessible single- or multi-open accordion; the exact behavior remains pending because the still image cannot prove it.
- Testimonial arrows control a carousel, but the screenshot establishes only one slide; additional content and looping/autoplay policy remain pending.
- WhatsApp Community, Follow Us, footer social/contact links, and registration/legal references navigate externally once final URLs are confirmed.
- The mobile navigation collapses into an accessible menu because all desktop links cannot remain readable at narrow widths; its exact visual treatment will be derived from the brand language.
- No ecommerce cart, authentication, CMS, tracking, form submission, or complex ordering workflow is planned unless later evidence adds it.

## Responsive Strategy

- Lock the 1440-pixel desktop composition first, using measured section boundaries, container widths, and image positions from the reference.
- Validate representative widths independently: 1440 reference, 1280 desktop, 1024 tablet landscape, 768 tablet portrait, 390 modern mobile, and 320 narrow mobile.
- Preserve content order and narrative hierarchy while converting asymmetric desktop collages into intentional stacked or simplified-grid compositions on tablet/mobile.
- Keep decorative layers within section-local coordinate systems; scale, reposition, clip, or hide only non-essential edge decoration when it would overlap content or create horizontal scrolling.
- Use fluid type and spacing only within measured bounds. Set explicit breakpoint corrections where fluid scaling changes reference line wraps or CTA placement.
- Maintain tap targets of at least 44 × 44 CSS pixels, readable text, visible focus, logical keyboard order, and reduced-motion behavior without materially changing the reference appearance.
- Produce breakpoint-specific screenshots and treat each width as its own composition review, not an automatic by-product of desktop CSS.

## Pixel-Compliance / Visual Validation Strategy

- Use the repeating ledger cycle: **Reference → Implement → Render → Compare → Record delta → Correct → Repeat**.
- Establish a visual-delta ledger with IDs, viewport, section, expected measurement, observed measurement, pixel/color/type delta, severity, proposed correction, status, and verification screenshot.
- Render full-page screenshots at fixed viewport width, device scale factor, font-loading state, and browser version. Keep animation disabled and interactive state deterministic.
- Compare overall document height and section boundaries first, then major geometry, typography/line wrapping, asset crop/scale, colors, radius/shadows, and decorative offsets.
- Use 50% opacity overlays, edge alignment guides, rulers, and image-diff heatmaps where useful. Review both whole-page composites and section-level crops because small local errors can disappear in a tall-page diff.
- Define correction priority as: page/section geometry, primary typography, dominant imagery, CTA coordinates, local spacing, colors/effects, then minor decoration.
- Record measured deltas rather than relying on memory. Close a ledger item only after a fresh render confirms the correction did not regress adjacent sections or responsive widths.
- Desktop completion requires pixel-level agreement at the supplied viewport, with every material mismatch either corrected or explicitly accepted by the owner and linked to a pending/decision record. “Visually similar” is not sufficient.

## Phase 1 — Reference Decomposition & Foundation

### Objective

Convert the screenshot into a measurable reconstruction specification and establish the minimal technical/design foundation needed for reliable implementation.

### Scope

- Segment the 7820-pixel page into named sections with measured top/bottom boundaries, content bounds, background transitions, and overlap zones.
- Inventory typography roles, color swatches, radius/shadow styles, layout grids, decorative layers, and all visible assets.
- Define semantic component boundaries, design-token categories, content/data ownership, route/anchor conventions, and the visual-delta ledger format.
- Extract only viable temporary crops and document every crop in the asset manifest; flag assets requiring clean originals.
- When implementation is authorized, initialize the latest stable Vite + React project and Tailwind setup without adding unrelated dependencies.

### Deliverables

- `docs/phase-1.md` with measured reference map, section anatomy, implementation foundation, and phase acceptance checklist.
- Reference measurement sheet and section-boundary map for the 1440 × 7820 canvas.
- Semantic asset inventory/manifest and temporary extracted assets with replacement-safe names.
- Initial design-token specification covering color, type roles, spacing, radii, shadows, z-index layers, and responsive breakpoints.
- Initial visual-delta ledger template and deterministic screenshot settings.

### Decisions to make

- Select closest temporary font fallbacks after visual comparison and record confidence/metrics.
- Determine which decorative elements are CSS-native versus extracted assets.
- Confirm section anchor IDs and component/data boundaries.
- Choose screenshot tooling based on the implementation environment while keeping output deterministic.

### Validation criteria

- Every visible reference region belongs to a named section/layer and every non-CSS visual has an inventory entry.
- Measured section boundaries reconcile to the full 7820-pixel reference height.
- All asset filenames are deterministic, semantic, unique, and tied to a documented source region.
- Foundation choices support exact 1440-pixel rendering and do not commit to unsupported functionality.
- All unresolved source, font, URL, content, and interaction questions are represented in `docs/pending.md` or the phase ledger.

### Dependencies

- Supplied `Webpage.png`.
- Ability to render and inspect crops at original resolution.
- Owner input only for pending decisions that cannot be inferred visually.

### Inputs required for next phase

- Approved section map, token baseline, asset manifest, component architecture, temporary font decision, and clean list of Phase 2 blockers.

## Phase 2 — Structural UI Reconstruction

### Objective

Build the complete semantic page structure and desktop geometry so every section, content block, and interaction target exists in the correct visual order.

### Scope

- Implement section shells, background bands, containers, content flow, overlap relationships, repeated primitives, and reference-supported controls.
- Place semantic temporary assets through the manifest and establish their crop/fit behavior.
- Reconstruct desktop layout at 1440 pixels with measured widths, heights, coordinates, and z-index relationships.
- Wire anchors, CTA targets as configuration placeholders, accessible FAQ disclosure behavior, testimonial controls, and footer links without inventing backend flows.
- Establish baseline accessibility semantics and keyboard behavior before decorative refinement.

### Deliverables

- `docs/phase-2.md` with structural implementation tasks and section-level acceptance criteria.
- Complete desktop page skeleton containing all reference sections and visible content.
- Reusable primitives and local data/configuration for navigation, products, FAQs, testimonials, and footer links.
- First deterministic 1440-pixel full-page render and populated geometry-delta ledger.

### Decisions to make

- Resolve ambiguous content transcription where source pixels are unclear.
- Select the minimum interaction state model needed for FAQ, carousel, and mobile navigation.
- Determine exact section-level positioning strategy for overlaps and edge decoration.

### Validation criteria

- The page contains no missing sections, controls, text blocks, or major visual layers from the reference.
- Section order, gross heights, primary containers, and dominant asset coordinates align to the measurement sheet.
- Links and controls are semantic, keyboard reachable, and free of console/runtime errors.
- Structural CSS creates no unintended horizontal overflow at the reference width.
- Remaining mismatches are logged with measurable deltas and assigned to Phase 3 or a pending decision.

### Dependencies

- Phase 1 section map, tokens, asset manifest, content transcription, and architecture.
- Temporary asset crops sufficient to establish layout geometry.

### Inputs required for next phase

- Complete structural render, geometry ledger, confirmed desktop section heights, interaction skeleton, and prioritized list of visual discrepancies.

## Phase 3 — Visual Fidelity & Responsive Behaviour

### Objective

Bring the desktop reconstruction to high visual fidelity and derive deliberate tablet/mobile compositions that preserve hierarchy and brand character.

### Scope

- Tune typography metrics, exact line wrapping, colors, spacing, borders, radii, shadows, crops, image scale, and decorative placement against overlays/diffs.
- Replace broad structural approximations with measured local alignment while retaining maintainable section-local CSS.
- Implement tablet and mobile navigation, stacking, grids, collage transformations, image behavior, and decorative clipping/repositioning.
- Validate interactive visual states: focus, hover, pressed, accordion expanded/collapsed, carousel controls, and reduced motion.
- Optimize asset loading and responsive image delivery without changing visible crops at acceptance viewports.

### Deliverables

- `docs/phase-3.md` with fidelity and breakpoint work packages plus viewport acceptance checks.
- High-fidelity 1440-pixel desktop render with visual deltas reduced to minor, documented exceptions.
- Reviewed 1280, 1024, 768, 390, and 320-pixel compositions with no overlap, clipping of essential content, or horizontal scrolling.
- Updated visual-delta ledger with desktop and responsive findings linked to evidence screenshots.

### Decisions to make

- Confirm mobile-only composition choices that cannot be observed in the desktop reference.
- Approve any non-essential decoration hidden at narrow widths.
- Resolve temporary font metric compensation or switch to supplied production fonts.
- Determine carousel transition behavior once final testimonial count is known.

### Validation criteria

- Desktop line breaks, dominant colors, CTA positions, imagery crops, and section transitions agree with the reference under overlay review.
- Responsive layouts preserve content priority and brand feel while meeting readability and tap-target requirements.
- Absolute decorations remain section-bound and cannot cause content collision or page-width overflow.
- Visual behavior is stable after font and image loading and respects reduced-motion preferences.
- Every remaining mismatch is quantified, assigned, and either actionable in Phase 4 or blocked by a named pending item.

### Dependencies

- Phase 2 complete structure and first render.
- Adequate asset quality and selected fonts; owner decisions for any blocking mobile/content ambiguity.

### Inputs required for next phase

- Near-final renders at all acceptance widths, closed high-severity fidelity deltas, final integration configuration, and explicit list of remaining blockers/exceptions.

## Phase 4 — Pixel Validation, Integration & Final Hardening

### Objective

Close measurable visual deltas, connect approved external destinations, and harden the frontend for a production-ready handoff without regressions.

### Scope

- Run repeated whole-page and section-level overlay/diff passes at the 1440-pixel reference viewport until material deltas are closed.
- Revalidate each responsive viewport after desktop corrections and resolve cross-breakpoint regressions.
- Replace temporary hrefs/content/assets with approved production values where available while preserving semantic keys and layout contracts.
- Verify accessibility, keyboard flows, link safety, performance, asset optimization, build behavior, and browser consistency.
- Reconcile all phase ledgers, document accepted exceptions, and produce final evidence and handoff notes.

### Deliverables

- `docs/phase-4.md` with validation matrix, integration checklist, release criteria, and final exception policy.
- Final comparison screenshots, overlays/diffs, and closed visual-delta ledger.
- Verified external links/configuration and a production build free of errors.
- Final asset manifest showing temporary versus production replacements.
- Handoff record covering known exceptions, responsive decisions, and future replacement procedure.

### Decisions to make

- Owner acceptance for any irreducible discrepancy caused by unavailable fonts/assets or screenshot contamination.
- Final URLs, legal/contact details, carousel content, and FAQ behavior/content.
- Browser support floor and deployment target if not established earlier.

### Validation criteria

- The 1440-pixel render meets pixel-level compliance for all material geometry, typography, crop, color, effect, and decorative-placement checks.
- No open critical/high visual-delta items remain; accepted exceptions have owner approval and traceable evidence.
- All target widths pass layout, interaction, accessibility, and no-horizontal-overflow checks.
- Navigation, CTAs, FAQ, carousel, community/social, and footer destinations behave as approved.
- Production build completes cleanly, runtime has no console errors, and final artifacts preserve deterministic rendering.

### Dependencies

- Phase 3 near-final implementation and comparison evidence.
- Final production assets, font files/licensing, content, URLs, and owner decisions where available.

### Inputs required for next phase

- None. Any unavailable production input remains a documented post-handoff pending item with a replacement procedure and owner.

## Cross-Phase Ledger

- Maintain two linked ledgers: `docs/pending.md` for unresolved product/source decisions and a future visual-delta ledger for observed implementation mismatches.
- Use stable IDs (`P-###` for pending decisions and `V-###` for visual deltas) in phase files, commits, screenshots, and acceptance notes.
- Never close an item by assumption. Record evidence, decision source, date, resulting implementation constraint, and any follow-up.
- At each phase boundary, reconcile opened/closed items, identify blockers, and pass only explicit unresolved work into the next phase.
- Preserve baseline screenshots and comparison settings so later agents can reproduce prior results rather than restarting subjective review.

## Risks / Unknowns

- Screenshot-derived crops may include background, text, overlap, compression, or insufficient resolution and therefore cannot match clean production assets at all responsive sizes.
- Original font families and exact weights are unknown; metric differences can affect line wrapping and total page height substantially.
- The still reference does not reveal hover/focus states, accordion policy, carousel content/behavior, mobile navigation, or narrow-screen composition.
- External ordering, WhatsApp, social, contact, registration, and footer URLs/details are not fully legible or confirmed.
- Browser/font rasterization differences can create anti-aliasing deltas; comparison tooling must distinguish rendering noise from material geometry/type errors.
- The page's many overlaps and edge decorations can become brittle if implemented in global coordinates instead of section-local systems.
- Copyright and production-use permission for screenshot-extracted imagery, logos, illustrations, and fonts are unconfirmed.

## Definition of Done

- All four future phase documents can be expanded from this architecture without requiring unrecorded product or implementation decisions.
- The complete responsive page reproduces every visible section and material visual element from `Webpage.png` without redesign or unsupported simplification.
- The 1440-pixel reference render passes the documented pixel-compliance process, and all material deltas are corrected or formally accepted.
- Tablet and mobile viewports preserve hierarchy, readability, brand character, interaction accessibility, and layout integrity.
- Semantic assets are replacement-safe; final link/content configuration is centralized; the production build is stable and free of runtime errors.
- Pending and visual-delta ledgers are reconciled, with no silent assumptions or unowned critical blockers.

## Pending Items

- `docs/pending.md` is the authoritative decision ledger. Phase files may reference pending IDs but must not duplicate or silently resolve them.
- Items needed to begin a phase are reviewed at its entry gate; only genuinely blocking items stop work, while documented temporary assumptions may be used when reversible.
- Any new ambiguity discovered during implementation receives the next sequential ID before code is shaped around an assumption.
