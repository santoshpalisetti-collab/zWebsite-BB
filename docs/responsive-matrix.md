# Phase 1 Responsive Transformation Matrix

## Authority and Classification

`Webpage.png` at 1440 × 7820 is the sole visual authority. Responsive layouts are not visible in the source and are therefore reversible derivations governed by `P-018`–`P-020`. The 1440 composition must be implemented and validated before any smaller viewport can influence its geometry.

Allowed classifications:

- `preserve`: retain the reference composition and relationships; proportional container changes may occur only where they do not change hierarchy.
- `reflow`: retain all content and hierarchy but permit line-wrap, alignment, or local layout changes.
- `stack`: convert columns/collages/grids into a deliberate single- or reduced-column sequence in DOM order.
- `clip/reposition decoration`: keep essential layout intact while section-local `L1-pattern`/`L2-edge-decor` layers are scaled, shifted, or clipped.
- `owner approval required`: a visually material choice cannot be derived from the desktop source and must remain visibly pending.

Where a cell lists multiple classifications, the first governs content layout and the second governs only decorative layers. No classification permits hiding text, controls, informative imagery, or product content.

## Global Responsive Contract

| Viewport | Composition contract | Gutter floor | Navigation | Type and controls | Evidence / pending |
| ---: | --- | ---: | --- | --- | --- |
| 1440 | Exact reference composition; fixed comparison baseline | Measured by geometry sheet | Full desktop navigation | Match source geometry and line wraps | Measured/Observed; P-001–P-003, P-023 |
| 1280 | Preserve desktop hierarchy; scale bounded containers only after checking wraps | 32 px candidate | Full nav if all labels fit without compression | Clamp display sizing only outside the 1440 baseline | Inferred; P-003, P-023 |
| 1024 | Tablet landscape; reflow dense editorial compositions selectively | 32 px | Full nav only if 44 px targets and spacing fit; otherwise compact menu | Body ≥16 px preferred; controls ≥44 px | Assumed; P-018, P-019 |
| 768 | Tablet portrait; reduced-column layouts and compact menu | 32 px | Compact menu | Preserve reading order; prevent narrow multi-column text | Assumed; P-018, P-019 |
| 390 | Mobile; one-column narrative with deliberate local exceptions | 20 px | Compact menu | Body 16 px preferred; labels ≥12 px; controls ≥44 px | Assumed; P-018–P-020, P-030 |
| 320 | Narrow mobile; one-column layout with strict overflow controls | 16 px | Compact menu | Same accessibility floor; permit additional wraps, never horizontal squeeze | Assumed; P-018–P-020, P-030 |

Breakpoints are behavior thresholds, not framework defaults. Phase 3 must determine the exact switch point by resizing between acceptance widths; it must not assume that 1024, 768, 390, or 320 are the CSS breakpoint values.

## Canonical Content Order

The DOM and reading order remains:

1. `announcement`
2. `site-header`
3. `hero`
4. `about`
5. `purpose`
6. `brand-ticker`
7. `products`
8. `testimonials`
9. `featured-product`
10. `faq`
11. `site-footer`

Within sections, heading/intro precedes supporting copy, informative media, and primary CTA unless the desktop DOM architecture records a more specific semantic order. CSS visual reordering must not create a mismatch with keyboard or screen-reader order.

## Section-by-Viewport Matrix

