# Phase 3 Workstream — Interaction and Accessibility

## Workstream Authority

This planning-only workstream is the Subagent 5 input for `P3-T16`, `P3-T23`, and `P3-T25`. It does not authorize implementation, package changes, asset work, pending-ledger edits, visual-delta edits, screenshots, or changes to the Phase 3 master plan or ledger. `Webpage.png` and the Phase 1 measurement, architecture, content, asset, responsive, pending, and validation authorities govern every decision.

Phase 2 execution has **not started**: no `package.json`, lockfile, Vite configuration, `src/`, `public/`, Phase 2 execution ledger, or render artifacts exist. Therefore all runtime, DOM, keyboard, accessibility-tree, screenshot, and regression checks below are future entry gates and acceptance evidence—not current proof.

## Non-Negotiable Interaction Baseline

- At the deterministic 1440 × 7820 reference state, all three FAQ answers are visible. The implementation model is three independent disclosures that permit multiple rows open under `P-014`.
- The testimonial data contains one confirmed item. Both reference-visible arrows remain visible and disabled under `P-016` and `P-017`; they do not move, loop, autoplay, swipe, drag, or synthesize slides.
- Destination actions are native anchors only when a real destination or valid fragment exists. Local state changes are native buttons or equivalent accessible disclosure controls.
- All Order Now instances resolve one centralized destination under `P-009`. No fake checkout, cart, modal, product route, or tracking behavior is introduced.
- Announcement, WhatsApp, social, footer, and other unresolved destinations remain centralized and non-live until approved under their pending IDs. No fabricated URL is acceptable.
- The About Us pill is provisionally an anchor to `#about`; the FAQ gold pill is provisionally a non-interactive section label under `P-032`.
- Product tiles remain non-interactive. Visual prominence alone does not create links, hover reveals, selection, pricing, or ordering behavior.
- Decoration is excluded from focus order, does not intercept pointer input, and is hidden from assistive technology when classified as decorative under `P-030`.
- No router, carousel, accordion, menu, animation, icon, accessibility, or focus-management library is planned. React state plus native browser semantics are sufficient for the supported behavior.
- Accessibility corrections must preserve accepted desktop geometry. Any visible deviation enters the visual-delta workflow rather than being silently accepted.

## Ownership Map

### Measurements

| Area | Authoritative measurement ownership | Planned use |
| --- | --- | --- |
| Header/navigation | `M-SITE-HEADER-010`, `M-SITE-HEADER-020`–`022` | Navigation landmark, link grouping, logo/home treatment, Order Now link geometry, focus clipping checks |
| Repeated order actions | `M-HERO-026`, `M-PURPOSE-024`, `M-PURPOSE-028`, `M-PRODUCTS-037`, `M-FAQ-025` | Anchor semantics and state styling without changing measured outer boxes |
| Story controls | Story edge CTA and About Us control records in the authoritative table | Link semantics, fragment behavior, focus visibility, `P-032` reversibility |
| Testimonial | `M-TESTIMONIALS-010`, `M-TESTIMONIALS-020`–`025` | Quote/rating semantics and visible disabled arrow pair |
| FAQ/community | `M-FAQ-010`, `M-FAQ-020`–`027` | Three all-open disclosures, FAQ label, action cluster, focus and overflow |
| Footer | `M-FOOTER-010`, `M-FOOTER-021`–`024` | Landmark, navigation order, contact/social semantics, responsive reflow |

`M-ANNOUNCEMENT-020` may be used as observed content-boundary evidence only; it is not promoted into the 93-row authoritative measurement-table count.

### Content IDs

- Announcement/navigation: `C-ANN-001`, `C-NAV-001`–`007`.
- Repeated CTA labels: `C-HERO-003`, `C-STORY-001`, `C-STORY-003`, `C-PURPOSE-006`, `C-PURPOSE-014`, `C-PRODUCTS-005`.
- Testimonial: `C-TESTIMONIAL-001`–`003`.
- FAQ/community: `C-FAQ-001`–`014`.
- Footer: `C-FOOTER-001`–`013`.

The workstream consumes registered content and confidence metadata; it never rewrites uncertain copy to improve accessibility or fit.

### Asset Keys

