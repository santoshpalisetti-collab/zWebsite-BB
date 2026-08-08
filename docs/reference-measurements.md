# Reference Measurements — Canvas and Geometry

## Scope and Authority

This document is the exclusive Phase 1 geometry deliverable for `P1-T01`, `P1-T02`, and `P1-T03`. `Webpage.png` is authoritative. Coordinates use source pixels with top-left origin `(0, 0)` and half-open rectangles: `x <= pixel < x + width`, `y <= pixel < y + height`.

No rectangle in this document was derived from a scaled preview. Temporary crops used for inspection existed only under `/tmp` and are not deliverable assets.

## Source Evidence Register

| Field | Value | Evidence class | Evidence method | Pending IDs |
| --- | --- | --- | --- | --- |
| Source file | `Webpage.png` | Measured | Filesystem inspection | none |
| SHA-256 | `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd` | Measured | `shasum -a 256 Webpage.png` | none |
| Canvas | `1440 × 7820` px | Measured | PNG metadata through `sips` and Pillow | none |
| Color model | RGB source with alpha-capable PNG container | Measured | PNG metadata/Pillow decode | none |
| Coordinate origin | `(0, 0)`, top-left | Assumed | Adopted deterministic measurement convention | P-021 |
| Geometry baseline | Original source pixels at device scale factor 1 | Assumed | Phase 1 deterministic baseline | P-021 |
| Measurement acceptance | Per-record tolerance, not aggregate similarity | Assumed | Phase 1 comparison policy | P-022 |
| Analysis date | `2026-08-08` | Measured | Current workspace date | none |

## Evidence and Tolerance Conventions

| Evidence class | Meaning in this register |
| --- | --- |
| `Measured` | Exact metadata, hard color transition, exact-color connected component, or directly bounded source-pixel feature. |
| `Observed` | Rectangle read from original-resolution inspection where anti-aliasing, transparency, shadow, or irregular imagery prevents an exact component boundary. |
| `Inferred` | Ownership boundary or composition envelope required by the canonical section model but not encoded by a hard full-width transition. |
| `Assumed` | Future implementation contract that the screenshot cannot independently prove. |

Tolerance applies independently to each rectangle edge. `0 px` is reserved for metadata and hard full-width boundaries; `±1–2 px` covers anti-aliased solid shapes; `±4–8 px` covers observed media/content bounds; and `±10–20 px` covers irregular transparent subjects or inferred ownership boundaries. Text occupied geometry remains coupled to unknown font metrics under `P-003`.

## Hard Full-Width Transitions

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-ANNOUNCEMENT-001 | announcement | Canvas top / gold band start | 0 | 0 | 1440 | 1 | Edge-row exact RGB scan | canvas | top edge | Measured | 0 px | L0-surface | Starts `#B59E6F` field | P-023 |
| M-ANNOUNCEMENT-002 | announcement | Gold-to-white transition | 0 | 60 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Row 59 is gold; row 60 is transition/white ownership start | P-023 |
| M-ABOUT-001 | about | White-to-navy story transition | 0 | 1176 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Story media and badge intentionally overlap this boundary | P-023 |
| M-PURPOSE-001 | purpose | Navy-to-white transition | 0 | 1709 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Ends story navy band; purpose starts | P-023 |
| M-TICKER-001 | brand-ticker | White-to-gold transition | 0 | 3650 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Independent separator ownership | P-023 |
| M-PRODUCTS-001 | products | Gold-to-peach transition | 0 | 3711 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Product field starts after one transition row | P-023 |
| M-FOOTER-001 | site-footer | Peach-to-navy transition | 0 | 7414 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | FAQ baker terminates at/near boundary | P-023 |
| M-FOOTER-002 | site-footer | Navy-to-gold closing-strip transition | 0 | 7752 | 1440 | 1 | Edge and dominant-row exact RGB scan | canvas | full-width boundary | Measured | 0 px | L0-surface | Botanical navy field ends | P-023 |
| M-FOOTER-003 | site-footer | Canvas bottom | 0 | 7819 | 1440 | 1 | PNG extent | canvas | bottom edge | Measured | 0 px | L0-surface | Half-open document end is y=7820 | none |