| Section | 1440 | 1280 | 1024 | 768 | 390 | 320 | Content and decoration contract | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `announcement` | preserve | preserve | reflow | reflow | reflow | reflow | Keep full message and actionable boundary; grow height for wrapping instead of truncating. Center text and preserve gold field. | P-027, P-035 |
| `site-header` | preserve | preserve | reflow / owner approval required | reflow / owner approval required | reflow / owner approval required | reflow / owner approval required | Keep logo first and navigation operable. Use compact disclosure when links cannot retain 44 px targets. Exact icon, placement, and breakpoint need approval; no desktop-link squeeze or off-canvas clipping. | P-004, P-010, P-018, P-034 |
| `hero` | preserve | preserve | reflow / clip/reposition decoration | reflow / clip/reposition decoration | stack / clip/reposition decoration | stack / clip/reposition decoration | Maintain order: display lockup, jar/nuts composition, vegetarian mark, support line, CTA. Display type remains behind media but scales by measured bounds. Crop/reposition only foreground nuts/edge overflow; never obscure CTA or mark. | P-001–P-003, P-005, P-020, P-026 |
| `about` | preserve | preserve | reflow | stack | stack | stack | Maintain product/media before belief copy if that matches architecture DOM. Convert split white/navy overlap into a bounded two-column tablet layout and one-column mobile flow; edge Order Now label becomes a normal CTA if vertical treatment harms readability. Badge row wraps, never shrinks illegibly. | P-004, P-005, P-007, P-019, P-020, P-032 |
| `purpose` | preserve | reflow | reflow / clip/reposition decoration | stack / clip/reposition decoration | stack / owner approval required | stack / owner approval required | Preserve title/intro, then editorial items and their captions in narrative order. Use two columns where image/caption ownership remains clear; one column on mobile. Rotate vertical annotations to horizontal labels. Decide which title/figure decorations survive mobile only with owner review. | P-005, P-006, P-019, P-020, P-031 |
| `brand-ticker` | preserve | preserve | reflow | reflow | reflow | reflow | Keep one semantic statement and gold separator. Permit continuous single-line clipping only if the reference text is intentionally marquee-like; otherwise wrap/grow height. No motion is inferred. | P-003, P-020, P-035 |
| `products` | preserve | preserve / clip/reposition decoration | reflow / clip/reposition decoration | reflow / clip/reposition decoration | stack / clip/reposition decoration | stack / clip/reposition decoration | Preserve the measured 11-tile staggered 4–3–4 composition at 1440; use 4 or 3 columns at 1280 after card-width validation, 3 at 1024, 2 at 768, 2 at 390 only if each retains ≥160 px usable width, otherwise 1, and 1 at 320. Oats/grain stay section-local and cannot cause overflow. | P-019, P-020, P-024, P-025 |
| `testimonials` | preserve | preserve | reflow / clip/reposition decoration | reflow / clip/reposition decoration | reflow / clip/reposition decoration | reflow / clip/reposition decoration | Card stays centered and reading width remains bounded. Brownie fragments move toward card corners or clip at section edges without covering quote/author/arrows. Controls remain adjacent, ordered previous then next, with 44 px targets. | P-016, P-017, P-020, P-030 |
| `featured-product` | preserve | preserve | reflow / clip/reposition decoration | reflow / clip/reposition decoration | stack / owner approval required | stack / owner approval required | Keep badge, jar stack/nut bed, product claim, and baker figures associated. Tablet may retain central composition with reduced figure offsets. Mobile puts claim in normal flow and requires approval for figure placement/omission; product imagery remains informative and visible. | P-004–P-006, P-019, P-020, P-030 |
| `faq` | preserve | preserve | reflow | reflow | stack / clip/reposition decoration | stack / clip/reposition decoration | FAQ heading/list precede community actions. Questions and answers use full available reading width; rows grow naturally. Actions wrap into full-width or two-column controls. Baker may reposition below actions or clip only if decorative classification is confirmed. | P-011, P-012, P-014, P-015, P-019, P-020, P-030, P-032 |
| `site-footer` | preserve | preserve | reflow | stack | stack | stack | Keep brand/contact first, then navigation groups, legal/contact/social material, then closing strip. Columns reduce from desktop set to 2 at tablet and 1 on mobile. Pattern clips locally; text and links never sit below it. Unreadable source copy remains pending rather than omitted. | P-004, P-012, P-013, P-020, P-030, P-035 |

All eleven sections are covered at all six required widths. Cells containing `owner approval required` identify only the unresolved visual decision; the underlying content must still receive a safe, accessible provisional layout.

## Section Transformation Details

### Header and navigation

