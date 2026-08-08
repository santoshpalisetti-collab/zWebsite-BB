# Phase 1 Design Token Specification

## Authority and Evidence Rules

- Source: `Webpage.png`, verified at 1440 × 7820 pixels with origin `(0, 0)`.
- Desktop authority: values describe the 1440-pixel reference composition. They are not production brand specifications.
- Evidence classes: `Measured` means sampled or counted from source pixels; `Observed` means visually unambiguous but not isolated to a final pixel; `Inferred` means derived from repeated composition; `Assumed` means a reversible implementation choice.
- Confidence: `High`, `Medium`, or `Low` expresses reliability of the value, not approval status.
- Every sampled visual token remains open under `P-023`. Font identities and exact font metrics remain open under `P-001`–`P-003`.
- Phase 2 may add unique compliance values when the reference requires them; it must not force all measurements onto a generic scale.

## Raw Source Evidence

### Canvas and surface samples

| Evidence ID | Source region / coordinates | Samples | Result | Class | Tolerance | Confidence | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `E-COLOR-001` | Announcement, clean field around `(10,10)`, `(720,30)`, `(1430,10)` | 3 interior pixels | `rgb(181 158 111)` / `#B59E6F` | Measured | RGB ±0 | High | P-023 |
| `E-COLOR-002` | White fields in header/purpose at clean edge points | 3+ interior pixels | `rgb(255 255 255)` / `#FFFFFF` | Measured | RGB ±0 | High | P-023 |
| `E-COLOR-003` | Story/footer navy at `(10,1200)`, `(10,7500)` and clean peers | 3+ interior pixels | `rgb(52 71 104)` / `#344768` | Measured | RGB ±0 | High | P-023 |
| `E-COLOR-004` | Products-to-FAQ field at `(10,3800)`, `(10,5300)`, `(10,7000)` | 3+ interior pixels | `rgb(240 227 214)` / `#F0E3D6` | Measured | RGB ±0 | High | P-023 |
| `E-COLOR-005` | Hero headline interiors | Repeated covered glyph pixels | dominant `rgb(224 208 186)` / `#E0D0BA` | Measured | RGB ±2 | Medium | P-023 |
| `E-COLOR-006` | Product tile interiors | Repeated large flat regions | `rgb(181 158 111)` / `#B59E6F` | Measured | RGB ±0 | High | P-023, P-025 |
| `E-COLOR-007` | Vegetarian/community green interiors | Repeated saturated pixels | dominant `rgb(98 173 83)` / `#62AD53` | Measured | RGB ±2 | Medium | P-023, P-026 |
| `E-COLOR-008` | Testimonial star interiors | Repeated saturated pixels | dominant `rgb(230 199 54)` / `#E6C736` | Measured | RGB ±2 | Medium | P-023 |
| `E-COLOR-009` | Follow Us dot interior | Repeated saturated pixels | dominant `rgb(202 0 136)` / `#CA0088` | Measured | RGB ±2 | Medium | P-023 |
| `E-COLOR-010` | Primary dark copy interiors | Fully covered glyph pixels | near `rgb(0 0 0)` / `#000000` | Measured | RGB ±4 | Medium | P-023 |

Exact flat-color counts from the full canvas support the four structural colors: peach 3,545,027 pixels, white 3,048,580 pixels, gold 1,062,790 pixels, and navy 1,020,674 pixels. Counts are evidence of repetition, not coverage targets.

### Geometry evidence used by tokens

| Evidence ID | Reference observation | Class | Tolerance | Confidence | Pending |
| --- | --- | --- | ---: | --- | --- |
| `E-GEO-001` | Canonical canvas width is 1440 px | Measured | 0 px | High | none |
| `E-GEO-002` | Full-width hard transitions occur at y=60, 1176, 1709, 3650, 3711, 7414, and 7752 | Measured | 0 px | High | none |
| `E-GEO-003` | Eleven product cards use a measured staggered 4–3–4 desktop arrangement | Measured | ±2 px local edges | High | P-024, P-025 |
| `E-GEO-004` | Primary pills are capsule-ended; circular badges and carousel controls are true circles | Observed | ±2 px | High | P-023 |
| `E-GEO-005` | Testimonial card and story media use large softened corners | Observed | ±4 px | Medium | P-023 |
| `E-GEO-006` | Most depth is produced by overlaps and color contrast; conventional drop shadows are weak or absent | Observed | ±2 px blur/spread | Medium | P-023 |