## Canonical Section Bounds

The eleven canonical ownership bands below are contiguous and non-overlapping. Their heights sum exactly to `7820 px`.

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M-ANNOUNCEMENT-010 | announcement | Canonical section band | 0 | 0 | 1440 | 60 | Exact full-width color run | canvas | full width | Measured | 0 px | L0-surface | Announcement action text remains content-owned | P-027 |
| M-SITE-HEADER-010 | site-header | Canonical section band | 0 | 60 | 1440 | 116 | Content ownership inspection | previous section bottom | full width | Observed | ±4 px | L0-surface | White surface continues into hero; y=176 is ownership, not color change | P-010, P-021, P-022 |
| M-HERO-010 | hero | Canonical section band | 0 | 176 | 1440 | 749 | Original-pixel content extent inspection | site-header bottom | full width | Observed | ±8 px | L0-surface | Hero imagery/display type extend internally; about badge approaches this boundary | P-003, P-005, P-021, P-022 |
| M-ABOUT-010 | about | Canonical section band | 0 | 925 | 1440 | 784 | Hard navy boundary plus composition ownership | hero bottom | full width | Inferred | ±8 px | L0-surface | White upper lead-in and navy lower band are one story composition | P-005, P-007, P-022, P-032 |
| M-PURPOSE-010 | purpose | Canonical section band | 0 | 1709 | 1440 | 1941 | Hard outer color boundaries | about bottom | full width | Measured | 0 px outer; ±8 px internal | L0-surface | Includes title illustration, collage, principles, and lower CTA | P-006, P-031 |
| M-TICKER-010 | brand-ticker | Canonical section band | 0 | 3650 | 1440 | 61 | Exact full-width color run | purpose bottom | full width | Measured | 0 px | L0-surface | Single-line statement may clip horizontally | P-035 |
| M-PRODUCTS-010 | products | Canonical section band | 0 | 3711 | 1440 | 1434 | Content ownership inspection on shared peach field | ticker bottom | full width | Observed | ±8 px | L0-surface | Ends before testimonial composition ownership; no color boundary at y=5145 | P-024, P-025 |
| M-TESTIMONIALS-010 | testimonials | Canonical section band | 0 | 5145 | 1440 | 645 | White card/decor composition ownership | products bottom | full width | Inferred | ±12 px | L0-surface | Shares peach/botanical field with adjacent sections | P-016, P-017, P-022 |
| M-FEATURED-PRODUCT-010 | featured-product | Canonical section band | 0 | 5790 | 1440 | 810 | Product-stack composition ownership | testimonials bottom | full width | Inferred | ±12 px | L0-surface | Botanical pattern continues behind composition | P-004, P-005, P-006 |
| M-FAQ-010 | faq | Canonical section band | 0 | 6600 | 1440 | 814 | FAQ heading/list/control ownership to hard footer boundary | featured-product bottom | full width | Inferred | ±12 px top; 0 px bottom | L0-surface | FAQ pill visually starts above inferred boundary by 41 px; retained as local overlap | P-014, P-015, P-019, P-032 |
| M-FOOTER-010 | site-footer | Canonical section band | 0 | 7414 | 1440 | 406 | Exact outer color boundaries | faq bottom | full width | Measured | 0 px | L0-surface | Includes 338 px navy information field and 68 px gold strip | P-013 |

### Vertical reconciliation

`60 + 116 + 749 + 784 + 1941 + 61 + 1434 + 645 + 810 + 814 + 406 = 7820`.