- At 1440 and 1280, preserve the centered logo and split navigation only while every target remains readable and uncrowded.
- At the first width where full navigation violates spacing or target size, switch as one atomic behavior to a compact menu; do not progressively remove labels.
- Compact-menu trigger, icon, panel placement, focus trap/dismissal behavior, and visual state remain `Assumed` under `P-018` and `P-034`.
- Announcement and header heights become content-driven below desktop. This responsive growth must not feed back into the 1440 section measurements.

### Editorial and feature compositions

- For `about`, `purpose`, and `featured-product`, identify each image-caption/control group before grid collapse. Groups remain contiguous when stacked.
- Preserve informative food/product imagery. Only `L1-pattern` and confirmed decorative `L2-edge-decor` may clip or move without changing reading order.
- Desktop edge labels and vertical annotations rotate to horizontal on 390/320 when vertical text would require sideways reading or collide with content.
- Mobile figure/decorative visibility is unresolved. Phase 3 must produce variants with retained, repositioned, and—only if confirmed non-informational—omitted decoration for owner review under `P-019`/`P-020`.

### Product grid

| Width | Target columns | Minimum guard | Classification |
| ---: | ---: | --- | --- |
| 1440 | staggered 4–3–4, 11 tiles | Exact measured card geometry and row offsets | preserve |
| 1280 | 4 preferred, 3 permitted only if measured card ratio fails | Maintain reference tile aspect and usable gaps | preserve / reflow |
| 1024 | 3 | No card label collision | reflow |
| 768 | 2 | Preserve rounded tile aspect and visual rhythm | reflow |
| 390 | 2 conditional, otherwise 1 | Each card must retain at least ~160 px usable width after gutters/gap | stack |
| 320 | 1 preferred | No horizontal scrolling or compressed label | stack |

The 390 two-column threshold is `Assumed`; it must be tested with real product content under `P-024` and may resolve to one column. Apparent blank tiles remain present until `P-025` is resolved.

### FAQ and action clusters

- FAQ disclosure headings remain buttons with visible focus and expanded state; answers are not truncated by fixed heights.
- Community, Order Now, Follow Us, carousel, and menu controls have minimum 44 × 44 px targets with at least 8 px separation where adjacent.
- At 390/320, action labels remain complete. Controls can become full width, but visual priority remains Order Now, WhatsApp Community, then Follow Us unless architecture evidence specifies another order.
- Exact FAQ behavior and external destinations remain outside this task under `P-009`, `P-011`, `P-012`, `P-014`, and `P-015`.

## Decoration Policy

1. All absolute decoration remains inside its owning section's positioned wrapper.
2. Wrappers may use local clipping; global `overflow-x: hidden` is forbidden as a repair mechanism.
3. Reposition first, scale second, clip third. Omission is last resort and requires owner approval under `P-020` plus confirmation that the asset is decorative under `P-030`.
4. `L1-pattern` may crop freely if it does not encode content. `L2-edge-decor` may crop at the canvas edge but may not cover text, controls, or informative media.
5. `L4-media` product/food imagery is informative by default and cannot be hidden merely to simplify mobile layout.
6. Decorations use `pointer-events: none`, cannot enter keyboard order, and must not enlarge the document scroll width.
7. Section cross-boundary overlaps remain owned by one section. On narrow screens they may collapse into normal flow rather than becoming global absolute elements.

## Overflow Guards

- At every acceptance width, assert document scroll width does not exceed viewport width.
- Use `min-width: 0` on grid/flex content wrappers and allow long URLs/legal strings to wrap safely.
- Raster media uses bounded width/height and explicit object-fit/object-position contracts; intrinsic dimensions cannot force overflow.
- Display typography may scale and wrap within its section but cannot use unbounded `white-space: nowrap` on mobile.
- Pills may wrap their group; label text inside a control remains unbroken unless the source label itself contains multiple lines.
- Focus outlines must remain visible and must not be clipped by section wrappers.
- Verify at 1440, 1280, 1024, 768, 390, and 320 independently after fonts and images load.

## Tap, Readability, and Accessibility Requirements

