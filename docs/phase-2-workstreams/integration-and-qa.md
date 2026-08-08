# Phase 2 Integration and QA Workstream

## Authority and Purpose

This workstream defines the integration order, requirement-level evidence, failure handling, Phase 2 acceptance boundary, and Phase 3 handoff for `P2-T20` and `P2-T21`. It is a planning artifact only. `Webpage.png` at `1440 × 7820` is the visual authority; the complete Phase 1 authority set controls geometry, content, assets, architecture, tokens, responsive intent, visual validation, and unresolved decisions.

The lead agent must reconcile this workstream with the other five Phase 2 workstreams before publishing `docs/phase-2.md`. Measured evidence overrides inferred behavior, conventional layouts, framework defaults, and agent preference. In particular, the products section contains exactly eleven visible tiles in a measured staggered `4–3–4` arrangement.

## Integration Invariants

- Preserve the eleven-section canonical DOM order: `announcement`, `site-header`, `hero`, `about`, `purpose`, `brand-ticker`, `products`, `testimonials`, `featured-product`, `faq`, `site-footer`.
- Preserve hard transitions at `y=60`, `1176`, `1709`, `3650`, `3711`, `7414`, and `7752`, with total target height `7820` pixels at the canonical 1440-pixel capture.
- Treat the 93 `M-###` records as geometry authority, the 66 `C-###` records as content authority, and all 56 manifest records as asset/CSS-visual authority.
- Preserve all nine section-local overlap contracts `O-001`–`O-009`; no global decorative layer may replace section ownership.
- Keep all 35 pending IDs authoritative: unresolved facts remain reversible configuration or explicit blockers, never silent decisions.
- Require all 17 visual-delta categories in the first comparison run; aggregate similarity cannot replace category evidence.
- Require structural completeness, runtime safety, accessibility structure, deterministic capture, and a populated visual-delta backlog for Phase 2 acceptance.
- Do not require all visual deltas to be closed in Phase 2. Final pixel sign-off and owner-approved exceptions belong to Phase 4.

## Cross-Workstream Dependency Graph

```text
P2-T01 Preflight and repository safety
  └─ P2-T02 Exact package/version discovery
      └─ P2-T03 Vite/React/Tailwind initialization
          └─ P2-T04 Project structure and token foundation
              ├─ P2-T05 Content/configuration records
              └─ P2-T06 Asset extraction and manifest registration
                  └─ P2-T07 Global shell and canonical DOM
                      ├─ P2-T08 Header and hero
                      ├─ P2-T09 Brand story
                      ├─ P2-T10 Purpose/editorial
                      ├─ P2-T11 Brand ticker and products
                      ├─ P2-T12 Testimonials
                      ├─ P2-T13 Featured product
                      ├─ P2-T14 FAQ/community
                      └─ P2-T15 Footer
                          └─ P2-T16 Interaction wiring
                              └─ P2-T17 Deterministic 1440 render
                                  └─ P2-T18 Measurement and image comparison
                                      └─ P2-T19 Visual-delta ledger population
                                          └─ P2-T20 Structural/accessibility/runtime audit
                                              └─ P2-T21 Phase 3 handoff
```

Parallel execution is permitted only where the dependency graph remains true. `P2-T08`–`P2-T15` may proceed concurrently after `P2-T07` establishes the shared shell, contracts, section IDs, manifest resolver, and content interfaces. Their integration must occur in canonical DOM order before `P2-T16`. `P2-T05` and `P2-T06` may overlap after `P2-T04`, but `P2-T07` cannot complete until both contracts are available.

## Minimum 21-Stage Sequence Reconciliation

