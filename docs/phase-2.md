# Phase 2 — Structural UI Reconstruction

## Objective

Initialize the latest stable Vite, React, and Tailwind CSS frontend; convert the Phase 1 authorities into a complete desktop implementation; extract only approved temporary screenshot assets; and produce the first deterministic 1440 × 7820 comparison render. Phase 2 ends with structural, content, asset, interaction, and evidence coverage—not with a claim of final pixel parity.

The implementation agent must follow the ledger loop `Reference → Implement → Render → Compare → Record delta → Correct → Repeat`. `Webpage.png` remains the visual source of truth, and no measured irregularity may be replaced with a conventional layout merely because it is easier to implement.

## Entry Criteria

- Begin only after confirming `Webpage.png` is 1440 × 7820 and has SHA-256 `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd`.
- Preserve the existing `.git/`, `Webpage.png`, `docs/`, and all uncommitted user work.
- Read every authority listed below and inspect `git status --short` before mutation.
- Confirm Phase 1 inventories remain 93 authoritative measurement rows, 66 content records, 56 asset records, 35 pending items, 17 delta categories, 11 canonical sections, and exactly 11 product tiles.
- Record environment and package-version discovery before creating application files.
- Treat every unresolved `P-###` item as unresolved; implementation defaults are reversible placeholders, not silent resolutions.

## Source Authorities

| Priority | Authority | Governs |
| --- | --- | --- |
| 1 | `Webpage.png` | Final visible truth at the 1440-pixel reference viewport |
| 2 | `docs/reference-measurements.md` | 93 authoritative coordinates, dimensions, boundaries, and crop/display geometry |
| 3 | `docs/asset-manifest.md` | 56 asset identities, extraction rectangles, source classes, quality, and replacement contracts |
| 4 | `docs/content-typography-register.md` | 66 content values, confidence, wording, line wrapping, and typography observations |
| 5 | `docs/component-architecture.md` | Canonical DOM order, component ownership, semantics, interactions, and L0–L7 layers |
| 6 | `docs/design-tokens.md` | Initial colors, spacing, radii, typography, and reusable geometry values |
| 7 | `docs/responsive-matrix.md` | Future tablet/mobile intent; it may not weaken the 1440 baseline |
| 8 | `docs/visual-delta-ledger.md` | Mismatch categories, evidence schema, correction history, and acceptance tracking |
| 9 | `docs/pending.md` | Unresolved facts and owner-confirmation requirements |

If authorities appear inconsistent, stop the affected task, enter a conflict in the execution ledger, and resolve by the priority above. A crop rectangle identifies source pixels; a measurement rectangle governs rendered placement. The textual reference `M-ANNOUNCEMENT-020` is not one of the 93 authoritative measurement-table rows and must not be promoted into a 94th measurement.

## Hard Constraints

- Preserve the desktop reference composition exactly; do not redesign, simplify, normalize, omit, or improve it.
- Render exactly 11 visible product tiles in the measured staggered 4–3–4 arrangement.
- Keep canonical section order and L0–L7 layer ownership.
- Use measured unique values where compliance requires them; tokenize only genuinely shared values.
- Use normal document flow for section sequencing and measured local positioning for editorial overlaps.
- Keep decorative absolute positioning inside section-local containing blocks with explicit clipping rules.
- Do not add routing, carousel, icon, animation, state, or accessibility libraries without documented evidence and ledger approval.
- Keep all screenshot-derived assets temporary and replaceable without changing component code.
- Do not invent URLs, hidden content, additional slides, products, FAQ items, or mobile behavior.
- Do not invent cart, checkout, authentication, CMS, analytics, search, filters, product pages, autoplay, looping, or remote-data behavior.
- Do not mark Phase 2 complete from subjective inspection or an aggregate image-diff score.

## Technology and Version Strategy

- Use the implementation-time latest stable releases of Node-compatible Vite, React, React DOM, Tailwind CSS, and the official Tailwind Vite integration.
- Discover versions with `npm view vite version`, `npm view react version`, `npm view react-dom version`, `npm view tailwindcss version`, and `npm view @tailwindcss/vite version`; record exact resolved versions and lockfile state in `docs/phase-2-execution-ledger.md`.
- Use the JavaScript React template unless a Phase 1 authority requires TypeScript; none currently does.
- Stage the official Vite scaffold in a temporary directory, inspect it, and merge only the required scaffold files into the non-empty repository root. Never overwrite `docs/`, `Webpage.png`, or `.git/`.
- Prefer Tailwind utilities for ordinary layout and tokens, CSS custom properties for shared design values, and narrowly scoped CSS for measured editorial geometry that utilities cannot express clearly.
- Use React state and browser APIs for the FAQ and other evidenced interactions. Do not add a router or carousel library.
- Package scripts must include at least `dev`, `build`, and the scaffold-provided validation script when available. Any capture tooling must be local, pinned, and justified by deterministic evidence needs.
- If the latest Tailwind integration differs from the planned plugin/import pattern, use official package documentation for the installed major version, record the divergence, and do not fall back to obsolete initialization commands.

## Planned Repository Structure

```text
public/
  assets/
    fonts/
    temporary/
      brand/ hero/ story/ purpose/ products/ testimonials/ featured/ faq/ footer/
src/
  app/App.jsx
  components/layout/
  components/sections/
  components/ui/
  config/assetRegistry.js
  config/externalLinks.js
  config/navigation.js
  content/pageContent.js
  data/products.js
  data/faqs.js
  data/testimonials.js
  styles/tokens.css
  styles/index.css
  main.jsx
docs/
  phase-2-execution-ledger.md
  visual-delta-ledger.md
artifacts/phase-2/
  baseline/ overlays/ diffs/ reports/
```