- Interactive targets: minimum 44 × 44 CSS px at 1024 and below; preserve or improve this at desktop where source controls are smaller.
- Body text: 16 px preferred on mobile with line-height 1.4–1.6; compact labels no smaller than 12 px unless owner-approved source fidelity requires otherwise.
- Reading measure: target approximately 45–75 characters for prose; FAQ answers and footer copy become wider/full-row blocks before font size is reduced.
- Contrast: validate text/control combinations against WCAG AA. If sampled brand colors fail, use the closest token-preserving accessible treatment and ledger the visual delta under `P-023` rather than silently changing the brand color.
- Keyboard order follows DOM order; compact navigation, FAQ, and carousel states expose names, state, and visible focus.
- Reduced motion disables smooth scrolling and non-essential transitions. No autoplay is permitted without resolving `P-017`.
- Informative images receive role-based alt text; decorative images use empty alternative text only after classification is confirmed under `P-030`.

## Responsive Risk Register

| Risk ID | Risk | Affected widths/sections | Current assumption | Required evidence / resolution | Pending | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `R-001` | Compact navigation has no visual source | 1024–320, header | Use a navy/gold/cream disclosure consistent with existing tokens | Owner review of open/closed states and exact switch point | P-018, P-034 | Open |
| `R-002` | Collage order may lose desktop visual associations | 768–320, purpose/about/feature | Keep each media-caption-control group contiguous in semantic order | Architecture reconciliation plus breakpoint screenshots | P-019, P-031 | Open |
| `R-003` | Edge decorations may collide or create overflow | 1024–320, hero/products/testimonial/FAQ | Reposition, scale, then clip locally | Owner approval for any omission | P-020, P-030 | Open |
| `R-004` | Unknown fonts alter wraps and section heights | All widths, all text sections | Use metric-compatible replaceable families | Font comparison and production font confirmation | P-001–P-003 | Open |
| `R-005` | Product labels/content may invalidate proposed columns | 1024–320, products | Use visible content and retain all 11 measured tiles | Final catalog and responsive card tests | P-024, P-025 | Open |
| `R-006` | Dense footer/legal copy may become unreadable | 768–320, footer | Stack and increase height; never omit uncertain copy | Canonical footer content and accessibility review | P-013, P-030, P-035 | Open |
| `R-007` | CTA/community labels or destinations may change width/priority | 390–320, FAQ/header | Full-width wrapping controls with centralized content | Confirm final labels/URLs | P-009, P-011, P-012 | Open |
| `R-008` | Sampled brand colors may fail contrast in some combinations | All widths, controls/text | Preserve reference first; create explicit accessible state variants | Contrast audit and owner approval of visual delta | P-023 | Open |

## Independent Viewport Validation

For each target width, Phase 3 must render and review the complete page independently. A viewport passes only when:

1. All eleven canonical sections and all essential content are present in DOM order.
2. The 1440 render retains exact measured geometry and is unaffected by responsive rules.
3. No element creates horizontal document overflow.
4. No text, control, product image, or informative illustration is obscured by decoration.
5. Target sizes, visible focus, reading measures, line wrapping, and image-caption associations pass review.
6. Section-local decorations remain bounded and any omission has owner approval linked to `P-020`/`P-030`.
7. A fresh screenshot records each composition; differences are reviewed per viewport rather than extrapolated from desktop.

## P1-T09 Completion Evidence

- Coverage: 11 canonical sections × 6 required widths = 66 explicit classification cells.
- Grid behavior: desktop measured 4–3–4 / 11-tile contract plus explicit 1280/1024/768/390/320 column rules.
- Responsive policies: canonical content order, decoration handling, overflow guards, tap/readability/accessibility requirements, and independent viewport gates.
- Risk records: 8 open responsive risks.
- Primary assumptions: compact navigation below the first failing desktop width; content-driven section heights below 1440; semantic stacking of editorial groups; conditional two-column products at 390; local decoration clipping only.
- Pending IDs referenced: `P-001`–`P-007`, `P-009`–`P-020`, `P-023`–`P-027`, `P-030`–`P-035`.