- `brand.logo.header`, `footer.logo.inverse` for accessible brand/home treatment.
- `testimonials.arrow.previous`, `testimonials.arrow.next` for generic, CSS-native arrow controls.
- `faq.community.whatsapp-icon`, `faq.social.instagram-icon` for community actions, pending approved branded sources.
- `footer.social.instagram-icon`, `footer.social.facebook-icon` are `not-viable` crops and cannot support fidelity completion.
- All section imagery remains subject to the manifest's informative/decorative classification and `P-030`; this workstream does not alter assets.

### Pending IDs

Primary ownership: `P-009`, `P-010`, `P-011`, `P-012`, `P-014`, `P-015`, `P-016`, `P-017`, `P-018`, `P-027`, `P-030`, `P-032`, `P-034`.

Supporting dependencies: `P-013` for footer destinations/content, `P-019` and `P-020` for responsive arrangements and decoration, `P-021` and `P-022` for deterministic comparison policy, `P-023` for accessible state colors, `P-028` for the explicit no-analytics boundary, and `P-035` for exact labels.

### Visual-Delta Categories

- Primary: `interaction-state`, `responsive-overflow`.
- Mandatory correlated regression review: `position`, `size`, `typography`, `wrap`, `spacing`, `color`, `border`, `radius`, `shadow`, `decoration`, and `layering`.
- Global evidence context: `page-height` and `section-boundary` must not regress when disclosure, menu, target-size, or focus treatments change layout.
- `crop` and `scale` are reviewed when an informative icon or logo treatment changes, but remain owned by the asset workstream.

## State and Semantic Contract

| Surface/control | Baseline semantic contract | 1440 state | Responsive state | Prohibited behavior |
| --- | --- | --- | --- | --- |
| Primary navigation | Labelled `nav` with list and native anchors | Desktop links visible in measured groups | Same data in compact disclosure only after desktop layout first fails; closed initially | Sticky behavior, scroll spy, active-section styling, submenu, route transition |
| Internal anchors | Native anchors to unique stable IDs | Immediate or optional smooth fragment movement | Same targets and DOM order | Missing targets, positive `tabindex`, duplicate IDs |
| Order Now | Native anchor backed by one config key | Reference-visible instances retain normal appearance; unresolved destination is non-live | Reachable, complete label, minimum target size at 1024 and below | Fake URL, button navigation, cart/checkout/modal |
| Announcement action | Plain text unless link boundary and URL are approved | Full sentence visible; no guessed partial anchor | Wrap safely if needed | Guessing one/two-link boundary |
| About Us | Provisional internal anchor | Points to `#about` only if unique target exists | Same semantic target | Treating rotation as button evidence |
| FAQ gold pill | Non-interactive section label | Visible, not focusable | Remains label | Toggle or navigation without `P-032` resolution |
| FAQ rows | Three independent disclosures with labelled triggers and controlled answer regions | All three expanded for canonical capture | Preserve independent state; answers never fixed-height clipped | Single-open enforcement, search, remote content, animated-height library, deep-link state |
| Testimonial arrows | Native previous/next buttons with descriptive names | Both visible and disabled with one item | Same until additional approved items exist | Autoplay, looping, swipe, drag, pagination, timers, invented slides |
| Rating | Textual equivalent plus decorative stars hidden when duplicated | Five-star meaning available programmatically | Same | Five unlabeled glyphs as sole meaning |
| WhatsApp/social | Native external anchors only with approved URL and icon | Unknown destinations non-live | Full labels retained; target size preserved | Fabricated URL, unapproved branded approximation, icon-only unnamed control |
| Footer links | Anchors only for confirmed fragments/URLs | Logical group order; unresolved values remain text/non-live | Stack in DOM order without `tabindex` manipulation | Invented legal/contact links or redundant landmarks |
| Decorative visuals | Empty alt/hidden, non-focusable, `pointer-events: none` | No interaction | Never create overflow or obscure focus | Click targets, focusability, semantic duplication |

Unresolved destination visuals require a semantic implementation-time decision: prefer a non-interactive element styled by the same visual primitive with an explicit unavailable state where communicating unavailability is necessary. Do not create an anchor with a fake `href`. `aria-disabled` alone does not disable anchor navigation and cannot substitute for removing activation.

## Keyboard, Focus, Motion, and Touch Matrix