| Stage | Task | Primary workstream | Entry gate | Exit evidence | Integration consequence |
| ---: | --- | --- | --- | --- | --- |
| 1 | `P2-T01` Preflight and repository safety | Foundation | Phase 1 handoff passes | Baseline Git status, source checksum/dimensions, forbidden-artifact scan | Establishes recoverable starting state |
| 2 | `P2-T02` Exact package/version discovery | Foundation | Preflight recorded | Exact stable versions and compatibility notes | Prevents stale setup assumptions |
| 3 | `P2-T03` Vite/React/Tailwind initialization | Foundation | Versions selected | Install/build/dev smoke evidence | Creates implementation substrate only during execution |
| 4 | `P2-T04` Project structure and token foundation | Foundation | Scaffold healthy | Directory contract, token entrypoints, deterministic style baseline | Unblocks content and asset contracts |
| 5 | `P2-T05` Content/configuration records | Content/interactions | Shared structure exists | 66-record coverage map, centralized destinations, 11 product records | Unblocks canonical component inputs |
| 6 | `P2-T06` Asset extraction and manifest registration | Assets | Shared structure exists | 56-record treatment, 38 crop validations, 18 CSS-native mappings | Unblocks visual components; flags non-viable blockers |
| 7 | `P2-T07` Global shell and canonical DOM | Sections | Content and asset interfaces exist | Eleven direct section owners in canonical order | Establishes stable anchors and screenshot ownership |
| 8 | `P2-T08` Header and hero | Sections | Shell integrated | Announcement/header/hero structure and measurements mapped | First top-of-page composition |
| 9 | `P2-T09` Brand story | Sections | Shell integrated | About section and `O-002`/`O-003` ownership | Preserves first mixed-surface overlap |
| 10 | `P2-T10` Purpose/editorial | Sections | Shell integrated | Purpose structure and `O-004` ownership | Preserves long-form editorial geometry |
| 11 | `P2-T11` Brand ticker and products | Sections | Shell integrated | Ticker plus exactly 11 tiles in `4–3–4` order | Blocks acceptance if a twelfth tile appears |
| 12 | `P2-T12` Testimonials | Sections | Shell integrated | One confirmed testimonial, visible disabled controls | Preserves reference state without invented slides |
| 13 | `P2-T13` Featured product | Sections | Shell integrated | Jar/figure/nut composition and `O-007` | Preserves measured local layer stack |
| 14 | `P2-T14` FAQ/community | Sections/content | Shell integrated | Three answers visible in baseline; CTA placeholders centralized | Preserves reference state and provisional semantics |
| 15 | `P2-T15` Footer | Sections/content | Shell integrated | Footer columns, pattern treatment, closing strip | Completes 7820-pixel ownership |
| 16 | `P2-T16` Interaction wiring | Content/interactions | All visible controls exist | Anchor, keyboard, focus, reduced-motion, disabled-control evidence | Makes structural UI safely operable |
| 17 | `P2-T17` Deterministic 1440 render | Desktop validation | Integrated page builds and runs | Valid capture manifest, full-page and section screenshots | Creates first comparable implementation evidence |
| 18 | `P2-T18` Measurement and image comparison | Desktop validation | Valid capture exists | Coordinate log, overlays, diffs, edge diffs | Quantifies divergence from source |
| 19 | `P2-T19` Visual-delta ledger population | Desktop validation | Comparison evidence exists | Material mismatches recorded across all 17 categories | Creates ordered Phase 3 correction backlog |
| 20 | `P2-T20` Structural/accessibility/runtime audit | Integration/QA | Tasks 1–19 have evidence | Requirement matrix, runtime/console/anchor/a11y/overflow audit | Blocks incomplete or unsafe handoff |
| 21 | `P2-T21` Phase 3 handoff | Integration/QA | `P2-T20` passes and delta ledger is populated | Signed handoff inventory, open-delta queue, pending/blocker map | Authorizes fidelity and responsive refinement |

## Requirement-to-Evidence Matrix