## Header and Hero Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-SITE-HEADER-020 | site-header | Navigation content container | 215 | 60 | 1010 | 116 | Original-pixel bounding inspection | section | centered | Observed | ±6 px | L3-layout | Includes left links, centered logo, right links | P-004, P-010 |
| M-SITE-HEADER-021 | site-header | Center logo visible bounds | 613 | 91 | 215 | 81 | Original-pixel visual bounds | navigation container | center | Observed | ±4 px | L4-media | Clean source logo unavailable | P-004 |
| M-SITE-HEADER-022 | site-header | Header Order Now text-link bounds | 1110 | 126 | 105 | 27 | Original-pixel visual bounds | navigation container | right | Observed | ±4 px | L6-content | Underlined text link, not a filled pill | P-009, P-010 |
| M-HERO-020 | hero | Display headline envelope | 64 | 226 | 1298 | 551 | Original-pixel glyph envelope inspection | section | center / clipped right | Observed | ±8 px | L3-layout | Three oversized lines; final line is partially obscured by media | P-001, P-003, P-035 |
| M-HERO-021 | hero | Jar visible bounds | 552 | 304 | 331 | 373 | Original-pixel subject inspection | hero headline | center | Observed | ±8 px | L4-media | Lower jar is occluded by foreground nuts | P-005 |
| M-HERO-022 | hero | Foreground nut-bed bounds | 224 | 589 | 946 | 183 | Original-pixel subject inspection | hero jar | center / foreground overlap | Observed | ±12 px | L5-overlay | Irregular transparent subject and soft shadow | P-005 |
| M-HERO-023 | hero | Hero product composition envelope | 224 | 304 | 946 | 468 | Union of jar and foreground nut bounds | section | center | Observed | ±12 px | L4-media | Jar and nuts must scale as coordinated layers | P-005, P-033 |
| M-HERO-024 | hero | Vegetarian mark | 1268 | 281 | 59 | 59 | Original-pixel square bounds | section | right | Measured | ±2 px | L7-emphasis | Meaning/source not inferred | P-026 |
| M-HERO-025 | hero | Supporting line envelope | 365 | 840 | 489 | 38 | Original-pixel text bounds | product composition bottom | baseline | Observed | ±6 px | L6-content | Font metrics affect occupied width | P-002, P-003 |
| M-HERO-026 | hero | Primary Order Now pill | 867 | 830 | 239 | 59 | Exact navy connected component | supporting line | right / baseline | Measured | ±2 px | L7-emphasis | White leading dot interrupts fill but outer component is stable | P-009, P-023 |

## About / Brand Story Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-ABOUT-020 | about | Story content envelope | 151 | 875 | 1145 | 765 | Original-pixel union inspection | section | centered / edge overlaps | Observed | ±10 px | L3-layout | Includes badge, media card, icons, statement, edge label, angled control | P-005, P-007, P-032 |
| M-ABOUT-021 | about | Circular brand badge | 150 | 875 | 163 | 151 | Original-pixel ring/subject bounds | media card | top-left overlap | Observed | ±5 px | L7-emphasis | Badge crosses hero/about ownership boundary | P-004 |
| M-ABOUT-022 | about | Granola media card | 218 | 950 | 518 | 636 | Original-pixel rounded card bounds | section | left | Observed | ±5 px | Crosses white/navy boundary at y=1176 by 410 px | P-005, P-008 |
| M-ABOUT-023 | about | Ingredient badge-grid envelope | 761 | 955 | 466 | 186 | Original-pixel icon union | section | right | Observed | ±8 px | Two rows of five circular marks | P-007, P-026 |
| M-ABOUT-024 | about | Belief statement envelope | 770 | 1225 | 532 | 302 | Original-pixel text block bounds | navy band | left | Observed | ±10 px | Serif metrics and wrap are pending | P-001, P-003, P-035 |
| M-ABOUT-025 | about | Left-edge Order Now label | 0 | 1244 | 184 | 65 | Original-pixel content bounds | canvas left / navy band | edge overlap | Observed | ±8 px | Text-only edge treatment; interaction intent is not visually provable | P-009, P-032 |
| M-ABOUT-026 | about | Angled About Us control | 1071 | 1514 | 225 | 126 | Exact gold connected-component outer bbox | section | right / rotated | Measured | ±3 px | Filled pill is rotated; bbox includes rotation envelope | P-032 |

