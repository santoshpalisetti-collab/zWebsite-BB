# Content and Typography Register

## Authority and Method

- **Source:** `Webpage.png`, verified at 1440 × 7820 pixels; origin is the top-left `(0, 0)`.
- **Scope:** Phase 1 documentation evidence for `P1-T04`, plus typography-role and metric evidence consumed by `P1-T07`.
- **Bounds:** Rectangles are source-pixel occupied bounds in `x, y, width, height` form. Text bounds include visible glyphs and deliberate multi-line composition, not surrounding component padding. Unless a row states otherwise, tolerance is `±4 px` for clear text and `±8 px` for low-contrast, rotated, or partially obscured text.
- **Evidence classes:** `Measured` means a native-pixel rectangle or directly readable string; `Observed` means a visible property not recoverable as an exact authored value; `Inferred` means the visual supports a likely interpretation; `Assumed` means an implementation choice unsupported by the still image.
- **Confidence:** `Exact` is confidently legible; `Probable` is strongly supported but has one or more uncertain characters, punctuation marks, or line boundaries; `Unclear` is not safe to ship as canonical copy.
- **OCR use:** Native-resolution OCR was used to locate glyph runs, then checked against the original image. OCR output is evidence assistance only and is not treated as canonical copy.
- **Font policy:** No font family is asserted. Family identity remains open under `P-001` and `P-002`; weight, tracking, and line-height remain open under `P-003`.

## Field Definitions

| Field | Meaning |
| --- | --- |
| ID | Stable content record identifier in the form `C-SECTION-###`. |
| Presentation | Text exactly as visually presented; `<br>` records a deliberate source line break. Brackets identify unreadable source content and are not proposed production copy. |
| Role | Semantic typography role consumed by the future token specification. |
| Metrics | Approximate visible size / line-height / tracking evidence in source pixels. Values describe screenshot geometry, not authored CSS. |
| Ownership | Planned component or content data owner. |
| Pending | Existing unresolved ledger IDs governing the record. |

## Typography Role Evidence

| Role | Reference uses | Evidence class | Metric envelope at 1440 px | Case / alignment | Replacement and validation policy | Pending |
| --- | --- | --- | --- | --- | --- | --- |
| `font-display` | Hero background lettering | Observed | Approx. `140–168 px` cap-height role; very tight line-height near `0.78–0.88`; condensed display proportions | Uppercase; centered | Match occupied bounds and exact wraps before comparing glyph personality; family stays replaceable | P-001, P-003 |
| `font-heading-serif` | Story statement, purpose lockup, testimonial quote, feature claim | Observed | Approx. `34–70 px` depending on hierarchy; line-height near `0.95–1.12` | Mostly sentence/title case; centered or left by composition | Preserve editorial contrast, line count, and measure; do not label a temporary serif as final | P-001, P-003 |
| `font-ui` | Navigation, pills, segmented headings, FAQ questions | Observed | Approx. `14–32 px`; compact line-height; medium/bold visual weight | Mixed/title case; context-aligned | Match cap height and control fit independently from unknown sans identity | P-002, P-003 |
| `font-body` | Purpose prose, FAQ answers, product statement | Observed | Approx. `14–28 px`; line-height near `1.08–1.35` | Sentence or uppercase; left/center | Wrap and occupied width are primary fidelity gates | P-002, P-003 |
| `font-label` | Captions, vertical annotations, footer utility text | Observed | Approx. `11–20 px`; often compact and visually heavy | Uppercase, title case, or rotated sentence case | Rotation, baseline direction, and spacing must be validated separately | P-002, P-003, P-031 |
| `font-brand-mark` | Bonafide Bakes wordmarks rendered inside source artwork | Observed | Varies by placement | Brand-prescribed casing | Treat as asset-owned lettering unless clean production typography is supplied | P-004, P-035 |

## Content Register