| Requirement | Authoritative source | Implementation owner | Required evidence | Pass rule | Blocking level |
| --- | --- | --- | --- | --- | --- |
| Source remains 1440 × 7820 | `Webpage.png`, Phase 1 validation | `P2-T01`, `P2-T17` | Checksum/dimensions plus capture manifest | Reference checksum matches and render uses 1440 CSS px | Critical |
| Eleven canonical sections | Component architecture | `P2-T07`–`P2-T15` | DOM inventory and section screenshots | All IDs exist once, in fixed order, with correct owner | Critical |
| Hard transition coordinates | Reference measurements | `P2-T08`–`P2-T15`, `P2-T18` | Rendered y-coordinate log and overlay | Every edge is within its record tolerance or logged as an open delta | Critical if absent; otherwise delta |
| Full target page height | Reference measurements | `P2-T17`, `P2-T18` | `scrollHeight`, full screenshot, page-height delta | Measured and recorded; gross drift blocks, material drift enters ledger | Critical/high |
| All 93 geometry records | Reference measurements | `P2-T08`–`P2-T18` | Machine-readable coverage map from each `M-###` to DOM owner and observed rectangle | 93/93 have an owner; every measurable rendered owner has evidence or explicit blocker | Critical for missing ownership |
| Exactly 11 product tiles | Geometry reconciliation | `P2-T05`, `P2-T11`, `P2-T20` | Data count, DOM count, coordinate log, product crop | Counts equal 11 and rows are `4–3–4`; no hidden twelfth slot | Critical |
| All 66 content records | Content register | `P2-T05`, `P2-T08`–`P2-T16` | Content-to-owner coverage export | 66/66 represented, deliberately embedded, or explicitly pending-backed | Critical for silent omission |
| Confidence retained | Content register | `P2-T05`, `P2-T20` | Config audit for `Exact`/`Probable`/`Unclear` | No probable/unclear copy is upgraded without authority | High |
| All 56 visual records | Asset manifest | `P2-T06`, section tasks | Manifest-to-render coverage export | 56/56 mapped; all 38 crop and 18 CSS-native records accounted for | Critical for omission |
| Non-viable crops excluded from fidelity claims | Asset manifest | `P2-T06`, `P2-T20` | Asset quality report and delta blockers | Three non-viable entries use approved alternatives or remain explicit blockers | High |
| Semantic deterministic asset identities | Asset manifest | `P2-T06` | Unique key/filename scan | No random/hash/sequence-only identity; all references resolve | High |
| Section-local overlap ownership | Geometry/architecture | Section tasks, `P2-T18` | `O-001`–`O-009` layer audit and overlap crops | All nine preserve owner and z-order; no page-global decoration layer | High |
| Centralized unresolved destinations | Pending/component architecture | `P2-T05`, `P2-T16` | Link-config audit | Order, WhatsApp, social, announcement destinations are not invented or duplicated | Critical for unsafe external action |
| Header anchors resolve | Component architecture | `P2-T16`, `P2-T20` | Anchor inventory and navigation exercise | Enabled internal links target unique existing IDs and land without hidden content | High |
| Reference FAQ state | Phase 1 reconciliation | `P2-T14`, `P2-T17` | Baseline screenshot and disclosure state log | All three answers are visible in canonical 1440 capture | High |
| FAQ keyboard semantics | Component architecture | `P2-T16`, `P2-T20` | Keyboard and accessibility-tree evidence | Native disclosure controls expose state and work by keyboard | Critical |
| Safe testimonial controls | Phase 1 reconciliation | `P2-T12`, `P2-T16` | DOM/state screenshot | Both arrows visible and disabled with one confirmed item | High |
| Footer and closing strip | Measurements/content/manifest | `P2-T15`, `P2-T18` | Footer crop and transition measurements | Footer starts at target edge; closing strip owns final 68 px | High |
| No runtime or console errors | Phase 2 completion contract | `P2-T03`, `P2-T20` | Build/dev logs and clean browser console | Build succeeds; no uncaught error, failed asset, hydration error, or unhandled rejection | Critical |
| No horizontal overflow at 1440 | Visual validation | `P2-T20` | `scrollWidth === clientWidth`, full-page inspection | Equality holds and no essential content is clipped by unintended overflow | Critical |
| Keyboard path and visible focus | Component architecture | `P2-T16`, `P2-T20` | Tab-order log and focus screenshots | Interactive controls are reachable in DOM order with visible focus; disabled controls skipped/announced correctly | Critical |
| Image accessibility policy | Asset manifest/pending | `P2-T06`, `P2-T20` | Accessibility-tree and markup audit | Decorative visuals are ignored; informative visuals have provisional role-based text under `P-030` | High |
| Heading/landmark structure | Component architecture | `P2-T07`–`P2-T15`, `P2-T20` | Accessibility-tree outline | One page heading, logical section labels, banner/nav/main/contentinfo landmarks | High |
| Reduced-motion-safe behavior | Tokens/architecture | `P2-T16`, `P2-T20` | Forced reduced-motion interaction run | Smooth scrolling/transitions disable without lost functionality | High |
| Deterministic first render | Visual-delta contract | `P2-T17` | Capture readiness checklist and manifest | All ten readiness conditions pass before evidence is accepted | Critical |
| All 17 delta categories assessed | Visual-delta contract | `P2-T18`, `P2-T19` | Category coverage report | 17/17 marked pass, open delta, noise with evidence, or blocked with pending ID | Critical |
| Fresh evidence controls closure | Visual-delta contract | `P2-T19` | Immutable iteration paths and ledger timestamps | No delta closed without a newer valid capture and regression check | Critical |
| Pending ledger preserved | `docs/pending.md` | All tasks, `P2-T20` | Pending-ID cross-reference audit | Every referenced ID exists; none silently resolved; `P-028` remains Deferred | Critical |
| Responsive architecture remains viable | Responsive matrix | `P2-T07`, `P2-T20`, `P2-T21` | DOM/ownership review and 1440 overflow audit | Phase 3 can reflow without replacing canonical semantic ownership | High |
| Worktree remains scoped | Git state/user constraints | `P2-T01`, `P2-T20`, `P2-T21` | Before/after Git status and path inventory | Only authorized Phase 2 implementation/evidence changes occur; user files preserved | Critical |

## Task Acceptance Evidence Matrix