## Purpose / Editorial Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-PURPOSE-020 | purpose | Purpose title composition | 221 | 1781 | 1026 | 622 | Original-pixel union inspection | section | centered | Observed | ±12 px | Includes two character illustrations, title, support copy, mark, and underline flourish | P-001, P-003, P-006, P-031 |
| M-PURPOSE-021 | purpose | Main bread media tile | 215 | 2371 | 511 | 661 | Original-pixel rectangular image bounds | section | left | Observed | ±4 px | Order pill overlaps right edge | P-005 |
| M-PURPOSE-022 | purpose | Granola process media tile | 755 | 2371 | 274 | 270 | Original-pixel rectangular image bounds | section | upper-right | Observed | ±4 px | Vertical annotation sits immediately right | P-005, P-031 |
| M-PURPOSE-023 | purpose | Brownie media tile | 925 | 2668 | 260 | 359 | Original-pixel rectangular image bounds | section | right | Observed | ±4 px | Vegetarian mark above/right is separate emphasis layer | P-005, P-026 |
| M-PURPOSE-024 | purpose | Bread-image Order Now pill | 637 | 2697 | 239 | 59 | Exact gold connected component | bread tile | right-edge overlap | Measured | ±2 px | Overlaps image and white gutter | P-009 |
| M-PURPOSE-025 | purpose | Principles headline envelope | 215 | 3094 | 1015 | 128 | Original-pixel text block inspection | section | left | Observed | ±8 px | Line wrap depends on font metrics | P-002, P-003, P-035 |
| M-PURPOSE-026 | purpose | Lower-left product image pair | 215 | 3308 | 289 | 153 | Original-pixel image union | section | left | Observed | ±5 px | Two adjacent baked-product crops | P-005 |
| M-PURPOSE-027 | purpose | Lower-right copy/media composition | 815 | 3237 | 381 | 357 | Original-pixel union inspection | section | right | Observed | ±10 px | Includes body copy, underlined label, cookie and biscuit images | P-002, P-003, P-005, P-031 |
| M-PURPOSE-028 | purpose | Lower Order Now pill | 210 | 3464 | 239 | 59 | Exact gold connected component | lower-left composition | left | Measured | ±2 px | White leading dot interrupts fill | P-009 |

## Brand Ticker and Products Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-TICKER-020 | brand-ticker | Full ticker surface | 0 | 3650 | 1440 | 61 | Exact full-width color run | section | full width | Measured | 0 px | L0-surface | Copy clips at horizontal edges | P-023, P-035 |
| M-PRODUCTS-020 | products | What We Bake lockup | 520 | 3787 | 400 | 100 | Original-pixel lockup bounds | section | center | Observed | ±6 px | Bespoke three-part outlined/filled title | P-004, P-034 |
| M-PRODUCTS-021 | products | Product-grid envelope | 216 | 3930 | 992 | 967 | Exact-color component union | section | center | Measured | ±2 px | Envelope covers visible 4–3–4 arrangement | P-024, P-025 |
| M-PRODUCTS-022 | products | Tile 01, row 1 column 1 | 216 | 3930 | 228 | 319 | Exact gold connected component | grid envelope | left | Measured | ±2 px | Contains visible Millet Brownie label | P-024, P-025 |
| M-PRODUCTS-023 | products | Tile 02, row 1 column 2 | 471 | 3930 | 228 | 319 | Exact gold connected component | grid envelope | left | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-024 | products | Tile 03, row 1 column 3 | 726 | 3930 | 227 | 319 | Exact gold connected component | grid envelope | left | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-025 | products | Tile 04, row 1 column 4 | 980 | 3930 | 228 | 319 | Exact gold connected component | grid envelope | right | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-026 | products | Tile 05, row 2 column 1 | 343 | 4252 | 228 | 319 | Exact gold connected component | grid envelope | left / staggered | Measured | ±2 px | Row is centered and offset 127 px from row 1 | P-024, P-025 |
| M-PRODUCTS-027 | products | Tile 06, row 2 column 2 | 598 | 4252 | 228 | 319 | Exact gold connected component | grid envelope | center | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-028 | products | Tile 07, row 2 column 3 | 853 | 4252 | 227 | 319 | Exact gold connected component | grid envelope | right / staggered | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-029 | products | Tile 08, row 3 column 1 | 216 | 4577 | 228 | 320 | Exact gold connected component | grid envelope | left | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-030 | products | Tile 09, row 3 column 2 | 471 | 4577 | 228 | 320 | Exact gold connected component | grid envelope | left | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-031 | products | Tile 10, row 3 column 3 | 726 | 4577 | 227 | 320 | Exact gold connected component | grid envelope | left | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-032 | products | Tile 11, row 3 column 4 | 980 | 4577 | 228 | 320 | Exact gold connected component | grid envelope | right | Measured | ±2 px | No visible product detail | P-024, P-025 |
| M-PRODUCTS-034 | products | Left oats edge decoration | 0 | 4143 | 268 | 641 | Original-pixel irregular subject bounds | section | left clipped edge | Observed | ±15 px | L2-edge-decor | Extends behind/alongside first and third grid rows | P-005, P-007 |
| M-PRODUCTS-035 | products | Right red-grain edge decoration | 1134 | 4090 | 306 | 702 | Original-pixel irregular subject bounds | section | right clipped edge | Observed | ±15 px | L2-edge-decor | Cropped by canvas edge | P-005, P-007 |
| M-PRODUCTS-036 | products | Product statement envelope | 231 | 4970 | 978 | 75 | Original-pixel text bounds | grid bottom | center | Observed | ±8 px | L6-content | Two centered lines | P-002, P-003, P-035 |
| M-PRODUCTS-037 | products | Products Order Now pill | 601 | 5085 | 238 | 59 | Exact navy connected component | statement bottom | center | Measured | ±2 px | L7-emphasis | Last product-owned control before testimonial overlap | P-009 |