### Announcement and Primary Navigation

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-ANN-001 | `Made for People Who Read the Ingredients. \| Order Fresh Today` | Exact / Measured | `287,20,868,27` | `font-ui` | Sentence case; centered; 1 line | `20 px` visible height; compact tracking; medium visual weight | `AnnouncementBar` | No wrap at 1440; separator is visibly authored | P-027, P-035 |
| C-NAV-001 | `About` | Exact / Measured | `218,139,58,14` | `font-ui` | Title case; centered; 1 | approx. `14 px`; compact | `PrimaryNavigation` | No wrap | P-010, P-035 |
| C-NAV-002 | `Why Us?` | Exact / Measured | `340,139,81,19` | `font-ui` | Title case; centered; 1 | approx. `14 px`; compact | `PrimaryNavigation` | No wrap | P-010, P-035 |
| C-NAV-003 | `Values` | Exact / Measured | `467,139,61,14` | `font-ui` | Title case; centered; 1 | approx. `14 px`; compact | `PrimaryNavigation` | No wrap | P-010, P-035 |
| C-NAV-004 | `Bonafide`<br>`BAKES` | Exact / Observed | `623,117,194,61` | `font-brand-mark` | Brand casing; centered; 2 | artwork-owned wordmark; second line widely tracked | `BrandLogo` | Deliberate two-line lockup | P-004, P-035 |
| C-NAV-005 | `FAQs` | Exact / Measured | `893,140,47,16` | `font-ui` | Upper/title case; centered; 1 | approx. `14 px` | `PrimaryNavigation` | No wrap | P-010, P-035 |
| C-NAV-006 | `Products` | Exact / Measured | `993,139,82,14` | `font-ui` | Title case; centered; 1 | approx. `14 px` | `PrimaryNavigation` | No wrap | P-010, P-035 |
| C-NAV-007 | `Order Now` | Exact / Measured | `1116,139,101,16` | `font-ui` | Title case; centered; 1; underlined | approx. `14 px`; underline close to baseline | `PrimaryNavigation` | No wrap | P-009, P-010, P-035 |

### Hero

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-HERO-001 | `HONEST BAKING`<br>`SMALL BATCHES`<br>`100% [partially obscured]` | Unclear / Observed | `69,232,1302,445` | `font-display` | Uppercase; centered; 3 | approx. `145–165 px`; compressed line-height; near-zero/negative tracking | `HeroSection` decorative headline layer | Three deliberate oversized lines behind packshot; third line cannot be safely completed | P-001, P-003, P-035 |
| C-HERO-002 | `Baked with love, served with joy` | Exact / Measured | `368,849,481,29` | `font-ui` | Sentence case; right-aligned against CTA group; 1 | approx. `23 px`; medium/bold | `HeroSection` support copy | No wrap at 1440 | P-002, P-003, P-035 |
| C-HERO-003 | `Order Now` | Exact / Observed | `879,840,225,47` | `font-ui` | Title case; centered in navy pill; 1 | approx. `23 px`; bold | `OrderCta` | No wrap | P-009, P-035 |

### Brand Story

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-STORY-001 | `Order Now` | Exact / Measured | `22,1257,165,25` | `font-ui` | Title case; left edge; 1 | approx. `22 px`; bold | `BrandStorySection` edge CTA | No wrap; horizontally presented against page edge | P-009, P-035 |
| C-STORY-002 | `Bonafide Bakes`<br>`began with a simple belief -`<br>`that everyday snacking`<br>`deserve better ingredients,`<br>`thoughtful recipes and`<br>`honest baking.` | Probable / Measured | `775,1234,551,306` | `font-heading-serif` | Sentence case; left; 6 | approx. `36–48 px`; line-height about `51 px`; regular editorial weight | `BrandStorySection` belief statement | Deliberate narrow measure; grammar appears as visible (`deserve`) but canonical copy needs confirmation | P-003, P-035 |
| C-STORY-003 | `About Us` | Exact / Observed | `1080,1562,177,68` | `font-ui` | Title case; centered in angled gold pill; 1 | approx. `20 px`; medium/bold | `BrandStorySection` angled control | No wrap; control rotated clockwise | P-032, P-035 |