| Task | Minimum completion evidence | QA status rule |
| --- | --- | --- |
| `P2-T01` | Baseline Git status, reference checksum/dimensions, authority inventory, forbidden-artifact baseline | Pass only when current state is recorded without altering user work |
| `P2-T02` | Exact version discovery output and compatibility decision | Pass only when versions are current at execution time and reproducible |
| `P2-T03` | Install log, dependency manifest, dev-server smoke, production build | Pass only when no unsupported library or initialization residue exists |
| `P2-T04` | Planned directory inventory, token imports, global reset render | Pass only when shared foundations have one owner and no section geometry is hidden in generic abstractions |
| `P2-T05` | 66 content IDs, 11 product records, centralized link/config report | Pass only with complete counts and retained confidence/pending metadata |
| `P2-T06` | 56 manifest mappings, extraction validation, quality report, zero unresolved imports | Pass only when non-viable/layout-only limitations are explicit |
| `P2-T07` | Eleven section IDs in canonical DOM order and accessibility landmarks | Pass only when each section is a stable owner and anchor target policy is implemented |
| `P2-T08` | Announcement/header/hero crops and mapped measurements | Pass structurally when all required elements exist; visual mismatch may remain logged |
| `P2-T09` | About crop, badge/card/edge CTA ownership, overlap evidence | Pass structurally when `O-002` and `O-003` are section-local |
| `P2-T10` | Purpose crop, editorial blocks, both measured CTAs | Pass structurally when order, ownership, and `O-004` exist |
| `P2-T11` | Ticker/products crop, 11 DOM/data tiles, row-coordinate evidence | Never pass with 12 tiles or conventional `4×3` geometry |
| `P2-T12` | Testimonial crop, one data item, visible disabled arrows | Pass only when no unsupported slide/autoplay behavior is invented |
| `P2-T13` | Feature crop and local layer evidence | Pass structurally when jars, nut bed, figures, badge, claim, and `O-007` exist |
| `P2-T14` | FAQ/community crop, three visible answers, centralized action records | Pass only when baseline state matches reference and semantics are accessible |
| `P2-T15` | Footer crop, three content groups, pattern treatment, final strip | Pass only when footer owns y=7414–7820 and uncertain copy remains marked |
| `P2-T16` | Anchor/link audit, keyboard log, focus screenshots, reduced-motion run | Pass only when every enabled control is operable and unresolved external links are safe |
| `P2-T17` | Valid run manifest, full render, eleven section renders | Pass only when capture readiness gate passes; invalid captures are discarded |
| `P2-T18` | Measurement JSON, full/section overlays, absolute and edge diffs | Pass only when source/render alignment is unscaled and all major geometry is compared |
| `P2-T19` | Populated delta ledger and 17-category coverage report | Pass only when every material mismatch has owner, severity, evidence, and next correction |
| `P2-T20` | Completed matrices in this workstream, build/runtime/console/anchor/a11y/overflow/worktree evidence | Pass only when all critical structural gates pass and noncritical fidelity gaps are ledgered |
| `P2-T21` | Phase 3 handoff manifest, ordered delta backlog, pending/blocker map, baseline evidence index | Pass only when Phase 3 can begin without reconstructing ownership or rediscovering evidence |

## P2-T20 — Structural, Accessibility, Runtime, and Repository Audit

### Purpose

Prove that the complete desktop reconstruction is structurally present, operationally safe, semantically usable, evidence-ready, and correctly scoped before Phase 3 receives it.

### Inputs

- Outputs and evidence from `P2-T01`–`P2-T19`.
- `Webpage.png` and the complete Phase 1 authority set.
- Current implementation worktree, development runtime, production build, deterministic capture manifest, measurement logs, and visual-delta ledger.

### Preconditions

- All eleven sections have been integrated in canonical DOM order.
- All visible controls and all reference-supported default states exist.
- A valid `i01` 1440-pixel full-page render and eleven section renders exist.
- Comparison artifacts exist and the visual-delta ledger has been populated.

### Exact Actions

1. Re-run the source checksum/dimension check and compare it with the capture manifest.
2. Build the production bundle from a clean process and launch the same build used for deterministic capture.
3. Inspect the browser console and network log for uncaught exceptions, unhandled rejections, invalid DOM warnings, failed assets, remote fallbacks, and non-success local requests.
4. Enumerate section IDs, landmarks, headings, controls, content records, manifest keys, product records, and measurement owners; compare counts and stable IDs to authority.
5. Exercise every enabled internal anchor from the header/footer and verify a unique target, expected landing region, and reduced-motion behavior.
6. Audit unresolved external destinations to confirm they use centralized, non-invented, non-production defaults with safe behavior.
7. Traverse the interface by keyboard from top to bottom; record focus order, visible focus, disclosure behavior, disabled carousel controls, and absence of keyboard traps.
8. Inspect the accessibility tree for page heading, banner, navigation, main, section labeling, contentinfo, FAQ state, image treatment, and rating text.
9. Verify `document.documentElement.scrollWidth === document.documentElement.clientWidth` at 1440 pixels, then inspect section-local clipping to distinguish intentional edge cropping from accidental overflow.
10. Reconcile all 93 geometry, 66 content, and 56 visual records against implementation owners and evidence paths.
11. Verify exactly 11 product data records and 11 rendered tiles in `4–3–4` measured placement; reject hidden or empty twelfth placeholders.
12. Confirm all three FAQ answers are visible in the canonical capture and both testimonial controls are visible but disabled for one confirmed item.
13. Confirm all 17 visual-delta categories have explicit evidence-backed status and every material mismatch is recorded.
14. Cross-check all pending references against `docs/pending.md`; report but do not resolve discrepancies.
15. Compare preflight and final Git status, identify every created/modified path, and reject unrelated or forbidden changes.
16. Publish an audit result of `Pass`, `Fail`, or `Pass with fidelity backlog`; only the last status permits open noncritical visual deltas.