## Testimonial Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-TESTIMONIALS-020 | testimonials | Testimonial composition envelope | 107 | 5188 | 1226 | 466 | Original-pixel union inspection | section | centered | Observed | ±12 px | L3-layout | Includes card, fragments, shadows, and carousel controls | P-005, P-016, P-017 |
| M-TESTIMONIALS-021 | testimonials | White rounded testimonial card | 221 | 5213 | 991 | 416 | Exact white connected component | section | center | Measured | ±2 px | L3-layout | Rounded boundary; shadow/anti-aliasing extends outside exact white bbox | P-016, P-023 |
| M-TESTIMONIALS-022 | testimonials | Left brownie fragment | 109 | 5188 | 235 | 208 | Original-pixel subject/shadow bounds | card | top-left overlap | Observed | ±12 px | L7-emphasis | Irregular subject; partly outside card | P-005, P-008 |
| M-TESTIMONIALS-023 | testimonials | Right brownie fragment | 1095 | 5222 | 238 | 205 | Original-pixel subject/shadow bounds | card | top-right overlap | Observed | ±12 px | L7-emphasis | Irregular subject; partly outside card | P-005, P-008 |
| M-TESTIMONIALS-024 | testimonials | Quote/rating/attribution envelope | 385 | 5314 | 664 | 219 | Original-pixel content union | card | center | Observed | ±10 px | L6-content | Text metrics and exact copy remain pending | P-001, P-003, P-016 |
| M-TESTIMONIALS-025 | testimonials | Previous/next control pair | 1019 | 5504 | 123 | 62 | Original-pixel circular control union | card | bottom-right | Observed | ±4 px | L7-emphasis | Two 59 px circles with narrow gap | P-017, P-034 |