| Requirement | 1440 | 1280 | 1024 | 768 | 390 | 320 |
| --- | --- | --- | --- | --- | --- | --- |
| Narrative focus order | Announcement action if enabled → header links → section CTAs → testimonial controls only if enabled → FAQ triggers/actions → footer links | Same DOM order | Same; compact-menu trigger enters order where header nav resides | Same | Same | Same |
| Navigation | Desktop links | Desktop until collision/fit evidence fails | Compact menu permitted under `P-018` if desktop links fail | Compact menu expected | Compact menu | Compact menu |
| Minimum target | Preserve reference geometry; add non-layout-shifting focus treatment | Preserve where possible | At least 44 × 44 CSS px | At least 44 × 44 | At least 44 × 44 | At least 44 × 44 |
| Adjacent controls | Measured spacing | No collision | At least 8 px separation where controls are adjacent | Same | Same | Same |
| Focus visibility | Visible and unclipped by every section-local overflow boundary | Same | Same | Same | Same | Same |
| FAQ | Three open at baseline; independent toggles | Independent | Independent | Independent | Independent; full answer height | Independent; full answer height |
| Testimonial | Arrows visible disabled | Same | Same | Same | Same | Same |
| Reduced motion | No smooth scrolling or nonessential transition when reduce is active | Same | Same | Same | Same | Same |
| Horizontal overflow | None | None | None | None | None | None |

The mobile menu is a derived behavior, not screenshot evidence. It must use the canonical navigation records once, preserve source order, expose trigger name and expanded state, associate trigger and panel, close on link activation, return focus predictably when dismissed, and not trap focus unless implemented as a true modal overlay. Escape closes an open overlay/popup menu. A non-modal inline disclosure needs no focus trap. The exact breakpoint, trigger icon, panel geometry, and outside-click policy remain reversible under `P-018` and `P-034`.

## Ordered Proposed Tasks

### P3-T16 — Refine Desktop Interaction and Accessibility States

- **Task ID:** `P3-T16`
- **Name:** Refine Desktop Interaction and Accessibility States
- **Purpose:** Make every reference-visible desktop action or control semantically correct, keyboard-operable where enabled, deterministic at capture time, and visually faithful without inventing unsupported behavior.
- **Inputs:** `Webpage.png`; Phase 1 architecture, measurements, content register, asset manifest, responsive matrix, pending ledger, and visual-delta contract; completed Phase 2 DOM/content/configuration/section work; Phase 3 desktop geometry and surface corrections.
- **Preconditions:** Phase 2 execution exists; all 11 sections render in canonical order; stable section IDs and centralized destination keys exist; all reference-visible controls are present; the 1440 render is reproducible; no unresolved URL has been fabricated.
- **Exact actions:** Audit landmarks and headings; bind confirmed fragments; keep unresolved external actions non-live; apply one Order Now destination source; implement three independent FAQ disclosures with all open in the canonical 1440 state; expose question-trigger expanded state and answer ownership; retain one testimonial with visible disabled named arrows and textual rating; ensure anchors and buttons match their semantics; classify imagery and icons provisionally under `P-030`; provide visible non-clipped focus; remove positive `tabindex`; honor reduced motion; preserve source-order keyboard traversal; verify About Us and FAQ pill assumptions; exclude unsupported interactions and libraries.
- **Future files/directories:** Existing Phase 2 section, primitive, state, content/config, and focus/motion style modules only; future evidence under the Phase 3 artifact convention. No new integration service or dependency.
- **Outputs:** Deterministic desktop interaction state; valid landmark/control semantics; safe destination behavior; all-open multi-FAQ baseline; inert one-item testimonial controls; desktop keyboard/focus/motion evidence.
- **Validation:** Inspect DOM and accessibility tree; run available automated accessibility checks; keyboard-walk with Tab, Shift+Tab, Enter, Space only on button semantics, and Escape where applicable; assert unique enabled fragment targets; assert all Order Now instances share one destination key; test each FAQ independently; assert testimonial arrows remain disabled and state-inert; emulate reduced motion; inspect console; audit package/source for prohibited features or libraries.
- **Visual evidence:** Fresh 1440 full-page screenshot; FAQ all-open crop; each FAQ focus/expanded state; testimonial crop with disabled arrows; representative focus-visible crops for nav, CTA, FAQ, and footer; overlay confirming semantic/state styling did not move measured controls.
- **Dependencies:** Phase 2 structural implementation and centralized data; Phase 3 desktop geometry, typography/surface, and asset classification work; deterministic capture from validation owner.
- **Measurements:** Interaction-linked records listed in the Ownership Map, especially `M-SITE-HEADER-020`–`022`, repeated CTA records, `M-TESTIMONIALS-020`–`025`, `M-FAQ-020`–`026`, and `M-FOOTER-021`–`024`.
- **Content IDs:** `C-ANN-001`, `C-NAV-001`–`007`, repeated CTA IDs, `C-TESTIMONIAL-001`–`003`, `C-FAQ-001`–`014`, `C-FOOTER-001`–`013`.
- **Asset keys:** `brand.logo.header`, `footer.logo.inverse`, `testimonials.arrow.previous`, `testimonials.arrow.next`, `faq.community.whatsapp-icon`, `faq.social.instagram-icon`, `footer.social.instagram-icon`, `footer.social.facebook-icon`.
- **Pending IDs:** `P-009`–`P-017`, `P-027`, `P-030`, `P-032`, `P-034`, `P-035`; comparison policy also depends on `P-021`–`P-023`.
- **Delta categories:** `interaction-state` plus correlated `position`, `size`, `spacing`, `typography`, `wrap`, `color`, `border`, `radius`, `shadow`, `layering`, `page-height`, and `section-boundary`.
- **Viewports:** Primary `1440`; behavior must not preclude later 1280/1024/768/390/320 work.
- **Failure/recovery:** If semantics change geometry, retain native semantics and correct only section-local presentation. If a URL remains unknown, remove activation rather than fabricate it. If FAQ state differs from the reference, restore all-open baseline before capture. If an unsupported behavior/library appears, remove it. If a focus ring clips, fix the owning stacking/overflow context and rerun geometry regression.
- **Regression:** Recheck total height, section transitions, all linked measurement rectangles, source order, all three FAQ states, testimonial disabled state, and destination-key uniqueness after every interaction or focus-style change.
- **Completion:** Fresh evidence proves all visible controls have correct deterministic state and semantics; all three FAQs are open and independently operable; testimonial arrows are visible, named, disabled, and inert; enabled links work; unresolved actions are safe; focus and reduced motion pass; no unsupported behavior or dependency exists; no desktop geometry regression remains unrecorded.