## Color Tokens

| Token | Value | Intended role | Class | Confidence | Replacement / validation policy | Pending |
| --- | --- | --- | --- | --- | --- | --- |
| `--color-surface-white` | `#FFFFFF` | Header, hero, purpose, card surfaces | Measured | High | Preserve exact value unless production tokens prove otherwise | P-023 |
| `--color-surface-peach` | `#F0E3D6` | Products, testimonials, feature, FAQ field | Measured | High | Preserve exact value at desktop comparison | P-023 |
| `--color-brand-navy` | `#344768` | Story/footer fields, CTA fill, serif emphasis | Measured | High | Use one semantic token; local raster variants are not new tokens | P-023 |
| `--color-brand-gold` | `#B59E6F` | Announcement, ticker, cards, gold CTA fill | Measured | High | Separate semantic role from line token even if values match | P-023 |
| `--color-line-gold` | `#B59E6F` | Underlines, rules, selected outlines | Measured | High | Retain separate token for independent refinement | P-023 |
| `--color-display-wash` | `#E0D0BA` | Hero background display lettering | Measured | Medium | Validate against clean glyph interiors and opacity behavior | P-023 |
| `--color-text-dark` | `#000000` | Primary body/UI text | Measured | Medium | Re-sample per text block before final lock; anti-aliasing excluded | P-023 |
| `--color-text-on-dark` | `#FFFFFF` | Copy and controls over navy | Observed | High | Use white unless source crop reveals tinted text | P-023 |
| `--color-accent-green` | `#62AD53` | Vegetarian and community accents | Measured | Medium | Certification meaning and asset color remain unapproved | P-023, P-026 |
| `--color-star-yellow` | `#E6C736` | Testimonial rating stars | Measured | Medium | Validate after clean icon/asset decision | P-023, P-034 |
| `--color-social-pink` | `#CA0088` | Follow Us accent dot | Measured | Medium | Do not infer platform identity | P-012, P-023, P-034 |
| `--color-focus-ring` | `#62AD53` | Derived keyboard focus indicator on light fields | Assumed | Low | Must meet 3:1 adjacent contrast; switch to navy/white by surface | P-018, P-023 |

No gradients are confirmed. Texture and photographic color variations remain asset-level evidence and must not become global tokens.

## Typography Roles

Font family names are deliberately unspecified. Phase 2 must choose temporary metric-compatible fallbacks and keep each family replaceable. Line wrapping and occupied geometry take precedence over stylistic similarity.

| Role/token | Reference use | Source evidence | Desktop metric contract | Case/alignment | Class | Confidence | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `--font-display` | Three-line hero background statement | Large condensed/high-contrast serif behind jar; spans nearly full canvas width | Fit measured hero text box and preserve three deliberate lines; tight leading, visually heavy weight | Uppercase; centered | Observed | High | P-001, P-003, P-035 |
| `--font-heading-serif` | Story belief, purpose statements, testimonial quote, feature claim | Navy editorial serif with compact multi-line wraps | Role-specific sizes required; do not share one fixed size across sections; preserve source line count and block width | Sentence/title case; mostly centered or left by section | Observed | High | P-001, P-003 |
| `--font-ui` | Nav, pills, grid label, ticker | Compact clean sans; CTA labels commonly bold | Measure each control's occupied width before selecting size; medium/bold weight candidates only | Mixed case; centered in controls | Observed | High | P-002, P-003 |
| `--font-body` | Story paragraphs, purpose copy, FAQ answers | Neutral sans with dense but readable paragraphs | Match paragraph width, line count, and leading independently per section | Sentence/uppercase mixes; left aligned | Observed | High | P-002, P-003, P-013, P-015, P-035 |
| `--font-label` | Captions, vertical notes, footer utility copy | Compact sans at smallest source sizes | Preserve orientation and spacing at 1440; narrow layouts rotate vertical labels back to horizontal where needed | Uppercase/mixed; horizontal or vertical | Observed | Medium | P-002, P-003, P-031 |

### Typography metric tokens