## Featured Product Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-FEATURED-PRODUCT-020 | featured-product | Complete feature composition envelope | 286 | 5800 | 849 | 744 | Original-pixel union inspection | section | center | Observed | ±15 px | L3-layout | Includes jars, nuts, badge, two baker illustrations, and claim | P-004, P-005, P-006 |
| M-FEATURED-PRODUCT-021 | featured-product | Upper tilted jar | 514 | 5815 | 350 | 363 | Original-pixel subject bounds | composition | upper center / rotated | Observed | ±12 px | L4-media | Overlaps lower jar lid | P-005 |
| M-FEATURED-PRODUCT-022 | featured-product | Lower upright jar | 527 | 6150 | 278 | 327 | Original-pixel subject bounds | composition | center | Observed | ±10 px | L4-media | Lower area occluded by foreground nuts | P-005 |
| M-FEATURED-PRODUCT-023 | featured-product | Foreground nut bed | 304 | 6400 | 706 | 148 | Original-pixel irregular subject bounds | jar stack | center / foreground overlap | Observed | ±15 px | L5-overlay | Irregular alpha/shadow edge | P-005 |
| M-FEATURED-PRODUCT-024 | featured-product | Circular feature badge | 399 | 5932 | 163 | 163 | Original-pixel ring bounds | upper jar | left overlap | Observed | ±5 px | L7-emphasis | Badge overlaps tilted jar | P-004 |
| M-FEATURED-PRODUCT-025 | featured-product | Left baker illustration | 330 | 6113 | 181 | 337 | Original-pixel illustration bounds | composition | left | Observed | ±10 px | L4-media | Interacts visually with jar stack | P-006 |
| M-FEATURED-PRODUCT-026 | featured-product | Right baker illustration | 823 | 6270 | 254 | 262 | Original-pixel illustration bounds | composition | right | Observed | ±10 px | L4-media | Kneeling figure overlaps nut bed | P-006 |
| M-FEATURED-PRODUCT-027 | featured-product | Product claim envelope | 824 | 6082 | 276 | 127 | Original-pixel text/rule bounds | upper jar | right | Observed | ±8 px | L6-content | Serif metrics affect wrap | P-001, P-003, P-035 |

## FAQ / Community Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-FAQ-020 | faq | FAQ content envelope | 210 | 6559 | 1125 | 848 | Original-pixel union inspection | section | centered / lower-right decor | Observed | ±15 px | L3-layout | Top FAQ pill overlaps inferred section top by 41 px; baker ends near footer boundary | P-014, P-015, P-019, P-032 |
| M-FAQ-021 | faq | FAQ heading and underline | 215 | 6645 | 580 | 60 | Original-pixel content bounds | section | left | Observed | ±6 px | L6-content | Exact wording/punctuation is content-owned | P-015, P-035 |
| M-FAQ-022 | faq | FAQ gold pill | 1051 | 6559 | 161 | 58 | Exact gold connected component | section top | right / overlap | Measured | ±2 px | L7-emphasis | Interaction intent is uncertain | P-032 |
| M-FAQ-023 | faq | FAQ list envelope | 215 | 6719 | 949 | 401 | Original-pixel rules/text union | heading | left | Observed | ±8 px | L3-layout | Three visible rows with answers; text geometry depends on fonts/copy | P-002, P-003, P-014, P-015 |
| M-FAQ-024 | faq | WhatsApp Community pill | 219 | 7176 | 424 | 59 | Exact navy connected component | FAQ list bottom | left | Measured | ±2 px | L7-emphasis | Green leading dot; final URL unknown | P-011, P-034 |
| M-FAQ-025 | faq | Bottom Order Now pill | 697 | 7176 | 217 | 59 | Exact navy connected component | FAQ list bottom | center | Measured | ±2 px | L7-emphasis | Gold scribble extends outside pill | P-009 |
| M-FAQ-026 | faq | Follow Us pill | 219 | 7265 | 230 | 59 | Exact navy connected component | WhatsApp pill | left | Measured | ±2 px | L7-emphasis | Magenta leading dot; destinations unknown | P-012, P-034 |
| M-FAQ-027 | faq | Whisking baker illustration | 979 | 7030 | 356 | 377 | Original-pixel illustration bounds | section | bottom-right | Observed | ±15 px | L4-media | Cropped/terminated by footer boundary | P-006, P-020 |

## Footer Geometry