`public/assets/temporary/` is the single resolved home for screenshot-derived crops. Stable semantic URLs are recorded in `src/config/assetRegistry.js`; replacing a temporary file with a production file at the same contract path must not require component edits. CSS-native records have registry metadata but no misleading raster file.

## Component and DOM Architecture

The canonical DOM order is: announcement, site header, hero, brand story, purpose, ticker, product showcase, testimonials, featured product, FAQ/community, and footer. `App` composes section components only; section components own local layers, while reusable primitives own buttons, image frames, disclosures, and icon treatment.

| Task | Component ownership | Measurement ownership |
| --- | --- | --- |
| P2-T07 | `App`, page shell, section wrappers | `M-SHELL-001`–`M-SHELL-020` |
| P2-T08 | Announcement, header, hero | `M-HERO-001`–`M-HERO-010` |
| P2-T09 | Brand story | `M-STORY-001`–`M-STORY-007` |
| P2-T10 | Purpose collage | `M-PURPOSE-001`–`M-PURPOSE-009` |
| P2-T11 | Ticker and product showcase | `M-PRODUCTS-001`–`M-PRODUCTS-018` |
| P2-T12 | Testimonials | `M-TESTIMONIAL-001`–`M-TESTIMONIAL-006` |
| P2-T13 | Featured product | `M-FEATURE-001`–`M-FEATURE-008` |
| P2-T14 | FAQ/community | `M-FAQ-001`–`M-FAQ-008` |
| P2-T15 | Footer | `M-FOOTER-001`–`M-FOOTER-007` |

These groups total the 93 authoritative table rows. Section components use an L0 page canvas, L1 section surfaces, L2 structural containers, L3 dominant media, L4 content, L5 controls, L6 decorative overlays, and L7 transient/debug evidence. No decorative element may escape its section-local stacking context unless the architecture explicitly assigns cross-boundary overlap.

## Content and Configuration Strategy

- Transcribe all 66 content IDs once into centralized records and preserve their `Exact`, `Probable`, or `Unclear` confidence.
- Render Exact content verbatim. Render Probable content as the documented temporary transcription and keep its pending linkage. Render Unclear content only through an explicit visible placeholder approved by the register; never fabricate copy.
- Preserve deliberate desktop line breaks where the reference/register establishes wrapping. Do not encode accidental responsive wraps as `<br>` elements.
- Store the 11 product entries in source order with stable IDs, asset keys, visible labels, and measured row/slot ownership. The first, second, and third rows contain 4, 3, and 4 visible tiles.
- Centralize navigation anchors and unresolved external destinations in `navigation.js` and `externalLinks.js`. `Home` targets `#top`; in-page links target canonical section IDs; unresolved external URLs remain inert, visibly non-broken placeholders with ledger references.
- Model FAQs as independent multi-open disclosures under `P-014`. At the 1440 comparison state, all three answers must be visible because all three are visible in the reference; keyboard and native button semantics remain mandatory.
- Treat testimonial arrows as visible controls representing the reference state. Without evidence of additional slides, keep them disabled/non-operative and do not invent carousel data.
- Keep social/community/order links centralized. A real URL replaces one configuration value rather than component markup.

## Asset Extraction and Replacement Strategy

- Process all 56 manifest records: 38 screenshot-derived and 18 CSS-native, preserving quality totals of 27 clean, 23 usable-temporary, 3 layout-only, and 3 not-viable.
- Use manifest crop rectangles for extraction and measurement records for rendered placement. Never infer display size from the crop dimensions.
- Name crops from their stable manifest contract, using semantic section/role names such as `hero-nut-seed-choco-bliss.webp`; never use hashes, coordinates, sequence-only names, or `image1` patterns.
- Store crops below `public/assets/temporary/<section>/`; store manifest-key-to-URL metadata in `src/config/assetRegistry.js`.
- Export opaque photographic crops as lossless PNG during validation or high-quality WebP only after confirming no visible degradation. Preserve transparency as PNG/WebP alpha when edge isolation is possible.
- Inspect every crop at 100% source scale and at intended display scale. Record contamination, baked-in background, clipping, softness, and replacement priority.
- Do not present layout-only or not-viable assets as fidelity-ready. Preserve their keys and implement geometry with an explicit placeholder/CSS-native substitute while keeping `P-008` and related asset pending IDs open.
- Informative images receive meaningful alt text from the content authority. Decorative marks use empty alt text or CSS backgrounds and remain absent from the accessibility tree.
- Production replacement preserves the registry key, semantic path contract, intrinsic aspect expectations, and focal-point metadata.

## Desktop Geometry Strategy

- Set the comparison viewport to exactly 1440 CSS pixels wide and target the measured 7820-pixel page height.
- Build section sequence in normal flow from authoritative boundaries; hard transitions must be checked at y=60, 1176, 1709, 3650, 3711, 7414, and 7752, with a total reference target of 7820 pixels. Use local relative wrappers and measured absolute coordinates only for collages, stickers, rotated media, and overlaps.
- Translate each measurement into either a shared token, section-local custom property, or unique compliance value. Document the classification in the execution ledger.
- Preserve widths, heights, x/y placement, crop mode, focal point, rotation, radii, shadows, and clipping independently. Do not compensate for one mismatch by distorting another property.
- Preserve the product arrangement with explicit row wrappers or named grid areas; do not use auto-fit/auto-fill behavior at 1440.
- Use temporary outline/debug modes for section boundaries, measured boxes, baselines, and clipping containers. Debug layers must never enter captured acceptance evidence.
- Treat inferred continuous peach boundaries as provisional geometry linked to their measurement confidence and pending records, not as license to merge or resize sections.

## Layering and Overlap Strategy