| Token pattern | Phase 2 value rule | Class | Tolerance / acceptance | Pending |
| --- | --- | --- | --- | --- |
| `--type-{section}-{role}-size` | Derive from the measured text rectangle; unique section values are allowed | Inferred | Occupied block height ±2 px after font load | P-001–P-003 |
| `--type-{section}-{role}-line-height` | Preserve measured baseline spacing and line count | Inferred | Baseline rhythm ±1 px per line; total block ±2 px | P-003 |
| `--type-{section}-{role}-tracking` | Start neutral, then fit measured width without altering content | Assumed | Block width ±2 px; avoid tracking compensation beyond visually credible bounds | P-003, P-035 |
| `--type-{section}-{role}-weight` | Select nearest visual stem weight after family selection | Assumed | No final numeric claim until font is known | P-001–P-003 |
| `--type-label-min-mobile` | 12 px minimum for non-legal labels; 14–16 px preferred for body | Assumed | WCAG readability review at 320/390 | P-018, P-019 |

Do not use font synthesis as a fidelity shortcut. Prevent layout capture until fonts report loaded. Small footer/legal text may remain below the preferred mobile size only if owner-approved and still legible; otherwise reflow it under `P-013`.

## Layout and Spacing Tokens

### Fixed structural tokens

| Token | Value | Class | Confidence | Use | Pending |
| --- | ---: | --- | --- | --- | --- |
| `--reference-width` | `1440px` | Measured | High | Canonical desktop comparison viewport | none |
| `--page-max` | `1440px` | Measured | High | Reference composition cap; wider screens center the composition | none |
| `--section-announcement-height` | `60px` | Measured | High | 1440 desktop target only | none |
| `--section-ticker-height` | `61px` | Measured | High | 1440 desktop target only | none |
| `--footer-closing-strip-height` | `68px` | Measured | High | y=7752–7820 | none |
| `--content-wide` | `calc(100% - 2 * var(--section-gutter))` | Inferred | Medium | Shared bounded content region | P-023 |
| `--content-reading` | section-specific measured width | Inferred | Medium | Body/FAQ readable measure; not one universal pixel value | P-003, P-023 |

### Reference-derived spacing scale

These values are implementation candidates, not claims that the source used an 8-pixel system. Measured one-off coordinates override this scale.

| Token | Value | Class | Confidence | Intended use | Pending |
| --- | ---: | --- | --- | --- | --- |
| `--space-1` | `4px` | Assumed | Medium | Micro icon/text adjustment | P-023 |
| `--space-2` | `8px` | Assumed | Medium | Tight inline gap | P-023 |
| `--space-3` | `12px` | Assumed | Medium | Compact control/content gap | P-023 |
| `--space-4` | `16px` | Assumed | Medium | Standard local gap | P-023 |
| `--space-5` | `24px` | Inferred | Medium | CTA/copy spacing | P-023 |
| `--space-6` | `32px` | Inferred | Medium | Card internals and mobile gutter candidate | P-023 |
| `--space-7` | `48px` | Inferred | Medium | Section subsection separation | P-023 |
| `--space-8` | `64px` | Inferred | Medium | Desktop block spacing | P-023 |
| `--space-9` | `96px` | Inferred | Low | Major desktop separation | P-023 |
| `--section-gutter` | measurement-owned by viewport/section | Inferred | Medium | Must be resolved from geometry sheet, never guessed globally | P-023 |
| `--grid-gap` | measurement-owned by section | Inferred | Medium | Product/editorial grids require independent values | P-023 |

Responsive gutter floor: 16 px at 320, 20 px at 390, 32 px at 768, and measurement-derived at 1024–1440. These floors are `Assumed` under `P-019`, may expand when space allows, and must not alter the 1440 reference.

## Radius, Border, Rule, and Shadow Tokens