| Measurement ID | Section ID | Element | x | y | width | height | Evidence method | Parent anchor | Alignment | Evidence class | Tolerance | Layer | Crop / overlap notes | Pending IDs |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| M-FOOTER-020 | site-footer | Navy information field | 0 | 7414 | 1440 | 338 | Exact hard-transition bounds | section | full width | Measured | 0 px | L0-surface | Botanical pattern is painted over navy field | P-023 |
| M-FOOTER-021 | site-footer | Footer content container | 203 | 7444 | 1028 | 283 | Original-pixel content union | navy field | centered | Observed | ±10 px | L3-layout | Three principal columns | P-013 |
| M-FOOTER-022 | site-footer | Brand/contact column | 203 | 7444 | 347 | 277 | Original-pixel content bounds | footer container | left | Observed | ±8 px | L6-content | Logo plus address copy | P-004, P-013 |
| M-FOOTER-023 | site-footer | Navigation column | 639 | 7465 | 143 | 250 | Original-pixel content bounds | footer container | center | Observed | ±8 px | L6-content | Link destinations/labels require confirmation | P-009, P-010, P-013 |
| M-FOOTER-024 | site-footer | Legal/social column | 878 | 7518 | 353 | 194 | Original-pixel content bounds | footer container | right | Observed | ±8 px | L6-content | Registration, social, email, and phone content | P-012, P-013, P-034 |
| M-FOOTER-025 | site-footer | Botanical pattern field | 0 | 7580 | 1440 | 172 | Original-pixel repeated-art envelope | navy field | bottom / full width | Observed | ±8 px | L1-pattern | Pattern remains within navy area and behind text | P-007 |
| M-FOOTER-026 | site-footer | Closing gold strip | 0 | 7752 | 1440 | 68 | Exact full-width color run | section bottom | full width | Measured | 0 px | L0-surface | Solid `#B59E6F` through canvas bottom | P-023 |

## Primary Container Summary

The reference does not use one universal horizontal container. The stable desktop anchors for Phase 2 are:

| Container role | x range | Width | Evidence | Tolerance | Notes |
| --- | ---: | ---: | --- | --- | --- |
| Header navigation | `215–1225` | 1010 | Observed | ±6 px | Centered logo with asymmetric link groups |
| Hero principal composition | `224–1170` | 946 | Observed | ±12 px | Excludes right vegetarian mark |
| About story composition | `151–1296` | 1145 | Observed | ±10 px | Includes overlapping badge and rotated control |
| Purpose editorial core | `215–1230` | 1015 | Observed | ±10 px | Major tiles/copy align near x=215 |
| Product grid | `216–1208` | 992 | Measured | ±2 px | Exact solid-gold component union |
| Testimonial card | `221–1212` | 991 | Measured | ±2 px | Exact white component bounds |
| Featured product | `286–1135` | 849 | Observed | ±15 px | Irregular composite subject |
| FAQ list | `215–1164` | 949 | Observed | ±8 px | Controls and baker extend beyond list |
| Footer content | `203–1231` | 1028 | Observed | ±10 px | Three-column desktop layout |

## Overlap and Layer Contracts

| Overlap ID | Owning section | Relationship | Evidence class | Required handling | Tolerance | Pending IDs |
| --- | --- | --- | --- | --- | --- | --- |
| O-001 | hero | Jar and nut bed paint above display headline | Observed | Keep headline at `L3-layout`, jar at `L4-media`, nuts at `L5-overlay` | ±12 px | P-005 |
| O-002 | about | Circular badge crosses hero/about ownership boundary and story-card top-left | Observed | About-local positioned element; never global absolute | ±8 px | P-004 |
| O-003 | about | Granola card crosses white/navy hard boundary | Measured/Observed | About-local card spans y=950–1586 over transition y=1176 | ±5 px | P-005 |
| O-004 | purpose | Bread CTA overlaps bread image right edge | Measured | CTA at `L5/L7`, media at `L4` | ±2 px | P-009 |
| O-005 | products | Oats and red grains are clipped by canvas edges and overlap grid rows | Observed | Section-local edge decoration with clipping | ±15 px | P-005, P-007, P-020 |
| O-006 | testimonials | Brownie fragments overlap testimonial card corners | Observed | Fragments at `L7`, card at `L3` | ±12 px | P-005 |
| O-007 | featured-product | Upper jar overlaps lower lid; lower jar/nuts overlap baker figures | Observed | Preserve section-local order `L4 → L5 → L7` | ±15 px | P-005, P-006 |
| O-008 | faq | FAQ pill begins above inferred FAQ ownership boundary | Inferred/Measured | Keep pill owned by FAQ with `-41 px` top overlap | ±12 px | P-032 |
| O-009 | faq | Whisking baker approaches/crosses visual footer boundary | Observed | Keep baker FAQ-owned and clip at footer start if needed | ±15 px | P-006, P-020 |

## CTA Coordinate Register