### P3-T23 — Refine Responsive Navigation and Interaction

- **Task ID:** `P3-T23`
- **Name:** Refine Responsive Navigation and Interaction
- **Purpose:** Derive accessible interaction behavior across compact desktop, tablet, mobile, and narrow mobile while preserving canonical content, desktop truth, and reversible assumptions.
- **Inputs:** Accepted `P3-T16`; responsive layout outputs for 1280/1024/768/390/320; responsive matrix; canonical navigation/configuration; pending and delta ledgers; loaded-font and asset-complete renders.
- **Preconditions:** The 1440 baseline passes without responsive-rule regression; each target width has a deliberate layout; the first width where desktop navigation fails is evidenced; no section relies on duplicate responsive markup or reordered DOM.
- **Exact actions:** Keep desktop navigation where it fits; introduce one accessible compact-menu disclosure only at the evidence-backed failure breakpoint; preserve canonical nav data/order; define trigger/panel association and expanded state; ensure dismissal and focus return match inline versus overlay implementation; close after target activation; preserve all CTA labels and priorities; maintain 44 × 44 targets at 1024 and below with 8 px adjacent separation; keep FAQ answers unrestricted by fixed height; retain disabled testimonial arrows; ensure responsive controls do not hide essential content; apply reduced-motion behavior; maintain safe unresolved-link states; verify external new-tab security only when approved destinations exist.
- **Future files/directories:** Existing header/navigation, FAQ, testimonial, CTA/footer primitives, responsive styles, state modules, and Phase 3 responsive evidence paths. No router, focus-trap package, carousel package, or menu library.
- **Outputs:** One canonical responsive interaction model; accessible compact navigation where required; usable actions/disclosures at five derived widths; documented reversible decisions under `P-018`.
- **Validation:** At every width, keyboard-walk and touch/pointer test enabled controls; inspect accessible names/states/relationships; assert no duplicate navigation data or IDs; verify menu closed initial state and open state; test Escape/focus return when applicable; activate every fragment; toggle each FAQ independently; verify arrows remain disabled; emulate reduced motion; measure targets and separation; assert `scrollWidth <= clientWidth` without global overflow masking.
- **Visual evidence:** Closed/open navigation crops where compact navigation exists; focus-visible captures for trigger, first/last menu links, CTA, FAQ, and footer; full-page 1280/1024/768/390/320 screenshots; action-cluster and FAQ crops; horizontal-overflow report; before/after evidence for any control enlargement or reflow.
- **Dependencies:** `P3-T16`; responsive section tasks `P3-T18`–`P3-T22`; asset/icon availability; typography loading; deterministic multi-viewport capture.
- **Measurements:** Desktop interaction measurements are invariants at 1440; responsive views use DOM ownership and derived geometry without claiming unseen reference coordinates.
- **Content IDs:** Same interaction set as `P3-T16`; all labels remain complete and sourced from registered records.
- **Asset keys:** Same control/logo/icon keys as `P3-T16`; no unapproved mobile-menu or branded icon is introduced.
- **Pending IDs:** `P-009`–`P-012`, `P-014`–`P-020`, `P-023`, `P-027`, `P-030`, `P-032`, `P-034`, `P-035`.
- **Delta categories:** `interaction-state`, `responsive-overflow`, and correlated `position`, `size`, `spacing`, `typography`, `wrap`, `decoration`, and `layering`.
- **Viewports:** `1280`, `1024`, `768`, `390`, `320`, with mandatory 1440 regression.
- **Failure/recovery:** If compact navigation causes duplication, remove responsive markup and reuse canonical records in one controlled presentation. If focus management depends on modal semantics that are not present, simplify to an inline disclosure. If target enlargement shifts desktop geometry, scope it below the breakpoint. If any control creates overflow, reflow its local group; never hide overflow globally. If a branded icon is unavailable, retain accessible text and an approved generic treatment only where allowed.
- **Regression:** After every breakpoint/state change, rerender all six widths; recheck 1440 navigation geometry, FAQ all-open state, testimonial disabled state, DOM order, target dimensions, focus clipping, action labels, and horizontal overflow.
- **Completion:** All five derived widths have deliberate, documented, keyboard- and touch-usable interactions; compact navigation is accessible and reversible; all essential actions and labels remain present; no unintended overflow or focus loss exists; 1440 remains unchanged; unresolved decisions remain pending rather than guessed.