### Future Files and Evidence Affected

- The implementation's existing test/audit output location.
- Runtime/build logs.
- Capture and comparison evidence directories.
- The implementation-time visual-delta ledger.
- Phase 2 completion report assembled by the lead.

### Outputs

- Requirement-by-requirement result matrix with evidence paths.
- Task-level acceptance matrix for `P2-T01`–`P2-T20`.
- Runtime/console/network report.
- Anchor and route report.
- Accessibility and keyboard report.
- Manifest/content/measurement coverage report.
- Overflow and clipping report.
- Worktree scope report.
- Explicit blocking defects and ordered recovery actions.

### Validation Procedures

- Production build exits successfully.
- Runtime route returns the application and every local static asset resolves.
- Browser console contains no errors or framework/DOM warnings affecting correctness.
- Counts reconcile to 11 sections, 93 measurements, 66 content records, 56 visuals, 11 product tiles, 35 pending IDs, and 17 delta categories.
- The 1440 page has no accidental horizontal overflow.
- Keyboard and accessibility-tree checks satisfy the policies in `docs/component-architecture.md`.
- Git status shows only expected implementation/evidence changes and preserved user files.

### Visual Evidence Required

- Canonical full-page `i01` render and section renders.
- Header/footer anchor landing captures where scroll placement is material.
- Focus-state captures for each distinct control style.
- FAQ baseline and keyboard-state captures.
- Testimonial disabled-control capture.
- Products crop proving `4–3–4` geometry.
- Overflow evidence showing viewport and document widths.

### Dependencies

`P2-T01`–`P2-T19` complete with evidence. Any invalid deterministic capture returns work to `P2-T17`; incomplete comparisons return it to `P2-T18`; missing deltas return it to `P2-T19`.

### Related Authorities

- Measurements: all 93 `M-###`, with priority on hard transitions, CTA register, product slots, testimonial card, feature composition, FAQ envelope, footer start, and closing strip.
- Content: all 66 `C-###`.
- Assets: all 56 manifest keys.
- Pending: `P-001`–`P-035` as applicable; `P-028` remains Deferred.

### Failure and Recovery

- Build/runtime/console failure: return to the owning foundation or section task; do not capture or hand off.
- Missing section/control/content/asset owner: return to `P2-T05`–`P2-T16`; add no silent substitute.
- Wrong product count/layout: return to `P2-T05` and `P2-T11`; remove the unsupported slot and re-render.
- Invalid capture baseline: discard evidence and rerun `P2-T17` with corrected readiness state.
- Material unrecorded mismatch: return to `P2-T18`/`P2-T19` and create a delta record.
- Accessibility or overflow critical defect: return to the owning component task and repeat focused plus full audit.
- Missing owner/source input: retain reversible placeholder if safe; otherwise mark the affected criterion blocked with the existing pending ID.
- Unrelated worktree mutation: stop integration, identify ownership, preserve user data, and require lead reconciliation before proceeding.

### Completion Criteria

`P2-T20` completes only when every critical structural/runtime/accessibility/repository criterion passes, all material visual differences are recorded, evidence paths are reproducible, and no requirement is supported merely by absence of a reported failure.

## P2-T21 — Phase 3 Handoff

### Purpose

Package a complete, reproducible handoff for Phase 3 visual-fidelity correction and responsive derivation without requiring the next agent to rediscover architecture, evidence, or unresolved decisions.

### Inputs

- Passing `P2-T20` audit.
- Final Phase 2 implementation state.
- Deterministic capture manifest and immutable `i01` artifacts.
- Populated visual-delta ledger.
- Record-coverage reports and current pending ledger.

### Preconditions

- No critical structural, runtime, console, accessibility, overflow, or repository-scope defect remains.
- Every visible section and control exists.
- Every remaining material visual mismatch is represented in the delta ledger.
- The canonical 1440 state is reproducible.

### Exact Actions

1. Freeze and index the accepted Phase 2 baseline evidence without overwriting `i01` artifacts.
2. Export an ordered delta backlog using correction order: capture validity, page/boundaries, dominant geometry, crop/scale/layering, typography/wrap, spacing, effects, decorations/noise.
3. Identify which deltas block desktop pixel compliance, which require production assets/fonts/content, and which may proceed with reversible assumptions.
4. Map every open delta to section owner, measurement/content/asset IDs, pending IDs, severity, and next validation artifact.
5. Record the exact implementation commands, browser/version, viewport, device scale, locale, timezone, scrollbar, reduced-motion, and state needed to reproduce the baseline.
6. Package the 93/66/56 coverage reports and `O-001`–`O-009` ownership evidence.
7. Carry forward the 11-section DOM contract and exactly 11 product tiles; mark both as non-negotiable invariants.
8. Carry forward unresolved mobile decisions `P-018`–`P-020` and the six-width responsive matrix without implementing owner assumptions as confirmed behavior.
9. Identify all owner/source blockers, especially fonts, clean assets, destinations, copy, rendering tolerance, token approval, and accessibility labels.
10. Record Phase 3 entry criteria, first correction batch, regression scopes, and evidence naming continuation at `i02` or later.
11. Produce the lead-facing Phase 2 completion summary with explicit distinction between structural acceptance and final pixel acceptance.