### Purpose and Editorial Story

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-PURPOSE-001 | `What's With Butter?` | Probable / Observed | `54,1835,25,298` | `font-label` | Title case; vertical bottom-to-top; 1 | approx. `15–18 px`; bold | `PurposeSection` left annotation | No wrap; 90° counter-clockwise rotation | P-031, P-035 |
| C-PURPOSE-002 | `our purpose`<br>`is to bring` | Exact / Measured | `509,1839,475,131` | `font-heading-serif` | Lowercase; centered; 2 | approx. `48–56 px`; tight editorial line-height | `PurposeTitleLockup` | Deliberate two-line arrangement around illustration | P-001, P-003, P-035 |
| C-PURPOSE-003 | `Made with real ingredients, baked fresh`<br>`in small batches, and shared with the people`<br>`who matter most.` | Probable / Observed | `512,1968,414,58` | `font-label` | Sentence case; centered; 3 | approx. `13–15 px`; loose line-height; gold | `PurposeTitleLockup` | Deliberate compact three-line subcopy | P-031, P-035 |
| C-PURPOSE-004 | `the joy of honest`<br>`baking into every home.` | Exact / Measured | `326,2061,769,151` | `font-heading-serif` | Lowercase; centered; 2 | approx. `54–64 px`; tight line-height | `PurposeTitleLockup` | Deliberate two-line continuation | P-001, P-003, P-035 |
| C-PURPOSE-005 | `THE BROWNIE CODE.` | Probable / Observed | `1069,2310,18,340` | `font-label` | Uppercase; vertical top-to-bottom; 1 | approx. `13–16 px`; tracked | `PurposeSection` media annotation | No wrap; 90° clockwise rotation | P-031, P-035 |
| C-PURPOSE-006 | `Order Now` | Exact / Observed | `632,2690,237,52` | `font-ui` | Title case; centered in gold pill; 1 | approx. `20 px`; bold | `OrderCta` over bread image | No wrap | P-009, P-035 |
| C-PURPOSE-007 | `HONEST INGREDIENTS` | Exact / Measured | `219,2894,214,14` | `font-label` | Uppercase; left; 1 | approx. `13 px`; compact | `PurposeSection` image caption | No wrap | P-031, P-035 |
| C-PURPOSE-008 | `OUR GREEN FLAGS.` | Exact / Measured | `941,2894,186,14` | `font-label` | Uppercase; left; 1 | approx. `13 px`; compact | `PurposeSection` image caption | No wrap | P-031, P-035 |
| C-PURPOSE-009 | `THOUGHTFUL INGREDIENTS. HONEST RECIPES. FRESHLY BAKED.`<br>`EVERY CHOICE WE MAKE IS GUIDED BY ONE SIMPLE BELIEF: GOOD`<br>`FOOD SHOULD NEVER NEED SHORTCUTS.` | Exact / Measured | `218,2974,1042,104` | `font-body` | Uppercase; left; 3 | approx. `23 px`; line-height about `39 px`; regular with emphasized phrases | `PurposeSection` principles lead | Three deliberate lines at desktop measure | P-002, P-003, P-035 |
| C-PURPOSE-010 | `We believe exceptional baking begins with`<br>`exceptional ingredients. That's why we bake in`<br>`small batches using real butter, premium ingredients,`<br>`and recipes crafted from scratch. We don't rush the`<br>`process or follow shortcuts - because quality isn't`<br>`something you add at the end; it's something you choose`<br>`from the very beginning.` | Exact / Measured | `832,3105,530,150` | `font-body` | Sentence case; left; 7 | approx. `14–18 px`; line-height about `22 px` | `PurposeSection` body copy | Desktop wrap is deliberate and must be reproduced before font-family tuning | P-002, P-003, P-035 |
| C-PURPOSE-011 | `Small Batch. Big Difference.` | Exact / Measured | `833,3284,278,22` | `font-ui` | Title case; left; 1; underlined | approx. `18 px`; bold; underline offset approx. `8 px` | `PurposeSection` emphasis label | No wrap | P-002, P-003, P-035 |
| C-PURPOSE-012 | `Things We Don't Compromise On.` | Exact / Observed | `55,2982,25,431` | `font-label` | Title case; vertical bottom-to-top; 1 | approx. `18 px`; bold | `PurposeSection` lower annotation | No wrap; 90° counter-clockwise rotation | P-031, P-035 |
| C-PURPOSE-013 | `When you open a Bonafide box,`<br>`you're tasting baking`<br>`made the way it should be.` | Exact / Observed | `215,3284,322,103` | `font-body` | Sentence case; left; 3 | approx. `16–18 px`; line-height about `22 px`; gold | `PurposeSection` supporting copy | Deliberate three-line narrow measure | P-002, P-003, P-035 |
| C-PURPOSE-014 | `Order Now` | Exact / Observed | `210,3415,273,58` | `font-ui` | Title case; centered in gold pill; 1 | approx. `25 px`; bold | `OrderCta` | No wrap | P-009, P-035 |