| Token | Value contract | Class | Confidence | Validation | Pending |
| --- | --- | --- | --- | --- | --- |
| `--radius-pill` | `9999px` implementation convention | Inferred | High | End caps must remain semicircular at every control height | P-023 |
| `--radius-circle` | `50%` with equal width/height | Inferred | High | Brand badges/arrows remain true circles | P-023 |
| `--radius-product-tile` | Measure repeated tile corner tangent; provisional 42–52 px at 1440 | Observed | Medium | All 11 visible tiles share one measured radius; ±2 px | P-023, P-025 |
| `--radius-testimonial` | Measure card corner tangent; provisional 42–56 px at 1440 | Observed | Medium | Compare corners in section crop; ±2 px | P-023 |
| `--radius-story-card` | Measure granola card corner tangent; provisional 28–36 px at 1440 | Observed | Medium | Preserve lower/upper corner treatment; ±2 px | P-023 |
| `--border-control` | 2–3 px where outlined pills/lockups are visibly stroked | Observed | Medium | Sample fully covered stroke interior; ±1 px | P-023 |
| `--rule-thin` | 1–2 px for FAQ rows, title underline, and minor separators | Observed | Medium | Keep section-specific color/length | P-023 |
| `--shadow-none` | `none` on flat tiles and most controls | Observed | Medium | Do not add generic elevation | P-023 |
| `--shadow-testimonial` | No independent dark shadow confirmed; use only if overlay proves a low-opacity edge effect | Observed | Low | Any effect must be measured and delta-logged | P-023 |

## Layer Tokens

The numeric values are an implementation mapping, not global stacking instructions. Each section creates a stacking context only when overlap requires it.

| Token | Value | Layer | Contents |
| --- | ---: | --- | --- |
| `--z-surface` | `0` | `L0-surface` | Section field |
| `--z-pattern` | `10` | `L1-pattern` | Botanical/low-contrast texture |
| `--z-edge-decor` | `20` | `L2-edge-decor` | Cropped oats, grains, fragments |
| `--z-layout` | `30` | `L3-layout` | Grid/flex structure |
| `--z-media` | `40` | `L4-media` | Product/editorial imagery |
| `--z-overlay` | `50` | `L5-overlay` | Boundary overlaps and image CTAs |
| `--z-content` | `60` | `L6-content` | Readable text and controls |
| `--z-emphasis` | `70` | `L7-emphasis` | Foreground fragments/badges/arrows |

Rules: all `L1`/`L2` visuals are pointer-inert; essential content remains above decoration; no arbitrary value above `--z-emphasis`; no global absolute layer; and no global overflow suppression may conceal a local positioning defect.

## Motion and Interaction Tokens

| Token | Provisional value | Class | Confidence | Policy | Pending |
| --- | ---: | --- | --- | --- | --- |
| `--duration-fast` | `120ms` | Assumed | Low | Hover/focus color response only | P-014, P-017, P-023 |
| `--duration-standard` | `240ms` | Assumed | Low | Disclosure/carousel state if later confirmed | P-014, P-017, P-023 |
| `--easing-standard` | `ease-out` | Assumed | Low | No ornamental motion inferred | P-014, P-017 |
| `--tap-target-min` | `44px` | Assumed accessibility constraint | High | Minimum interactive width and height at narrow widths | P-018, P-019 |

Under `prefers-reduced-motion: reduce`, non-essential transitions become instantaneous and smooth scrolling is disabled. The still image supplies no evidence for autoplay, looping, parallax, reveal animations, or decorative motion; none is authorized.

## Phase 2 Replacement and Validation Policy

1. Import exact geometry from the lead-validated measurement sheet; it supersedes provisional ranges in this file.
2. Use the four measured structural colors exactly for the first 1440 render.
3. Select temporary fonts by matching line count, occupied width/height, cap height, and weight, in that order; record the choice as `Assumed` under `P-001`–`P-003`.
4. Measure unique type, spacing, radius, border, and effect values from section crops rather than coercing them onto the candidate scale.
5. Validate every token change through a fresh 1440 overlay/diff. Do not promote an anti-aliased raster variant into a semantic color.
6. Production tokens supplied later replace semantic values centrally without changing section ownership or content order.

## P1-T07 Completion Evidence

- Color records: 12 semantic tokens supported by 10 raw color evidence records.
- Typography: 5 family roles and 5 metric-rule records, with no unverified family named.
- Layout/spacing: 7 structural records and 11 spacing candidates.
- Shape/effects: 9 radius/border/rule/shadow contracts.
- Layering: complete `L0`–`L7` mapping.
- Motion/accessibility: 4 provisional interaction tokens plus reduced-motion policy.
- Open dependencies: `P-001`, `P-002`, `P-003`, `P-012`, `P-013`, `P-014`, `P-017`, `P-018`, `P-019`, `P-023`, `P-025`, `P-026`, `P-030`, `P-031`, `P-034`, `P-035`.