- Every section establishes its own positioning context and, where needed, isolated stacking context.
- L1 section backgrounds remain beneath L2 layout containers; L3 media may extend within measured clipping bounds; L4 text remains readable; L5 controls remain interactive; L6 decoration uses `pointer-events: none` unless explicitly interactive.
- Cross-boundary visual continuity is achieved through measured negative margins or section-local overflow only when the reference shows it. Never use page-global absolute coordinates for ordinary content.
- Crop dominant images with explicit `object-fit`, `object-position`, wrapper dimensions, and overflow rules rather than editing source crops to compensate for placement.
- Header/hero overlap, purpose collage, products, testimonial cookies, feature composition, FAQ jars, and footer decoration each receive independent stacking audits.

## Interaction and Accessibility Strategy

- Use semantic landmarks: header/nav/main/section/footer, one page-level `h1`, ordered heading levels, lists for repeated products/links, and buttons for actions.
- Give in-page navigation stable IDs and keyboard-visible focus. Respect reduced motion and avoid movement unless evidenced.
- Implement FAQ triggers with buttons, `aria-expanded`, `aria-controls`, stable panel IDs, keyboard activation, and independent open state. Initialize the same open/closed state visible in the reference.
- Keep unsupported testimonial controls disabled with accessible labels; do not imply a working carousel.
- For unresolved external URLs, prevent accidental navigation and expose a non-deceptive disabled/pending state in development while retaining the visible reference styling.
- Ensure decorative images are ignored by assistive technology and informative product/content imagery has concise alt text.
- Accessibility fixes may change semantics and focus treatment but may not silently alter reference geometry; record any visible delta.

## Deterministic Rendering Setup

- Pin and record Node, npm, package-lock, browser engine/version, operating system, viewport 1440 × 7820, device scale factor 1, color scheme, locale, timezone, and font-loading state.
- Disable animation, transitions, caret blinking, and nondeterministic timestamps during capture.
- Wait for `document.fonts.ready`, image decode completion, and an explicit application-ready marker before capture.
- Capture from a clean production preview when possible; record the exact URL, command, commit/worktree state, and output checksum.
- Do not substitute a resized browser window for an exact CSS viewport. Do not downsample evidence used for coordinate judgment.
- Save immutable baseline, overlay, diff, and machine-readable report artifacts under `artifacts/phase-2/`.

## Visual-Delta Workflow

For each iteration: verify the reference checksum; render; compare section boundaries and global dimensions first; compare element coordinates and sizes; then typography/wrapping, crop/scale, color, radii, shadows, and decoration; record every observed mismatch in `docs/visual-delta-ledger.md`; correct one controlled group; rerender; and retain before/after evidence.

All 17 canonical delta categories must be represented. Each ledger row records ID, section, measurement/content/asset keys, reference value, observed value, signed delta, severity, confidence, suspected cause, correction, evidence paths, owner, status, and regression result. No implicit tolerance exists. A tolerance may be proposed only per property with evidence and must remain visible in the ledger.

## Ordered Implementation Tasks

### P2-T01 — Preflight and Repository Safety

- **Purpose:** Establish an immutable execution baseline without losing planning or user work.
- **Inputs:** Git status, reference image, all Phase 1 and Phase 2 planning documents.
- **Preconditions:** Worktree is accessible and no destructive operation is required.
- **Exact actions:** Inspect status; verify required files, image dimensions/checksum, authority counts, and absence of app scaffold; create the execution ledger; record pre-existing changes; define rollback boundaries.
- **Future files/directories:** `docs/phase-2-execution-ledger.md` only.
- **Outputs:** Timestamped preflight record and preserved-work inventory.
- **Validation:** `git status --short`; `file Webpage.png`; checksum and register-count checks.
- **Visual evidence:** Reference metadata and checksum record; no render yet.
- **Dependencies:** None.
- **Measurements:** All 93 registered as immutable inputs.
- **Content IDs:** All 66 registered as immutable inputs.
- **Asset keys:** All 56 registered as immutable inputs.
- **Pending IDs:** `P-001`–`P-035` imported without status changes.
- **Failure/recovery:** Stop on missing authority or changed checksum; restore nothing automatically and request reconciliation.
- **Completion:** Baseline is recorded and existing work is demonstrably preserved.

### P2-T02 — Runtime and Stable-Version Discovery

- **Purpose:** Select current stable tooling reproducibly at execution time.
- **Inputs:** Node/npm environment and official npm package metadata.
- **Preconditions:** P2-T01 complete; network/package registry available.
- **Exact actions:** Record Node/npm versions; query stable Vite, React, React DOM, Tailwind, and official Tailwind Vite-plugin versions; verify compatibility and minimum Node requirement; pin resolved versions.
- **Future files/directories:** `docs/phase-2-execution-ledger.md`.
- **Outputs:** Approved version matrix and initialization command set.
- **Validation:** `node --version`, `npm --version`, and `npm view <package> version` results agree with the lock plan.
- **Visual evidence:** None.
- **Dependencies:** P2-T01.
- **Measurements:** None.
- **Content IDs:** None.
- **Asset keys:** None.
- **Pending IDs:** `P-021`, `P-022`, `P-029`, `P-033`.
- **Failure/recovery:** If compatibility fails, choose the newest mutually compatible stable set, record why, and do not use prereleases.
- **Completion:** Every runtime/package version is explicit and reproducible.

### P2-T03 — Initialize Vite, React, and Tailwind