### Brand Ticker

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-TICKER-001 | `Not To Flex, But...  Real Butter • Premium Ingredients • No Palm Oil • Freshly Baked • No Shortcuts` | Probable / Measured | `179,3671,1261,27` | `font-ui` | Title case; horizontally centered/overflowing; 1 | approx. `20–24 px`; medium | `BrandTicker` | Single uninterrupted line; rightmost word reaches/crops at canvas edge | P-035 |

### Products

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-PRODUCTS-001 | `Things We Don't Compromise On.` | Exact / Observed | `55,3860,25,430` | `font-label` | Title case; vertical bottom-to-top; 1 | approx. `18 px`; bold | `ProductsSection` left annotation | No wrap; 90° counter-clockwise rotation | P-031, P-035 |
| C-PRODUCTS-002 | `What` / `We` / `Bake` | Exact / Observed | `536,3774,368,116` | `font-ui` | Title case; centered segmented lockup; 1 visual row | approx. `38–52 px`; bold; middle word reversed white-on-navy | `ProductsHeading` | Three independently styled tokens, not a normal wrapping text run | P-002, P-003, P-035 |
| C-PRODUCTS-003 | `Millet`<br>`Brownie` | Exact / Observed | `267,4194,266,119` | `font-heading-serif` | Title case; centered; 2 | approx. `47–54 px`; tight line-height; white | `ProductTile` confirmed label | Deliberate two-line tile label | P-024, P-035 |
| C-PRODUCTS-004 | `EVERY PRODUCT YOU SEE HERE WAS BAKED IN OUR KITCHEN.`<br>`NO STOCK PHOTOGRAPHY. JUST HONEST BAKING.` | Exact / Measured | `242,4974,958,66` | `font-body` | Uppercase; centered; 2 | approx. `23 px`; line-height about `39 px`; second line partly bold | `ProductsSection` closing statement | Deliberate two-line composition | P-002, P-003, P-035 |
| C-PRODUCTS-005 | `Order Now` | Exact / Observed | `596,5088,247,54` | `font-ui` | Title case; centered in navy pill; 1 | approx. `23 px`; bold | `OrderCta` | No wrap | P-009, P-035 |

### Testimonial

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-TESTIMONIAL-001 | `Finally found cookies`<br>`that actually taste homemade.` | Exact / Measured | `417,5322,603,96` | `font-heading-serif` | Sentence case; centered; 2 | approx. `35–47 px`; line-height about `49 px`; bold editorial | `TestimonialCard` quote | Deliberate two-line quote | P-001, P-003, P-016, P-035 |
| C-TESTIMONIAL-002 | `★★★★★` | Exact / Observed | `610,5436,224,30` | `font-ui` | Symbol row; centered; 1 | five evenly spaced gold stars; approx. `24–28 px` each | `TestimonialCard` rating | Fixed five-symbol row; semantic rating requires canonical testimonial data | P-016 |
| C-TESTIMONIAL-003 | `- shivam thakur` | Probable / Observed | `606,5490,228,24` | `font-label` | Lowercase; centered; 1 | approx. `16–18 px`; gold | `TestimonialCard` attribution | No wrap; capitalization appears deliberately lowercase | P-016, P-035 |

### Featured Product

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-FEATURE-001 | `Real Butter`<br>`Because butter should`<br>`taste like butter.` | Exact / Measured | `881,6024,279,79` | `font-heading-serif` | Title/sentence case; left; 3 | approx. `19–22 px`; line-height about `29 px`; bold editorial | `FeaturedProductSection` claim | Deliberate three-line narrow claim | P-001, P-003, P-035 |
| C-FEATURE-002 | `Nut & Seed`<br>`Choco Butter` | Probable / Observed | `646,6277,122,39` | `font-brand-mark` | Product-label casing; centered on packshot; 2 | embedded asset lettering; not implementation text unless clean packshot absent | `FeaturedProductSection` packshot artwork | Asset-owned label; no independent DOM text required for visual layer | P-005, P-024, P-035 |