### Future Files and Evidence Affected

- Phase 3 planning/handoff artifact chosen by the lead.
- Existing visual-delta ledger and immutable evidence index.
- No Phase 3 implementation is performed by this task.

### Outputs

- Baseline evidence index.
- Ordered desktop fidelity backlog.
- Pending/blocker and reversible-assumption matrix.
- Responsive entry package for 1280, 1024, 768, 390, and 320 pixels.
- Regression map by section and visual-delta category.
- Exact environment/runbook needed to reproduce `i01`.
- Formal Phase 2 completion statement.

### Validation Procedures

- Every open material mismatch has a delta ID, owner, severity, evidence, pending references, and next action.
- Every handoff path resolves to an immutable artifact or authoritative source.
- Counts remain 11 sections, 93 measurements, 66 content records, 56 visual records, 11 products, 35 pending items, and 17 categories.
- The Phase 3 agent can reproduce the accepted 1440 baseline using only the handoff and repository.
- No statement claims final pixel compliance or closes unresolved owner decisions.

### Visual Evidence Required

- Accepted `i01` full-page and section renders.
- Full and section overlays/diffs.
- Product `4–3–4` proof crop.
- Representative critical/high delta evidence.
- Focus/FAQ/testimonial/overflow structural evidence from `P2-T20`.

### Dependencies

`P2-T20` must pass. If the handoff reveals missing ownership or evidence, reopen the responsible Phase 2 task rather than documenting the gap as completed.

### Related Authorities

- All 93 measurements, 66 content records, 56 manifest entries, 17 delta categories, and 35 pending IDs.
- Responsive matrix coverage at 1440, 1280, 1024, 768, 390, and 320 pixels.

### Failure and Recovery

- Missing artifact or broken evidence path: regenerate from the last valid deterministic state without overwriting prior iterations.
- Unowned delta: return to `P2-T19` and assign a concrete owner before handoff.
- Unclassified blocker: map it to an existing pending ID; add a new pending item only through lead-controlled policy if none applies.
- Irreproducible baseline: reopen `P2-T17` and all dependent comparisons.
- Premature pixel-compliance claim: replace it with structural acceptance plus explicit open-delta counts.

### Completion Criteria

`P2-T21` completes when Phase 3 receives a reproducible baseline, complete ownership maps, an ordered evidence-backed delta backlog, responsive entry constraints, unresolved pending inputs, and no hidden implementation decision.

## Build, Runtime, Console, Route, and Anchor Audit

| Audit | Method | Evidence | Pass condition | Recovery owner |
| --- | --- | --- | --- | --- |
| Production build | Run the documented build in a clean process | Exit code and complete log | Success without missing imports/assets or type/build errors | `P2-T03`/owning module |
| Development runtime | Launch documented local command | URL, process log, HTTP result | Page loads deterministically from expected base path | `P2-T03` |
| Browser console | Capture errors/warnings after load and interactions | Console export | No uncaught errors, unhandled rejection, invalid DOM, or failed decode | Owning task |
| Network/local assets | Record requests during canonical load | Network export | No failed request or remote fallback; every required local asset has non-zero dimensions | `P2-T06` |
| Root route | Open canonical root directly and reload | HTTP/browser evidence | Same complete app loads on direct request and refresh | `P2-T03` |
| Internal anchors | Activate each enabled anchor | Target/scroll report | Unique target exists and remains visible; reduced motion respected | `P2-T16` |
| External placeholders | Inspect all configured external actions | Config/runtime report | No invented production URL; unresolved action is safe and explicit | `P2-T05`/`P2-T16` |
| Footer links | Compare footer links with config/content confidence | Link map | No unreadable destination is silently fabricated | `P2-T05`/`P2-T15` |

No multi-page application route is required by the reference. A routing library must not be introduced merely to satisfy this audit. Internal section navigation uses native anchors unless future authoritative evidence requires separate pages.

## Accessibility and Interaction Audit