This register includes visible action-like controls. Still-image ambiguity is retained instead of silently assigning behavior.

| Measurement ID | Label / role | Section | Rectangle `(x,y,w,h)` | Evidence | Tolerance | Interaction status | Pending IDs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `M-ANNOUNCEMENT-020` | Order Fresh Today text segment | announcement | `(905, 19, 310, 25)` | Observed | ±6 px | Action boundary/destination uncertain | P-027 |
| `M-SITE-HEADER-022` | Order Now header link | site-header | `(1110, 126, 105, 27)` | Observed | ±4 px | Link assumed | P-009, P-010 |
| `M-HERO-026` | Order Now pill | hero | `(867, 830, 239, 59)` | Measured | ±2 px | CTA | P-009 |
| `M-ABOUT-025` | Order Now edge label | about | `(0, 1244, 184, 65)` | Observed | ±8 px | Action intent uncertain | P-009, P-032 |
| `M-ABOUT-026` | About Us angled pill | about | `(1071, 1514, 225, 126)` | Measured | ±3 px | Anchor assumed | P-032 |
| `M-PURPOSE-024` | Order Now bread-overlay pill | purpose | `(637, 2697, 239, 59)` | Measured | ±2 px | CTA | P-009 |
| `M-PURPOSE-028` | Order Now lower pill | purpose | `(210, 3464, 239, 59)` | Measured | ±2 px | CTA | P-009 |
| `M-PRODUCTS-037` | Order Now products pill | products | `(601, 5085, 238, 59)` | Measured | ±2 px | CTA | P-009 |
| `M-TESTIMONIALS-025` | Previous/next pair | testimonials | `(1019, 5504, 123, 62)` | Observed | ±4 px | Carousel controls assumed | P-016, P-017, P-034 |
| `M-FAQ-022` | FAQs gold pill | faq | `(1051, 6559, 161, 58)` | Measured | ±2 px | Label vs control uncertain | P-032 |
| `M-FAQ-024` | WhatsApp Community pill | faq | `(219, 7176, 424, 59)` | Measured | ±2 px | External link assumed | P-011 |
| `M-FAQ-025` | Order Now bottom pill | faq | `(697, 7176, 217, 59)` | Measured | ±2 px | CTA | P-009 |
| `M-FAQ-026` | Follow Us pill | faq | `(219, 7265, 230, 59)` | Measured | ±2 px | External links/control uncertain | P-012 |

## Lead Reconciliation Decisions and Remaining Assumptions

| Decision ID | Evidence | Lead decision | Pending IDs |
| --- | --- | --- | --- |
| R-GEO-001 | Original-pixel audit and exact-color connected components find eleven product tiles: four in row 1, three in row 2, four in row 3. | The source overrides the inherited 12-slot planning assumption. Preserve exactly eleven measured tiles in a staggered 4–3–4 layout; do not add an absent slot. Product identity/content remain open under the pending IDs. | P-024, P-025 |
| R-GEO-002 | No hard visual transition separates products, testimonials, featured product, and FAQ because all share the peach surface. | Retain canonical ownership boundaries `5145`, `5790`, and `6600` with stated inference tolerances. Major child rectangles are stronger implementation anchors than these semantic y values. | P-021, P-022 |
| R-GEO-003 | FAQ pill begins at y=6559, 41 px before canonical FAQ y=6600. | Treat it as a deliberate FAQ-local overlap rather than moving the semantic boundary. | P-032 |

## Phase 2 Geometry Handoff Rules

- Lock exact hard transitions and measured component rectangles before typography refinement.
- Use child-element geometry, not inferred shared-background section boundaries, to tune products/testimonials/feature/FAQ composition.
- Preserve section-local overlap ownership from `O-001` through `O-009`; do not create a page-global decoration layer.
- Preserve the measured eleven-tile 4–3–4 product arrangement; a conventional 4×3 grid is contradicted by the reference.
- Record rendered coordinates beside these reference values in the visual-delta ledger. A rectangle is compliant only when every edge is within its stated tolerance or has explicit owner acceptance under `P-022`.
- Re-measure text envelopes after final font selection; geometry coupled to text remains provisional under `P-001`–`P-003`.