### FAQ and Community

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-FAQ-001 | `QUESTIONS FRESH OUT OF THE OVEN.` | Exact / Measured | `220,6580,585,28` | `font-ui` | Uppercase; left; 1; underlined | approx. `23–28 px`; underline spans title | `FaqCommunitySection` heading | No wrap | P-002, P-003, P-035 |
| C-FAQ-002 | `FAQs` | Exact / Observed | `1104,6585,102,42` | `font-ui` | Title case; centered in gold pill; 1 | approx. `18 px`; bold | `FaqCommunitySection` label/control | No wrap; interaction remains unconfirmed | P-032, P-035 |
| C-FAQ-003 | `1.` | Exact / Measured | `218,6678,18,23` | `font-label` | Numeric; left; 1 | approx. `18 px` | `FaqItem` | No wrap | P-015 |
| C-FAQ-004 | `Are Tea Cake Made up of Tea?` | Exact / Measured | `279,6676,434,31` | `font-ui` | Sentence case as visible; left; 1 | approx. `23–25 px`; medium | `FaqItem` question | No wrap at desktop; grammar retained pending canonical copy | P-015, P-035 |
| C-FAQ-005 | `Absolutely No, Tea Cake is tea time cake with multiple flavour`<br>`like ragi, elaichi, choco chip butter cake etc...` | Probable / Measured | `279,6732,613,43` | `font-body` | Sentence case; left; 2 | approx. `14–19 px`; line-height about `24 px` | `FaqItem` answer | Deliberate two-line answer; punctuation and singular/plural wording require confirmation | P-015, P-035 |
| C-FAQ-006 | `2.` | Exact / Observed | `218,6813,18,25` | `font-label` | Numeric; left; 1 | approx. `18 px` | `FaqItem` | No wrap | P-015 |
| C-FAQ-007 | `Why don't your products last for months like`<br>`supermarket snacks?` | Exact / Measured | `280,6813,648,70` | `font-ui` | Sentence case; left; 2 | approx. `25–31 px`; line-height about `39 px`; medium | `FaqItem` question | Deliberate two-line wrap | P-015, P-035 |
| C-FAQ-008 | `Because they're made like real food should be. We choose freshness over shelf life,`<br>`real butter over substitutes, and quality over convenience. Good baking isn't supposed`<br>`to sit on a shelf forever.` | Exact / Measured | `280,6910,860,73` | `font-body` | Sentence case; left; 3 | approx. `14–19 px`; line-height about `24 px` | `FaqItem` answer | Source line order is visually interleaved by OCR; this three-line prose order matches the image | P-015, P-035 |
| C-FAQ-009 | `3.` | Exact / Observed | `218,7017,18,23` | `font-label` | Numeric; left; 1 | approx. `18 px` | `FaqItem` | No wrap | P-015 |
| C-FAQ-010 | `Is everything really 100% vegetarian?` | Exact / Measured | `283,7015,527,32` | `font-ui` | Sentence case; left; 1 | approx. `23–31 px`; medium | `FaqItem` question | No wrap | P-015, P-026, P-035 |
| C-FAQ-011 | `Absolutely. Every product that leaves our kitchen is completely vegetarian.` | Exact / Measured | `279,7071,743,19` | `font-body` | Sentence case; left; 1 | approx. `15–19 px` | `FaqItem` answer | No wrap at desktop | P-015, P-026, P-035 |
| C-FAQ-012 | `WhatsApp Community` | Exact / Observed | `233,7162,408,55` | `font-ui` | Brand/title case; centered in navy pill; 1 | approx. `22–25 px`; bold | `CommunityLink` | No wrap | P-011, P-034, P-035 |
| C-FAQ-013 | `Order Now` | Exact / Observed | `674,7162,276,55` | `font-ui` | Title case; centered in navy outlined pill; 1 | approx. `23–26 px`; bold | `OrderCta` | No wrap | P-009, P-035 |
| C-FAQ-014 | `Follow Us` | Exact / Observed | `233,7242,232,53` | `font-ui` | Title case; centered in navy pill; 1 | approx. `22–25 px`; bold | `SocialLink` | No wrap | P-012, P-034, P-035 |

### Footer