### P3-T25 — Audit Multi-Viewport Accessibility and Runtime Integrity

- **Task ID:** `P3-T25`
- **Name:** Audit Multi-Viewport Accessibility and Runtime Integrity
- **Purpose:** Produce requirement-level evidence that interaction, semantics, keyboard use, motion, touch behavior, and responsive integrity pass across all six widths before Phase 3 handoff.
- **Inputs:** Completed desktop and responsive interaction tasks; final Phase 3 candidate renders; content/config records; manifest classifications; available automated test tooling; pending and visual-delta ledgers.
- **Preconditions:** Fonts and assets are loaded deterministically; all six layouts render; no planned interaction work remains knowingly unintegrated; evidence naming and capture contracts are available.
- **Exact actions:** Audit landmarks and heading hierarchy; inspect all interactive roles, names, states, relationships, disabled behavior, and target destinations; execute complete forward/reverse keyboard walkthroughs; test menu, FAQ, testimonial, fragment, external-link, and reduced-motion contracts; test touch-sized targets; review alt/decorative use; check contrast and focus visibility; verify console/runtime cleanliness; run no-overflow checks; record each failure as a stable delta rather than masking it; produce a six-width requirement matrix and Phase 4 disposition for unresolved owner-dependent items.
- **Future files/directories:** Future Phase 3 evidence/report paths selected by the validation owner and existing implementation files only when the later coding agent corrects findings. This planning task itself creates none.
- **Outputs:** Six-width accessibility/interaction matrix; automated and manual audit logs; keyboard trace; target-size report; reduced-motion result; overflow result; linked delta evidence; Phase 4 unresolved-item handoff.
- **Validation:** Run the project's approved build/runtime checks; run an automated accessibility scanner if already available; manually verify what automation cannot cover; inspect accessibility tree and DOM; test Tab/Shift+Tab/Enter/Space/Escape; emulate reduced motion; check external security attributes; compare `scrollWidth` and viewport width; inspect browser console; search dependency/source manifests for unsupported features.
- **Visual evidence:** Full-page and section captures at all six widths; normal/focus/open/disabled control-state crops; FAQ all-open 1440 capture plus responsive disclosure captures; testimonial disabled-arrow captures; compact-menu open/closed captures; contrast samples where questioned; overlay/diff evidence for any visible accessibility correction.
- **Dependencies:** `P3-T16`, `P3-T23`, all desktop/responsive/asset/type work, and deterministic capture/ledger ownership from Subagent 6.
- **Measurements:** All interaction-linked desktop records at 1440; measurement regression is mandatory after any audit correction. Derived widths use responsive acceptance evidence, not fabricated reference measurements.
- **Content IDs:** Entire interaction-linked set; audit also verifies accessible reading order for all registered content consumed by interactive regions.
- **Asset keys:** Entire control/icon/logo set plus every manifest record's informative/decorative treatment through the asset owner's final classification.
- **Pending IDs:** `P-009`–`P-023`, `P-027`, `P-028`, `P-030`, `P-032`, `P-034`, `P-035` as applicable; no item is resolved by audit alone.
- **Delta categories:** All 17 categories are regression context; direct ownership is `interaction-state` and `responsive-overflow`.
- **Viewports:** `1440`, `1280`, `1024`, `768`, `390`, `320` independently.
- **Failure/recovery:** An automated pass never overrides a failed manual requirement. Record each defect with viewport, control, expected/observed state, evidence, severity, and owner; correct root semantics or local presentation; rerun the affected viewport and all regression-dependent widths. Owner-dependent URL, icon, copy, or mobile-design gaps remain blocked/awaiting approval, not falsely passed.
- **Regression:** Any correction triggers the affected state test, full keyboard path, relevant measurement/category comparison, no-overflow check, and all-six-width smoke capture. Font, asset, breakpoint, and DOM changes trigger the complete matrix.
- **Completion:** Evidence—not intent—proves logical landmarks/headings, correct roles and names, deterministic FAQ/testimonial states, complete keyboard operation, visible focus, reduced-motion compliance, target sizing, safe links, valid image semantics, clean runtime, and no horizontal overflow at each width; every remaining issue has a delta/pending ID, owner, severity, and Phase 4 disposition.