| Concern | Required check | Pass condition | Pending IDs |
| --- | --- | --- | --- |
| Landmarks | Accessibility-tree inspection | Banner/nav/main/contentinfo present; sections labelled where required | P-035 |
| Heading structure | Outline inspection | One page-level heading; hierarchy follows semantics rather than visual size | P-035 |
| Navigation | Keyboard and target check | Native links, unique targets, logical order, visible focus | P-010, P-018 |
| CTA destinations | Config and activation audit | Repeated Order Now actions share one centralized unresolved destination | P-009 |
| FAQ | Keyboard and state audit | Three answers visible in baseline; native disclosure state exposed; multi-open provisional | P-014, P-015 |
| Testimonial | Control/state audit | Arrows visible, labelled, and disabled with one confirmed testimonial; no autoplay | P-016, P-017, P-034 |
| Community/social | Label/destination audit | Branded purpose is not inferred beyond evidence; unresolved links remain centralized | P-011, P-012, P-034 |
| Images | Accessibility-tree/markup audit | Decorative images ignored; informative images have provisional role-based labels | P-026, P-030 |
| Rating | Accessible-name audit | Visual stars expose a textual equivalent | P-016, P-034 |
| Reduced motion | Forced media check | Scroll/transition behavior becomes immediate without functional loss | P-010, P-017 |
| Focus visibility | Distinct-control screenshots | Focus indication remains visible against every used surface | P-023 |

## Manifest and Content Completeness Audit

| Register | Expected | Audit method | No-pass conditions |
| --- | ---: | --- | --- |
| Measurements | 93 | Join stable ID to section/component owner, DOM selector, and comparison evidence | Missing owner, duplicate owner without rationale, or unmapped rendered element |
| Content | 66 | Join `C-###` to config field, rendered owner, confidence, and pending IDs | Silent omission, invented copy, or upgraded confidence |
| Manifest | 56 | Join key to resolver/CSS owner, quality, rendered owner, and replacement policy | Ad hoc path, missing visual, broken source, or unreported non-viable asset |
| Screenshot-derived | 38 | Validate crop source, semantic filename, dimensions, format, and temporary status | Out-of-bounds crop, random name, or production-cleared claim under `P-008` |
| CSS-native | 18 | Validate component/token owner and measured display region | Raster replacement without evidence or missing token ownership |
| Products | 11 | Join stable product position to data and DOM tile | Any count other than 11 or layout other than measured `4–3–4` |
| Pending | 35 | Validate every referenced ID and status against `docs/pending.md` | Silent resolution, invalid ID, or loss of `P-028` Deferred state |

## Overflow and Clipping Audit

- At 1440 pixels, record `documentElement.clientWidth`, `documentElement.scrollWidth`, and every section's scroll/paint bounds.
- Require page-level width equality. Intentional clipping is allowed only inside the owning section and must correspond to a measured crop/overlap contract.
- Inspect hero, about edge CTA/badge, products edge ingredients, testimonial fragments, feature composition, FAQ pill/baker, and footer pattern independently.
- Reject `overflow-x: hidden` on the page root when it merely conceals a layout defect. Section-local clipping may be accepted only with evidence ownership.
- Record accidental focus clipping, hidden essential content, and off-canvas interactive controls as critical defects.
- Phase 2 validates 1440 only; Phase 3 independently audits 1280, 1024, 768, 390, and 320 using the responsive matrix.

## Blocker and Recovery Matrix

| Condition | Classification | Phase 2 behavior | Recovery / handoff |
| --- | --- | --- | --- |
| Missing font originals | Fidelity dependency | Use replaceable metric-aware tokens; record typography/wrap deltas | Carry `P-001`–`P-003` to Phase 3/4 |
| Missing clean photos/logos/illustrations | Fidelity dependency | Use only authorized temporary/layout treatment; never claim production readiness | Carry `P-004`–`P-008` with affected asset keys |
| Non-viable asset crop | Fidelity blocker for affected visual | Keep explicit blocker or use approved replacement; no fake fidelity pass | `P-004`, `P-007`, `P-008`, `P-012`, `P-034` as applicable |
| Unknown external URL | Integration dependency | Centralize safe placeholder/inert behavior; do not invent destination | `P-009`, `P-011`, `P-012`, `P-027` |
| Unclear copy | Content dependency | Render best-evidence centralized copy with confidence retained | `P-013`, `P-015`, `P-024`, `P-031`, `P-035` |
| Undefined pixel exception threshold | Final acceptance blocker, not structural blocker | Record all measurable deltas; close none by unstated threshold | `P-022`, Phase 4 owner sign-off |
| Unknown browser environment | Reproducibility dependency | Pin and record current stable Chromium baseline | `P-021` |
| Runtime/build failure | Critical implementation blocker | Stop capture and handoff | Reopen foundation/owning task |
| Missing section/control or wrong product count | Critical structural blocker | Reject Phase 2 completion | Reopen owning structural/content task |
| Accessibility or horizontal-overflow defect | Critical structural blocker | Reject Phase 2 completion | Reopen owning interaction/section task |
| Open noncritical visual mismatch with evidence | Expected Phase 2 backlog | Permit `Pass with fidelity backlog` | Order for Phase 3 correction |
| Mobile behavior uncertainty | Phase 3 decision | Preserve semantic ownership; do not guess final layout in Phase 2 | `P-018`–`P-020` and responsive matrix |

## Phase 2 Completion Boundary