| ID | Presentation | Confidence / evidence | Bounds | Role | Case / alignment / lines | Metrics | Ownership | Wrap intent | Pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-FOOTER-001 | `Bonafide`<br>`BAKES` | Exact / Observed | `219,7551,155,51` | `font-brand-mark` | Brand casing; centered; 2 | inverse artwork-owned wordmark | `SiteFooter` brand block | Deliberate two-line lockup | P-004, P-035 |
| C-FOOTER-002 | `Address : Bonafide Bakes`<br>`205, [Shrivenn's] Gokulam Apartments,`<br>`Hagadur, Whitefield, Bangalore 560066,`<br>`Karnataka` | Unclear / Measured | `213,7630,315,76` | `font-label` | Sentence/title case; left; 4 | approx. `12–17 px`; compact line-height | `FooterContactBlock` | Four visible lines; building/name transcription is unsafe | P-013, P-035 |
| C-FOOTER-003 | `Home` | Exact / Measured | `700,7474,54,13` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-004 | `About` | Exact / Measured | `698,7510,57,14` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-005 | `Why Us?` | Exact / Measured | `698,7547,81,18` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-006 | `Values` | Exact / Measured | `698,7584,60,14` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-007 | `FAQs` | Exact / Measured | `700,7622,46,15` | `font-label` | Upper/title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-008 | `Products` | Exact / Measured | `699,7658,83,14` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-010, P-013, P-035 |
| C-FOOTER-009 | `Order Now` | Exact / Measured | `699,7694,101,15` | `font-label` | Title case; left; 1 | approx. `13 px`; gold | `FooterLinkGroup` | No wrap | P-009, P-013, P-035 |
| C-FOOTER-010 | `FSSAI Lic No: 21225188000971` | Probable / Observed | `940,7566,270,36` | `font-label` | Mixed case; left; 1 visual row | approx. `13–20 px`; white | `FooterLegalBlock` | No wrap; logo precedes identifier | P-013, P-035 |
| C-FOOTER-011 | `@bonafidebakes.co` | Probable / Measured | `956,7648,166,17` | `font-label` | Lowercase handle; left; 1 | approx. `13–17 px`; white | `FooterContactBlock` | No wrap; platform/icon is not safely identifiable from text alone | P-012, P-013, P-035 |
| C-FOOTER-012 | `bonafidebakes.co@gmail.com` | Exact / Measured | `958,7671,253,17` | `font-label` | Lowercase email; left; 1 | approx. `13–17 px`; white | `FooterContactBlock` | No wrap | P-013, P-035 |
| C-FOOTER-013 | `+91 9900955225` | Probable / Measured | `952,7693,127,16` | `font-label` | Numeric; left; 1 | approx. `12–16 px`; white | `FooterContactBlock` | No wrap; canonical contact confirmation required | P-013, P-035 |

## Embedded Asset Lettering Exclusions

The following visible lettering is acknowledged but is not promoted to canonical page copy because it is embedded in product packaging, certification marks, illustrations, or logos:

| Evidence | Classification | Treatment | Pending |
| --- | --- | --- | --- |
| Hero jar label, including visible `Nut & Seed Choco Butter` | Observed asset lettering | Preserve with the packshot; use separate accessible product text only if content architecture requires it | P-005, P-024, P-030, P-035 |
| Story granola package label and weight markings | Unclear asset lettering | Do not transcribe as DOM copy; preserve in temporary crop and replace with production packshot | P-005, P-024, P-035 |
| Vegetarian symbol(s) | Observed mark, not text content | Do not infer certification wording or accessible name | P-026, P-030 |
| Circular Bonafide icon badges | Observed branded artwork | Asset-owned unless approved originals reveal canonical accompanying text | P-004, P-026, P-035 |
| Footer botanical pattern and tiny logo lockup details | Observed decorative/brand artwork | Exclude from content register; preserve through asset manifest ownership | P-004, P-007 |

## Deliberate Wrapping and Fidelity Rules

1. At the 1440-pixel reference viewport, each `<br>` in this register is a geometry constraint, not editorial convenience.
2. Implementation must first reproduce the recorded occupied width, line count, and baseline spacing; family selection is secondary and remains replaceable under `P-001`–`P-003`.
3. Hero display lettering is decorative but still contributes materially to pixel compliance. Its incomplete third line must not be invented; use an explicit placeholder or asset-backed reference treatment until canonical copy resolves `P-035`.
4. Brand-story grammar, FAQ grammar, ticker punctuation, and lowercase testimonial attribution must remain as observed during screenshot matching. Canonical production corrections require owner copy and must be reconciled against `P-015`, `P-016`, or `P-035` rather than silently normalized.
5. Rotated annotations require independent checks for text, rotation direction, occupied length, baseline offset, and section-local anchoring.
6. Packaging text and logo lettering remain asset-owned and must not be counted twice as layout text.