## Dependency and Handoff Matrix

| Dependency owner | Required input | This workstream returns |
| --- | --- | --- |
| Desktop fidelity | Stable 1440 geometry and section boundaries | State/focus requirements and regression-sensitive measurements |
| Typography/surfaces | Loaded fonts, control colors, focus/contrast tokens | State samples, contrast findings, non-layout-shifting focus constraints |
| Responsive layout | Deliberate section layouts and nav failure breakpoint | Compact-menu contract, target-size rules, interaction acceptance matrix |
| Assets/decoration | Final purpose classification and approved control icons | Alt/decorative requirements, pointer/focus exclusions, icon blockers |
| Validation/handoff | Deterministic capture, evidence names, delta workflow | Three task plans, required state captures, six-width manual audit matrix |
| Phase 2 execution | Canonical DOM, data/config, controls, runtime | Future acceptance gates; no present execution evidence exists |

## Assumptions, Conflicts, and Blockers

### Reversible Assumptions

1. Internal navigation uses the canonical Phase 1 fragment map under `P-010`; smooth scrolling is optional and disabled for reduced motion.
2. Compact navigation begins only at the first measured width where desktop navigation no longer fits, not at an arbitrary framework breakpoint (`P-018`).
3. About Us is a `#about` anchor and the FAQ pill is a label (`P-032`).
4. FAQ disclosures are independent/multi-open, with all three open only as the required canonical 1440 capture state (`P-014`).
5. The visible testimonial is the sole record; both arrows remain visible and disabled (`P-016`, `P-017`).
6. Unknown external destinations remain centralized and non-live (`P-009`, `P-011`, `P-012`, `P-027`).
7. Generic testimonial chevrons may remain CSS-native; branded social icons require approved assets (`P-034`).

### Conflicts Requiring Lead Reconciliation