- **Purpose:** Create the minimal application foundation without overwriting planning assets.
- **Inputs:** Approved versions and official scaffold/integration instructions.
- **Preconditions:** P2-T02 complete and root preservation strategy recorded.
- **Exact actions:** Scaffold JavaScript React into a temporary directory; inspect generated files; merge required root files with controlled patches; install pinned dependencies; add official Tailwind Vite plugin/import; remove demo content only after first clean build.
- **Future files/directories:** `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, `src/`, scaffold validation config if supplied.
- **Outputs:** Minimal runnable React/Tailwind application.
- **Validation:** `npm install`, `npm run build`, and scaffold validation script succeed; Tailwind utility renders in a temporary smoke check.
- **Visual evidence:** One smoke screenshot, excluded from compliance baseline.
- **Dependencies:** P2-T02.
- **Measurements:** None.
- **Content IDs:** None.
- **Asset keys:** None.
- **Pending IDs:** `P-029`, `P-033`.
- **Failure/recovery:** Preserve lock/error logs; reconcile installed-major official setup; revert only newly created scaffold files if merge fails.
- **Completion:** App builds, Tailwind is active, and no unnecessary dependency exists.

### P2-T04 — Establish Structure and Token Entry Points

- **Purpose:** Create stable ownership boundaries for sections, data, assets, styles, and evidence.
- **Inputs:** Planned repository structure, design tokens, component architecture.
- **Preconditions:** P2-T03 clean build.
- **Exact actions:** Create directories; wire `App`, global style imports, token CSS, section shells, configuration modules, and asset registry; distinguish shared tokens from unique compliance variables.
- **Future files/directories:** Planned `src/`, `public/assets/`, `artifacts/phase-2/`, and ledger paths.
- **Outputs:** Empty but connected architecture with deterministic section mounting points.
- **Validation:** Build succeeds; import graph has no cycles/missing files; shell renders 11 ordered section roots.
- **Visual evidence:** DOM/section-outline screenshot.
- **Dependencies:** P2-T03.
- **Measurements:** `M-SHELL-001`–`M-SHELL-020` as shell contracts, not yet tuned.
- **Content IDs:** None rendered beyond development labels.
- **Asset keys:** Registry schema for all 56 keys.
- **Pending IDs:** `P-021`, `P-022`, `P-029`, `P-033`.
- **Failure/recovery:** Remove only the failing abstraction; retain canonical ownership and avoid a monolithic component fallback.
- **Completion:** Every future file has one owner and the shell still builds.

### P2-T05 — Encode Content and Configuration

- **Purpose:** Make all visible text and destinations deterministic and traceable.
- **Inputs:** 66-record content register, pending ledger, navigation/interaction architecture.
- **Preconditions:** P2-T04 structure exists.
- **Exact actions:** Encode all content records with IDs/confidence; create 11 product records; create FAQ/testimonial records; encode anchor targets and unresolved URLs; preserve deliberate line breaks and unresolved markers.
- **Future files/directories:** `src/content/pageContent.js`, `src/data/products.js`, `src/data/faqs.js`, `src/data/testimonials.js`, `src/config/navigation.js`, `src/config/externalLinks.js`.
- **Outputs:** Complete centralized content/configuration layer.
- **Validation:** Automated uniqueness/count checks return 66 content IDs and 11 products; no literal external URL appears in components.
- **Visual evidence:** Content inventory report; rendering occurs in section tasks.
- **Dependencies:** P2-T04.
- **Measurements:** None.
- **Content IDs:** All 66 authoritative records.
- **Asset keys:** Product/testimonial/section relationships only.
- **Pending IDs:** All content/link-related IDs among `P-001`–`P-035`.
- **Failure/recovery:** Keep disputed text/URL centralized and pending; never resolve by guessing.
- **Completion:** Every content record has one implementation owner and confidence is preserved.

### P2-T06 — Extract and Register Temporary Assets

- **Purpose:** Produce deterministic temporary visuals without misrepresenting extraction quality.
- **Inputs:** 56-record asset manifest, source screenshot, crop rectangles, geometry records.
- **Preconditions:** P2-T04 registry exists and reference checksum matches.
- **Exact actions:** Register all 56 keys; generate the 38 permitted screenshot-derived crops using semantic names; represent 18 CSS-native assets in code; preserve 27/23/3/3 quality classes; inspect source/display scale; document contamination and replacement contracts.
- **Future files/directories:** `public/assets/temporary/`, `src/config/assetRegistry.js`, `artifacts/phase-2/reports/asset-validation.*`.
- **Outputs:** Temporary crop set, CSS-native mapping, registry, and asset QA report.
- **Validation:** Manifest coverage/count script; dimensions/alpha/file-format checks; no random filename; no fidelity-ready file for not-viable records.
- **Visual evidence:** 100%-scale crop contact sheet and intended-display contact sheet.
- **Dependencies:** P2-T04.
- **Measurements:** Every asset-linked measurement in the 93-row register.
- **Content IDs:** Alt-text and informative/decorative associations.
- **Asset keys:** All 56 manifest keys.
- **Pending IDs:** `P-004`–`P-009`, `P-011`, `P-012`, `P-014`, `P-016`, `P-017`, `P-023`–`P-026`, `P-030`–`P-034` as linked by the manifest.
- **Failure/recovery:** Preserve key/geometry and use an explicit placeholder for contaminated, layout-only, or not-viable extraction; keep `P-008` open.
- **Completion:** All 56 keys are accounted for and every created crop passes its declared quality gate.

### P2-T07 — Build Canonical Page Shell

- **Purpose:** Establish exact section order, global width, and page-height flow.
- **Inputs:** Shell measurements, component architecture, tokens.
- **Preconditions:** P2-T04–P2-T06 complete.
- **Exact actions:** Compose 11 section roots in canonical order; apply section surfaces, containing blocks, anchor IDs, and layer isolation; add debug outlines; preserve measured boundaries.
- **Future files/directories:** `src/app/App.jsx`, `src/components/layout/`, `src/styles/index.css`.
- **Outputs:** Complete empty structural page skeleton.
- **Validation:** DOM-order assertion; 11 roots; no horizontal overflow at 1440; measured boundary report.
- **Visual evidence:** Full-height section-boundary capture.
- **Dependencies:** P2-T04, P2-T05, P2-T06.
- **Measurements:** `M-SHELL-001`–`M-SHELL-020`.
- **Content IDs:** Section landmark labels where authoritative.
- **Asset keys:** None required visually.
- **Pending IDs:** Boundary-related pending records.
- **Failure/recovery:** Correct flow/containing blocks before adding local absolute geometry.
- **Completion:** The 11-section skeleton matches authoritative order and boundary model.

### P2-T08 — Reconstruct Announcement, Header, and Hero

- **Purpose:** Implement the opening composition and primary CTA hierarchy.
- **Inputs:** Opening measurements, content/config, hero/brand assets, layer model.
- **Preconditions:** P2-T07 complete.
- **Exact actions:** Build announcement, nav/logo/actions, hero copy, CTA, dominant imagery, decorations, clipping, and measured overlap; preserve exact desktop wrapping.
- **Future files/directories:** `src/components/layout/SiteHeader.jsx`, `src/components/sections/HeroSection.jsx`, related UI/style files.
- **Outputs:** Complete opening region.
- **Validation:** Overlay opening region; inspect navigation semantics and CTA state.
- **Visual evidence:** 1440 opening crop, overlay, and measurement report.
- **Dependencies:** P2-T05–P2-T07.
- **Measurements:** `M-HERO-001`–`M-HERO-010`; announcement is content/section-owned, not a 94th measurement.
- **Content IDs:** Announcement, navigation, hero heading/body/CTA records.
- **Asset keys:** Brand/header/hero keys mapped by the manifest.
- **Pending IDs:** `P-001`, `P-002`, `P-003`, `P-004`, `P-009`, `P-010`, `P-027`, `P-030`, `P-035` as applicable.
- **Failure/recovery:** Prefer measured wrapper/crop correction; never edit text or crop source to hide geometry errors.
- **Completion:** All opening elements, content, layers, and interactions are present and ledger-linked.

### P2-T09 — Reconstruct Brand Story

- **Purpose:** Reproduce the editorial story composition without normalizing its asymmetry.
- **Inputs:** Story measurements, copy, media, decorative records.
- **Preconditions:** P2-T08 stable.
- **Exact actions:** Build story surface, text block, media frames, decorations, local overlaps, clipping, and measured typography.
- **Future files/directories:** `src/components/sections/BrandStorySection.jsx`, local styles/UI primitives.
- **Outputs:** Complete brand-story section.
- **Validation:** Boundary, frame, crop, wrapping, and layer checks.
- **Visual evidence:** Section render plus overlay/diff.
- **Dependencies:** P2-T05–P2-T08.
- **Measurements:** `M-STORY-001`–`M-STORY-007`.
- **Content IDs:** Story-section records.
- **Asset keys:** Story keys mapped by the manifest.
- **Pending IDs:** Story/font/asset pending records.
- **Failure/recovery:** Keep uncertain media temporary and preserve measured frame geometry.
- **Completion:** Every story record is rendered or explicitly ledger-blocked.

### P2-T10 — Reconstruct Purpose Collage

- **Purpose:** Preserve the measured bread, granola, brownie, copy, and decorative collage.
- **Inputs:** Purpose geometry, asset crops, content, L0–L7 model.
- **Preconditions:** P2-T09 stable.
- **Exact actions:** Create section-local relative canvas; place media/content with measured coordinates, rotations, clipping, and z-index; keep decorative layers non-interactive.
- **Future files/directories:** `src/components/sections/PurposeSection.jsx`, local styles.
- **Outputs:** Complete purpose composition.
- **Validation:** Compare each major bounding box and occlusion edge independently.
- **Visual evidence:** Section render, annotated box overlay, alpha/crop evidence.
- **Dependencies:** P2-T05, P2-T06, P2-T09.
- **Measurements:** `M-PURPOSE-001`–`M-PURPOSE-009`.
- **Content IDs:** Purpose records.
- **Asset keys:** Purpose bread/granola/brownie/decorative keys.
- **Pending IDs:** Purpose asset and typography pending records.
- **Failure/recovery:** Adjust section-local geometry, not global page offsets; keep contaminated crops documented.
- **Completion:** Composition and overlap order match all nine measurements.

### P2-T11 — Reconstruct Ticker and Product Showcase

- **Purpose:** Implement the ticker and exactly 11 products in the measured 4–3–4 arrangement.
- **Inputs:** Product measurements, 11 product records, product assets, labels, ticker content.
- **Preconditions:** P2-T10 stable.
- **Exact actions:** Build ticker; create explicit row wrappers/slots; render four, three, and four tiles; apply measured stagger, size, label placement, crop, and spacing; prohibit automatic extra/filler tiles.
- **Future files/directories:** `src/components/sections/TickerSection.jsx`, `ProductShowcaseSection.jsx`, `src/components/ui/ProductTile.jsx`.
- **Outputs:** Complete ticker/product region with 11 visible products.
- **Validation:** DOM count equals 11; row counts equal 4/3/4; per-tile measurement and crop audit.
- **Visual evidence:** Full section, row overlays, and per-tile comparison montage.
- **Dependencies:** P2-T05, P2-T06, P2-T10.
- **Measurements:** `M-PRODUCTS-001`–`M-PRODUCTS-018`.
- **Content IDs:** Ticker and all 11 product records.
- **Asset keys:** Product media/label/decorative keys.
- **Pending IDs:** `P-013` and product-related asset/content pending records.
- **Failure/recovery:** Stop if count/order differs; never use auto-fit to approximate the measured stagger.
- **Completion:** Exactly 11 products render in authoritative source and visual order.

### P2-T12 — Reconstruct Testimonials

- **Purpose:** Reproduce the testimonial card, portrait/content, cookies, and visible controls.
- **Inputs:** Testimonial measurements/data/assets and interaction authority.
- **Preconditions:** P2-T11 stable.
- **Exact actions:** Build section and card; place decorative cookies; render reference testimonial; show accessible disabled arrows unless additional-slide evidence appears.
- **Future files/directories:** `src/components/sections/TestimonialsSection.jsx`, testimonial UI components.
- **Outputs:** Reference-state testimonial composition.
- **Validation:** Card geometry, wrapping, decoration, button semantics, tab order.
- **Visual evidence:** Section render and overlay.
- **Dependencies:** P2-T05, P2-T06, P2-T11.
- **Measurements:** `M-TESTIMONIAL-001`–`M-TESTIMONIAL-006`.
- **Content IDs:** Testimonial records.
- **Asset keys:** Testimonial portrait/cookie/control keys.
- **Pending IDs:** `P-015`, `P-016`, `P-017` and linked typography items.
- **Failure/recovery:** Do not fabricate slides; preserve visible controls as disabled pending clarification.
- **Completion:** The exact visible state and semantics are represented.

### P2-T13 — Reconstruct Featured Product

- **Purpose:** Implement the featured-product editorial composition and CTA.
- **Inputs:** Feature measurements, copy/config, product/decoration assets.
- **Preconditions:** P2-T12 stable.
- **Exact actions:** Build measured surface, dominant image, supporting copy, CTA, decorative layers, crop, and overlaps.
- **Future files/directories:** `src/components/sections/FeaturedProductSection.jsx`, local styles.
- **Outputs:** Complete feature section.
- **Validation:** Geometry/crop/wrapping/CTA comparison and semantic audit.
- **Visual evidence:** Section render, overlay, and crop comparison.
- **Dependencies:** P2-T05, P2-T06, P2-T12.
- **Measurements:** `M-FEATURE-001`–`M-FEATURE-008`.
- **Content IDs:** Featured-product records.
- **Asset keys:** Featured-product and decorative keys.
- **Pending IDs:** Feature asset, copy, CTA URL, and font pending records.
- **Failure/recovery:** Keep CTA destination centralized/inert when unresolved; do not alter visible styling.
- **Completion:** All eight feature measurements have evidence-backed ownership.

### P2-T14 — Reconstruct FAQ and Community Area

- **Purpose:** Match the FAQ/community composition and evidenced disclosure state.
- **Inputs:** FAQ measurements/data, community configuration, jar/decorative assets.
- **Preconditions:** P2-T13 stable.
- **Exact actions:** Build heading/community CTA, independent multi-open disclosures under `P-014`, all three answers open in the 1440 reference state, jar composition, separators, and focus semantics.
- **Future files/directories:** `src/components/sections/FaqCommunitySection.jsx`, `src/components/ui/FaqItem.jsx`.
- **Outputs:** Complete accessible FAQ/community region.
- **Validation:** Baseline open-state screenshot; keyboard and ARIA checks; geometry after toggling and reset.
- **Visual evidence:** Reference-state render/overlay plus interaction-state captures.
- **Dependencies:** P2-T05, P2-T06, P2-T13.
- **Measurements:** `M-FAQ-001`–`M-FAQ-008`.
- **Content IDs:** FAQ and community records.
- **Asset keys:** FAQ jar/decorative keys.
- **Pending IDs:** `P-018`, `P-019` and linked URL/asset/font items.
- **Failure/recovery:** Keep independent disclosure model and restore reference state before every compliance capture.
- **Completion:** Reference geometry and accessible interaction both pass.

### P2-T15 — Reconstruct Footer

- **Purpose:** Complete the page with measured footer structure, links, branding, and decoration.
- **Inputs:** Footer measurements/content/assets and link configuration.
- **Preconditions:** P2-T14 stable.
- **Exact actions:** Build footer surface, columns, marks, social/order links, legal/content rows, decorations, and final page boundary.
- **Future files/directories:** `src/components/layout/SiteFooter.jsx`, local styles.
- **Outputs:** Complete 11-section page.
- **Validation:** Footer geometry, wrapping, link-state, decorative clipping, and total-height audit.
- **Visual evidence:** Footer render/overlay and full-page capture.
- **Dependencies:** P2-T05, P2-T06, P2-T14.
- **Measurements:** `M-FOOTER-001`–`M-FOOTER-007`.
- **Content IDs:** Footer/social/legal records.
- **Asset keys:** Footer/brand/decorative keys.
- **Pending IDs:** `P-020` and linked URL/logo/font records.
- **Failure/recovery:** Keep unresolved links inert/configured; correct footer locally rather than shifting prior sections.
- **Completion:** Footer and exact final page boundary are implemented.

### P2-T16 — Complete Interactions and Accessibility

- **Purpose:** Integrate evidenced behavior without inventing functionality.
- **Inputs:** Completed sections, interaction plan, pending URL states.
- **Preconditions:** P2-T08–P2-T15 structurally complete.
- **Exact actions:** Wire anchors, FAQ state, CTA/link configuration, disabled testimonial controls, alt text, landmarks, heading hierarchy, focus treatment, keyboard behavior, and reduced-motion handling.
- **Future files/directories:** Existing components/config/data/styles only.
- **Outputs:** Accessible reference-state interaction layer.
- **Validation:** Keyboard walkthrough, semantic/ARIA audit, broken-link check, reduced-motion check.
- **Visual evidence:** Focus and FAQ state captures, separate from baseline compliance render.
- **Dependencies:** P2-T05, P2-T08–P2-T15.
- **Measurements:** Interaction changes must regress all affected section records.
- **Content IDs:** All interactive content records.
- **Asset keys:** Informative/decorative policy for all rendered assets.
- **Pending IDs:** All unresolved interaction/URL items, especially `P-015`, `P-018`, `P-019`, `P-020`, `P-027`, `P-029`.
- **Failure/recovery:** Disable unsupported external behavior without removing visible controls; record any necessary visual accessibility delta.
- **Completion:** Every visible control has truthful behavior and keyboard/semantic coverage.

### P2-T17 — Establish Deterministic Capture

- **Purpose:** Make every desktop screenshot reproducible.
- **Inputs:** Complete app, capture contract, environment/version record.
- **Preconditions:** P2-T16 complete and production build passes.
- **Exact actions:** Pin capture browser; set 1440 viewport, device scale 1, locale/timezone/color scheme; wait for fonts/images/app-ready; disable motion/caret; capture immutable baseline with metadata/checksums.
- **Future files/directories:** Capture configuration/script if justified, `artifacts/phase-2/baseline/`, execution ledger.
- **Outputs:** First deterministic 1440-pixel full-page render.
- **Validation:** Two consecutive captures produce identical dimensions and no unexplained pixel changes.
- **Visual evidence:** Raw full-page baseline and metadata sidecar.
- **Dependencies:** P2-T03, P2-T06–P2-T16.
- **Measurements:** All 93.
- **Content IDs:** All 66.
- **Asset keys:** All rendered keys from the 56-record registry.
- **Pending IDs:** `P-021`, `P-022`, `P-023`, `P-029`.
- **Failure/recovery:** Diagnose fonts, image decode, animation, browser, or environment nondeterminism before comparison.
- **Completion:** Capture is repeatable and exact environment metadata is stored.

### P2-T18 — Compare Reference and Implementation

- **Purpose:** Measure the first implementation against every authority.
- **Inputs:** Reference, deterministic baseline, 93 records, content/asset registers.
- **Preconditions:** P2-T17 repeatability proven.
- **Exact actions:** Generate aligned overlay and diff; measure page/section bounds, element boxes, typography/wraps, crop/scale, colors, radii, shadows, and decoration; inspect at 100% scale.
- **Future files/directories:** `artifacts/phase-2/overlays/`, `artifacts/phase-2/diffs/`, `artifacts/phase-2/reports/`.
- **Outputs:** Complete first-pass comparison evidence.
- **Validation:** Evidence dimensions equal reference; all 93 records and 17 categories have a result.
- **Visual evidence:** Full-page overlay/diff plus section crops and annotated reports.
- **Dependencies:** P2-T17.
- **Measurements:** All 93 authoritative rows only.
- **Content IDs:** All 66 wrapping/content checks.
- **Asset keys:** All 56 identity/quality contracts; rendered subset receives crop checks.
- **Pending IDs:** All 35 imported where they affect observed deltas.
- **Failure/recovery:** Reject misaligned/rescaled evidence; fix capture before interpreting visual differences.
- **Completion:** No measurement or canonical category lacks comparison evidence.

### P2-T19 — Populate and Iterate the Delta Ledger

- **Purpose:** Convert observed differences into traceable corrections.
- **Inputs:** P2-T18 reports and `docs/visual-delta-ledger.md` schema.
- **Preconditions:** Comparison evidence is valid.
- **Exact actions:** Create one row per atomic mismatch; prioritize global boundaries before local geometry, then type/images/style/decorations; correct controlled groups; rerender; attach before/after evidence; rerun regressions.
- **Future files/directories:** `docs/visual-delta-ledger.md`, affected implementation files, versioned artifacts.
- **Outputs:** Auditable correction history and residual-delta inventory.
- **Validation:** Every correction links evidence and affected IDs; no aggregate-only acceptance; all 17 categories queried after each iteration.
- **Visual evidence:** Before/after overlays and regression captures.
- **Dependencies:** P2-T18.
- **Measurements:** All affected records, with full 93-record regression after boundary changes.
- **Content IDs:** Affected records and wrap regressions.
- **Asset keys:** Affected keys and crop regressions.
- **Pending IDs:** Linked per delta; no status changed without owner evidence.
- **Failure/recovery:** Revert corrections that worsen unrelated authoritative records and record the failed hypothesis.
- **Completion:** First structural deltas are corrected or explicitly open with evidence and ownership.

### P2-T20 — Run Integration, Runtime, and Accessibility Audit

- **Purpose:** Prove the page is coherent, buildable, complete, and honest about unresolved fidelity.
- **Inputs:** Implementation, evidence, ledgers, authority counts.
- **Preconditions:** P2-T19 iteration recorded.
- **Exact actions:** Run install/build/validation; audit DOM order, 11 products, 66 content IDs, 56 asset keys, 93 measurements, 17 categories, semantics, keyboard behavior, link states, console/network errors, overflow, and clean production preview.
- **Future files/directories:** Existing source, `artifacts/phase-2/reports/`, execution ledger.
- **Outputs:** Integration/QA report with pass/fail evidence.
- **Validation:** All commands exit successfully; no missing asset/import, console error, broken internal anchor, or undocumented count discrepancy.
- **Visual evidence:** Final Phase 2 full-page capture and section contact sheet.
- **Dependencies:** P2-T16–P2-T19.
- **Measurements:** All 93.
- **Content IDs:** All 66.
- **Asset keys:** All 56.
- **Pending IDs:** `P-001`–`P-035` audited; statuses remain authoritative.
- **Failure/recovery:** Reopen the owning task/ledger rows; do not waive errors as Phase 3 work when structural correctness is affected.
- **Completion:** Structural/runtime/accessibility gates pass and residual visual deltas are explicit.

### P2-T21 — Produce Phase 3 Handoff

- **Purpose:** Deliver a decision-complete fidelity backlog without overstating Phase 2 completion.
- **Inputs:** QA report, execution ledger, visual-delta ledger, evidence artifacts, pending ledger.
- **Preconditions:** P2-T20 passes.
- **Exact actions:** Freeze baseline identifiers; summarize implementation state; rank remaining deltas; map each to IDs/evidence/owner; list temporary asset replacements; list unresolved pending items; state exact reproduction commands and next-entry criteria.
- **Future files/directories:** Phase 2 execution/handoff documentation only; do not create `docs/phase-3.md` until separately requested.
- **Outputs:** Auditable Phase 3 input package.
- **Validation:** Independent reader can reproduce build/capture and locate every remaining mismatch without undocumented decisions.
- **Visual evidence:** Checksummed final baseline, overlay, diff, and section contact sheet.
- **Dependencies:** P2-T20.
- **Measurements:** All 93 accounted for as pass/open.
- **Content IDs:** All 66 accounted for.
- **Asset keys:** All 56 accounted for, including replacement priority.
- **Pending IDs:** `P-001`–`P-035` with unchanged or owner-confirmed status only.
- **Failure/recovery:** Return incomplete ownership/evidence to P2-T18–P2-T20; do not hand off ambiguous gaps.
- **Completion:** Phase 3 has a reproducible baseline and atomic, evidence-backed remaining work.

## Validation Procedure

1. Run repository and inventory gates before dependency changes.
2. Validate install/build after foundation, after data/assets, after each section group, and at final integration.
3. At 1440 pixels, validate page and section boundaries before local coordinates.
4. Validate exact content, confidence, line wrapping, product count/order, asset identity, and layer ownership.
5. Capture twice under the deterministic contract before comparing.
6. Produce full-page and section-level overlays/diffs at source scale.
7. Populate atomic delta rows across all 17 categories and attach immutable evidence.
8. Run keyboard, semantics, links, console, network, overflow, and production-preview checks.
9. Reconcile totals: 93 measurements, 66 content records, 56 assets, 35 pending IDs, 17 categories, 11 sections, and 11 products in 4–3–4.

## Acceptance Criteria

- Latest stable compatible Vite/React/Tailwind versions are pinned and recorded at execution time.
- The application builds and runs with no missing import, asset, console, network, or internal-anchor errors.
- All 11 sections exist in canonical order with local layer/overlap ownership.
- Hard transitions are measured at y=60, 1176, 1709, 3650, 3711, 7414, and 7752, and total reference height remains 7820 pixels.
- Exactly 11 product tiles render in the measured 4–3–4 arrangement.
- All 93 measurements, 66 content records, 56 asset records, and 17 delta categories have explicit ownership and evidence.
- All screenshot-derived assets remain semantic, temporary, quality-labelled, and replaceable without component edits.
- FAQ, navigation, CTA, testimonial, community, social, and footer behavior matches evidence or remains explicitly pending.
- The 1440 FAQ reference state visibly shows all three answers through independent multi-open disclosures under `P-014`.
- A reproducible 1440 × 7820 baseline, overlay, diff, reports, and delta ledger exist.
- Structural problems are fixed in Phase 2; remaining fidelity differences are atomic, evidence-backed Phase 3 inputs.
- “Visually similar” is never used as acceptance.

## Dependencies and Blockers

- Package registry/network access is required only during execution-time version discovery and installation.
- A compatible Node runtime and deterministic Chromium-class browser are required.
- Missing production assets, fonts, exact external URLs, unsupported testimonial data, and invisible mobile states do not block structural reconstruction when a documented reversible placeholder exists.
- Any missing reference file, checksum change, inventory-count mismatch, or inability to obtain a deterministic 1440 render blocks acceptance.
- Layout-only/not-viable crops block final asset fidelity but not measured placeholder geometry; they must remain ledger-visible.
- `P-029` deployment/base-path uncertainty is deferred from local structural work; avoid root-path assumptions that make later configuration costly.

## Phase 3 Handoff

Phase 3 receives the pinned runtime/lockfile, complete source tree, semantic temporary assets, registry/data/config records, deterministic capture recipe, checksummed reference/baseline/overlay/diff artifacts, execution ledger, updated visual-delta ledger, and an unchanged authoritative pending ledger. The handoff ranks residual discrepancies by global boundary, local geometry, typography, imagery, surface styling, and decoration. It must distinguish implementation defects from missing-source limitations and identify the exact measurement/content/asset/pending keys for every item.

## Referenced Pending Items

All `P-001`–`P-035` entries remain governed by `docs/pending.md`. Phase 2 may apply only reversible assumptions already documented there. High-impact groups are unknown fonts/weights and typography (`P-001`–`P-003` and linked items), missing or temporary production assets (`P-004`–`P-009` and asset-specific entries), unclear interactions/content/URLs (`P-015`, `P-018`–`P-020`, `P-027`), validation tolerances/tooling (`P-021`–`P-023`), deployment (`P-029`), and implementation-time environment choices (`P-033`). Resolution requires the evidence or owner confirmation specified in the authoritative pending row; updating implementation does not by itself resolve a pending item.

| Phase 2 disposition | Pending IDs | Required treatment |
| --- | --- | --- |
| Blocks Phase 2 | None at plan approval | Escalate any new authority conflict, missing reference, changed checksum, or inability to produce deterministic evidence; do not relabel an existing pending item without evidence |
| Permits reversible placeholder | `P-001`–`P-017`, `P-021`–`P-027`, `P-030`–`P-035` | Keep the documented assumption centralized, visibly pending in the execution ledger, and replaceable without restructuring components |
| Deferred to Phase 3/4 | `P-018`–`P-020`, `P-028`, `P-029` | Preserve responsive/deployment/integration compatibility but do not invent unseen behavior or production policy during Phase 2 |

This disposition covers all 35 IDs. `P-028` remains `Deferred`; the other 34 remain `Open` unless authoritative owner evidence is later added to `docs/pending.md`.