## P1-T07 Typography Handoff Evidence

The token owner can derive role-level starting values from these measured envelopes; all are screenshot-derived approximations, not final CSS declarations:

| Suggested semantic token | Evidence target | Starting metric | Evidence class | Pending |
| --- | --- | --- | --- | --- |
| `--type-display-hero-size` | C-HERO-001 | `150 px` nominal, adjusted to measured `1302 px` maximum width | Inferred | P-001, P-003 |
| `--type-display-hero-line-height` | C-HERO-001 | `0.82` nominal | Inferred | P-003 |
| `--type-heading-purpose-size` | C-PURPOSE-002, C-PURPOSE-004 | `56–62 px` role range | Observed | P-001, P-003 |
| `--type-heading-story-size` | C-STORY-002 | `42 px` nominal with approx. `51 px` line box | Observed | P-001, P-003 |
| `--type-heading-testimonial-size` | C-TESTIMONIAL-001 | `40 px` nominal with approx. `49 px` line box | Observed | P-001, P-003 |
| `--type-ui-nav-size` | C-NAV-001–007 | `14 px` visible glyph target | Measured | P-002, P-003 |
| `--type-ui-cta-size` | CTA records | `20–25 px` by control class; do not force one universal value | Observed | P-002, P-003 |
| `--type-body-purpose-size` | C-PURPOSE-010 | `16 px` nominal with approx. `22 px` line box | Observed | P-002, P-003 |
| `--type-body-faq-size` | C-FAQ-005, C-FAQ-008, C-FAQ-011 | `15–16 px` nominal with approx. `24 px` line box | Observed | P-002, P-003, P-015 |
| `--type-label-small-size` | captions and footer | `13–15 px` nominal | Observed | P-002, P-003, P-013, P-031 |

Unique measured values remain permissible where forcing a shared token would alter reference geometry. Any fallback font must be compared using occupied rectangles and line wraps for C-HERO-001, C-STORY-002, C-PURPOSE-002/004, C-TESTIMONIAL-001, and C-FEATURE-001 before adoption.

## Assumptions and Lead Reconciliation

### Assumptions

- Text inside branded/product artwork remains image-owned unless a later accessibility/content decision requires a semantic duplicate (`P-004`, `P-005`, `P-030`).
- The 1440-pixel desktop wraps in this register are intentional targets even where the source prose could fit alternative line breaks (`P-003`).
- Navigation/footer labels represent section links conceptually, but interaction and destination remain outside this file (`P-009`, `P-010`).

### Lead reconciliation decision

- The screenshot and exact geometry audit establish four tiles in row one, three in row two, and four in row three (11 visible tile envelopes), with only `Millet Brownie` legible. The lead has adopted this 4–3–4 source truth across all Phase 1 documents; this register does not infer missing product names (`P-024`, `P-025`).
- C-HERO-001's third decorative line is materially obscured by the packshot and cannot be completed from the source with acceptable confidence (`P-035`).
- C-STORY-002 appears to use the singular subject `everyday snacking` with the visible verb `deserve`; the source appearance is retained, but canonical grammar needs owner confirmation (`P-035`).
- C-PURPOSE-001 and C-PURPOSE-005 are probable transcriptions. The exact vertical annotation copy requires canonical source confirmation (`P-031`).
- Footer building name, social handle context, FSSAI identifier, and phone number remain non-authoritative despite partial OCR agreement (`P-013`).

## Evidence Summary

- **Registered visible text blocks:** 66.
- **Confidence totals:** 53 `Exact`, 11 `Probable`, and 2 `Unclear`; embedded-asset exclusions are tracked separately and are not included in these totals.
- **Typography roles evidenced:** 6.
- **Primary pending IDs cited:** P-001, P-002, P-003, P-004, P-005, P-007, P-009, P-010, P-011, P-012, P-013, P-015, P-016, P-024, P-025, P-026, P-027, P-030, P-031, P-032, P-034, P-035.
- **No pending item is resolved by this register.**