| ID | Conflict | Recommendation | Status |
| --- | --- | --- | --- |
| `IA-R01` | A pixel-faithful unresolved destination visually resembles a link, but an anchor has no native disabled state. | Render a non-interactive semantic equivalent with shared visual treatment and no fake `href`; activate the anchor contract only when configured. | Needs lead confirmation |
| `IA-R02` | `P-010` permits smooth scrolling while exact reference interaction is unknown. | Treat smooth scrolling as optional; deterministic capture and reduced-motion mode use immediate navigation. | Needs lead confirmation |
| `IA-R03` | Mobile menu form and breakpoint are unseen. | Select the first empirically failing desktop-nav width and use one canonical-data disclosure; keep trigger/panel styling reversible under `P-018`. | Owner approval required |
| `IA-R04` | Native `details/summary` may introduce marker/geometry differences. | Use it only if exact styling preserves geometry; otherwise use a button with `aria-expanded` and a controlled answer region. | Implementation evidence decision |
| `IA-R05` | WCAG-compliant focus/contrast treatment may visibly differ from sampled reference colors. | Preserve accessibility, record the visible delta under `P-023`, and require owner review rather than removing focus or silently changing brand tokens. | Needs lead/owner policy |

### Current Blockers Versus Future Gates

- There is no current blocker to completing this planning workstream.
- Phase 2 execution absence blocks every runtime acceptance claim and is a future entry gate for all three tasks.
- Approved URLs, mobile-menu direction, icon masters, final alt text, and exact FAQ/testimonial policy remain owner-dependent pending items; reversible placeholders permit structural work but cannot produce final production sign-off.
- Undefined rendering environment/tolerance under `P-021`/`P-022` blocks numerical pixel exception closure, not evidence collection.

## Acceptance Evidence for Lead Validation

The lead may validate this workstream when it confirms:

- Exactly three proposed tasks cover `P3-T16`, `P3-T23`, and `P3-T25` with purpose, inputs, preconditions, exact actions, future files, outputs, validation, evidence, dependencies, IDs, viewports, recovery, regression, and completion gates.
- The 1440 state explicitly keeps all three FAQ answers open as independent disclosures under `P-014`.
- Exactly one testimonial is confirmed and both visible arrows remain disabled, named, and inert under `P-016`/`P-017`.
- Navigation, hover/focus/pressed and disabled states, keyboard order, ARIA/state relationships, reduced motion, touch targets, external links, and mobile navigation are covered.
- All six widths have independent evidence requirements and 1440 desktop geometry remains authoritative.
- Relevant measurement IDs, content IDs, asset keys, pending IDs, and visual-delta categories are mapped without inventing a 94th measurement.
- Unsupported behaviors and unnecessary libraries are explicitly excluded.
- Phase 2 execution absence is stated as a future gate, not misrepresented as current passing evidence.
- No file outside this exclusive workstream was changed.

## Return Summary

- **Exclusive file changed:** `docs/phase-3-workstreams/interaction-and-accessibility.md`.
- **Proposed task count:** 3 (`P3-T16`, `P3-T23`, `P3-T25`).
- **Inputs inspected:** `Webpage.png`, Phase 1 master/ledger/validation authorities, geometry, content, assets, architecture, tokens, responsive matrix, delta contract, pending ledger, Phase 2 master/ledger and six workstreams, Phase 3 ledger, repository status, and absence checks for expected Phase 2 execution artifacts.
- **ID coverage:** Interaction-linked desktop measurements; announcement/navigation, CTA, testimonial, FAQ, and footer content records; eight named control/logo/icon asset keys; 13 primary and supporting pending IDs plus audit dependencies; all six viewports.
- **Delta coverage:** Direct `interaction-state` and `responsive-overflow`; correlated regression against every geometry, typography, surface, decoration, layering, and global-boundary category.
- **Assumptions:** Canonical anchors, evidence-driven compact menu, all-open multi-FAQ baseline, one disabled testimonial state, centralized non-live unknown destinations, provisional About/FAQ pill semantics.
- **Dependencies:** Phase 2 implementation, stable desktop geometry, typography/surfaces, responsive compositions, asset-purpose classifications, deterministic capture, and delta-ledger ownership.
- **Conflicts:** Five explicit reconciliation items (`IA-R01`–`IA-R05`).
- **Blockers:** No planning blocker; Phase 2 execution and owner-supplied URLs/icons/policies remain future acceptance blockers.
- **Acceptance evidence:** Decision-complete task contracts, state matrix, six-width keyboard/focus/touch/motion/overflow checks, required screenshots/overlays, and requirement-level completion gates.