Phase 2 is complete only when the full desktop structure exists, all eleven sections and major controls are present, exact record ownership is complete, the app builds and runs without material errors, the canonical 1440 state is accessible and overflow-safe, a valid first render has been compared against the source, and every remaining material mismatch is recorded in the visual-delta ledger.

Phase 2 completion permits open high/medium/low visual deltas only when each has evidence, severity, owner, pending references, and a correction path. A high delta may remain only as an explicit Phase 3 backlog item or owner/source blocker; it cannot be described as compliant. Critical defects in structure, runtime, accessibility, capture validity, record ownership, product count, or unrecorded material mismatches block completion.

Phase 2 does not certify final pixel compliance, production asset licensing, final URLs/copy, owner-approved tolerances, complete responsive behavior, deployment readiness, analytics, or Phase 4 release acceptance.

## Phase 3 Handoff Matrix

| Handoff item | Required content | Phase 3 use |
| --- | --- | --- |
| Accepted baseline | `i01` full/section renders and capture manifest | Reproduce before corrections |
| Comparison evidence | Overlays, absolute diffs, edge diffs, measurements | Locate and quantify visual drift |
| Delta backlog | All open material records across 17 categories | Order fidelity iterations |
| Geometry map | 93 owner mappings and observed coordinates | Preserve measured desktop structure |
| Content map | 66 owner/confidence mappings | Refine metrics without inventing copy |
| Asset map | 56 owner/quality/replacement mappings | Replace temporary or blocked visuals safely |
| Layer map | `L0`–`L7` and `O-001`–`O-009` evidence | Prevent overlap regressions |
| Pending map | `P-001`–`P-035` status and affected deltas | Separate owner blockers from implementation work |
| Responsive matrix | 11 sections × 6 widths | Derive tablet/mobile layouts independently |
| Regression map | Section/category scopes for every correction | Recheck connected geometry and typography |
| Environment runbook | Exact commands and capture settings | Keep evidence deterministic |

## Assumptions

- Phase 2 uses a single-page root with native section anchors because no separate route is supported by the reference.
- The canonical validation browser is a pinned stable Chromium at device scale 1 until `P-021` resolves.
- All three FAQ answers remain visible in the canonical 1440 capture; provisional multi-open behavior remains under `P-014`.
- Both testimonial arrows remain visible and disabled while only one testimonial is confirmed under `P-016`/`P-017`.
- Unresolved external destinations use centralized safe placeholders or inert behavior and are never represented as production-ready.
- Phase 2 validates desktop structure at 1440; Phase 3 owns independent responsive refinement at the other five reference widths.
- Open fidelity deltas are acceptable at handoff only when they are completely recorded and do not conceal a critical structural defect.

## Dependencies

- Lead synthesis of all six Phase 2 workstreams and reconciliation of any task-ID, filename, component, measurement, content, asset, or pending-ID conflict.
- Foundation/tooling decisions for exact commands, project paths, and evidence storage.
- Section workstream for component-level owners and implementation ordering.
- Asset workstream for extraction actions and quality blockers.
- Content/interaction workstream for record ownership and control defaults.
- Desktop-validation workstream for concrete capture/comparison commands and ledger population procedure.

## Conflicts Requiring Lead Reconciliation

1. The workstream task boundaries must remain exactly `P2-T01`–`P2-T21`; if another workstream proposes extra top-level task IDs, fold them into the nearest stage rather than changing the minimum sequence without lead approval.
2. Geometry records are described as 93 unique records in the validated Phase 1 authority and Phase 2 ledger. Any differing count from a generated mapping must be treated as an audit failure, not normalized silently.
3. Component architecture contains one stale prose reference to a 12-tile products grid, but lead reconciliation and measured geometry require exactly 11 tiles in `4–3–4`; measured evidence governs everywhere.
4. Asset `referenceDisplay` rectangles may differ from geometry records because they describe extraction/display contracts. Geometry controls rendered placement; manifest data controls identity, crop, format, and replacement.
5. Inferred shared-peach section boundaries at `5145`, `5790`, and `6600` are semantic ownership guides. Child measurement rectangles are stronger pixel anchors; the FAQ pill remains FAQ-owned with its measured 41-pixel upward overlap.

## Proposed Task Count and Pending Coverage

- Proposed top-level Phase 2 sequence: 21 tasks total.
- This workstream owns two tasks: `P2-T20` and `P2-T21`.
- Pending IDs referenced: `P-001`–`P-035`; no new pending ID is proposed and no status is resolved.

## Acceptance Evidence Summary

This workstream is decision-complete when the lead can use it to prove, requirement by requirement, that Phase 2 has: a working structural frontend; all authority records mapped; exactly eleven measured product tiles; safe anchors and interactions; clean runtime/build/console state; valid accessibility structure; no accidental 1440 overflow; a deterministic first render; complete 17-category comparison coverage; a populated delta ledger; preserved pending decisions; and a reproducible Phase 3 handoff without claiming final Phase 4 pixel acceptance.
