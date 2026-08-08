# Phase 3 Visual Validation and Phase 4 Handoff Workstream

## Workstream Contract

This planning-only workstream defines `P3-T01`–`P3-T03`, `P3-T17`, and `P3-T24`–`P3-T27`. It does not claim that Phase 2 or Phase 3 implementation, runtime, captures, comparisons, or visual-delta records exist. The current repository contains planning authorities only: no package files, application source, extracted assets, Phase 2 execution ledger, browser manifest, render, overlay, diff, measurement report, runtime report, or responsive evidence is present.

The future execution contract is:

**Reference → Implement → Render → Compare → Record delta → Correct → Repeat**

The source-truth desktop comparison at `1440` is distinct from derived responsive acceptance at `1280`, `1024`, `768`, `390`, and `320`. Phase 3 produces a near-final, evidence-backed implementation and Phase 4 entry package; it does not grant final production, legal, integration, browser-matrix, tolerance, or owner-exception sign-off.

## Authorities and Verified Current Evidence

| Authority | Verified planning evidence | Current execution evidence |
| --- | --- | --- |
| Reference | `Webpage.png`, 1440 × 7820, SHA-256 `3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd` | Original image exists; no implementation render exists |
| Geometry | 93 authoritative measurement-table records | No selector map, observed-coordinate report, or pass/fail run exists |
| Content | 66 records with confidence and ownership rules | No application content/config or rendered-content audit exists |
| Assets | 56 records: 38 screenshot-derived and 18 CSS-native; quality 27 clean, 23 usable-temporary, 3 layout-only, 3 not-viable | No extracted files, asset registry, decode report, or rendered-asset audit exists |
| Sections | 11 canonical sections in fixed order | No DOM or section-bound capture exists |
| Products | Exactly 11 products in measured desktop `4–3–4` | No rendered product proof exists |
| Pending | `P-001`–`P-035`; 34 Open and `P-028` Deferred | No owner resolution evidence exists |
| Delta system | 17 canonical categories and blank `V-###` schema | No implementation delta may be claimed, normalized, or closed yet |
| Responsive | Six required widths: 1440, 1280, 1024, 768, 390, 320 | No responsive implementation or captures exist |
| Phase 2 | Decision-complete planning authority with 21 tasks | Entry gate fails today because all Phase 2 execution artifacts are absent |

## Inventory Ownership Contract

Phase 3 validation must join—not merely count—every authority record to implementation and evidence:

| Inventory | Required future join | Completeness rule |
| --- | --- | --- |
| 93 measurements | Measurement ID → section → component/selector → expected rectangle/state → observed value → delta IDs → evidence paths → current result | Every authoritative table record appears exactly once as a primary validation owner; cross-effects may have additional references. `M-ANNOUNCEMENT-020` is not promoted to a 94th table record. |
| 66 content records | Content ID → config/data field → rendered owner → confidence → viewport presence → wrap evidence → pending IDs | No omission, invented copy, confidence promotion, or undocumented responsive suppression. |
| 56 asset records | Manifest key → resolver/CSS owner → source class → quality → display owner → six-width treatment → decode/crop evidence → replacement state | Preserve the 38/18 source split and 27/23/3/3 quality split. `layout-only` and `not-viable` never receive fidelity-complete status. |
| 35 pending items | Pending ID → affected tasks/deltas → current status → blocker/placeholder/deferred classification → required authority | No silent resolution; `P-028` remains Deferred unless authoritative scope changes. |
| 17 categories | Category → applicable scopes/viewports → evidence method → open/closed delta records → regression scope | Aggregate similarity cannot satisfy or close any category. |

The 17 required categories are `page-height`, `section-boundary`, `position`, `size`, `typography`, `wrap`, `spacing`, `crop`, `scale`, `color`, `border`, `radius`, `shadow`, `decoration`, `layering`, `interaction-state`, and `responsive-overflow`.

## Deterministic Six-Viewport Capture Contract

### Shared environment manifest

Every accepted capture run must record:

- Git commit or immutable worktree fingerprint and a dirty-worktree manifest.
- Reference path, dimensions, and checksum.
- Exact build and serve commands, base URL, route, and server process identity.
- OS, architecture, browser executable, exact browser version, headed/headless mode, GPU policy, device scale, zoom, color profile when knowable, and screenshot tool version.
- Viewport width, full-page height policy, scrollbar policy, locale `en-IN`, time zone `Asia/Kolkata`, light color scheme, reduced-motion setting, network policy, and cache state.
- Font readiness, computed font families/weights for registered roles, image decode readiness, final document dimensions, interaction state, and console/network status.
- FAQ state, testimonial state, navigation state, hover/focus state, and any width-specific menu state.
- Start/end timestamps, iteration ID, command exit codes, and artifact checksums.

`P-021` makes the pinned environment an explicit assumption rather than proof of the source browser. `P-022` prohibits an implicit geometry, color, typography, rasterization, or similarity tolerance.

### Width-specific capture states

| Width | Acceptance role | Required baseline state | Required evidence |
| ---: | --- | --- | --- |
| 1440 | Source-truth desktop | Nav closed; three FAQ answers visible; one confirmed testimonial; arrows visible and disabled; no hover/focus | Full page, all 11 sections, hard-boundary crops, all 93 measurements, all 17 applicable categories, `4–3–4` proof |
| 1280 | Derived compact desktop | Responsive state declared from matrix; no hidden essential content | Full page, all 11 sections, overflow report, responsive finding matrix, interaction samples |
| 1024 | Derived compact desktop/tablet | Responsive state declared; collage/product transformations documented | Same responsive set plus transformation evidence for purpose/products/feature/FAQ |
| 768 | Derived tablet | Responsive state declared; navigation and controls keyboard/touch valid | Same responsive set plus menu, focus, FAQ, and CTA state evidence |
| 390 | Primary derived mobile | Compact navigation; canonical content order; all 11 products represented | Same responsive set plus narrow collage, image focal-point, footer, and tap-target evidence |
| 320 | Narrow-mobile stress | Compact navigation; no essential clipping or accidental page-wide concealment | Same responsive set plus scroll-width proof, longest-copy/wrap proof, and decoration-clipping audit |

The five non-reference widths are not compared pixel-for-pixel against `Webpage.png`. They are evaluated independently against the responsive matrix, canonical DOM, preserved content hierarchy, asset focal points, accessibility requirements, and explicit assumptions under `P-018`–`P-020`.

### Capture readiness gate

A future capture is invalid and cannot open, verify, close, or regress a delta unless all of the following pass:

1. Build and local serving complete with recorded commands and no unresolved runtime error.
2. The exact reference checksum matches.
3. Viewport width and device scale match the run manifest; no post-capture resize occurs.
4. `document.fonts.ready` resolves and computed family/weight evidence is recorded.
5. Every visible image is complete, decoded, local, and has non-zero natural dimensions.
6. The document height and key section bounds remain stable across at least two animation frames after readiness.
7. Animation, autoplay, blinking, parallax, transition drift, and cursor/selection contamination are disabled for baseline evidence.
8. Scroll starts at `(0, 0)` for full-page evidence; section crops use declared canonical bounds.
9. State matches the width contract; dedicated hover/focus/open/closed evidence uses a separately named state.
10. Console, network, route, and asset checks are captured; a failed request or remote fallback invalidates fidelity evidence.
11. Lossless PNG artifacts, JSON measurements, logs, and the manifest are immutable and checksummed.
12. `clientWidth`, `scrollWidth`, document height, section paint/scroll bounds, and fixed/sticky/off-canvas elements are recorded.

## Evidence Layout and Naming

Future implementation should store immutable evidence in an agreed repository-relative artifact root such as `artifacts/phase-3/iNN/`; the lead may reconcile the exact root with Phase 2 execution conventions before `i01`. Never overwrite an iteration.

| Evidence | Pattern |
| --- | --- |
| Run manifest | `capture-manifest-<width>-iNN.json` |
| Full render | `render-<width>-full-iNN.png` |
| Section render | `render-<width>-<section>-iNN.png` |
| State render | `render-<width>-<section>-<state>-iNN.png` |
| Desktop reference crop | `reference-1440-<section>.png` |
| Desktop overlay | `overlay-1440-<scope>-iNN.png` |
| Desktop absolute diff | `diff-1440-<scope>-iNN.png` |
| Desktop edge diff | `edge-diff-1440-<scope>-iNN.png` |
| Desktop heatmap | `heatmap-1440-<scope>-iNN.png` |
| Measurement report | `measurements-<width>-<scope>-iNN.json` |
| Inventory coverage | `coverage-<inventory>-iNN.json` |
| Runtime report | `runtime-<width>-iNN.json` |
| Overflow report | `overflow-<width>-iNN.json` |
| Accessibility report | `accessibility-<width>-iNN.json` |
| Responsive findings | `responsive-findings-<width>-iNN.md` |
| Evidence index | `evidence-index-iNN.json` |

Only the 1440 source-truth run receives reference overlays and pixel diffs. Width-specific section crops and measurements remain mandatory at all widths.

## Visual-Delta Normalization and Closure

### Canonical Phase 3 record

Each `V-###` record must retain the Phase 1 schema and add or explicitly encode: date/time, related content IDs, related asset keys, signed coordinate/size delta where measurable, before evidence, after evidence, regression result, and exception authority. Stable IDs are never reused or renumbered.

Permitted Phase 3 meanings are:

- `Open`: fresh evidence proves a mismatch or responsive defect.
- `In Progress`: a named owner is applying a specific correction.
- `Corrected`: a fresh later iteration proves the correction and required regressions; maps to the authoritative ledger's `verified` state.
- `Regression`: a previously corrected item fails fresh evidence; maps to `regressed`.
- `Blocked`: a named pending/source/runtime dependency prevents correction or verification.
- `Awaiting Approval`: evidence exists but owner action is required; it is not a pass.
- `Accepted Exception`: named owner, date, rationale, explicit scope, pending/decision reference, and fresh evidence are recorded.

If the implementation ledger retains lowercase Phase 1 states, the evidence index must define the lossless mapping; files must not carry ambiguous mixed meanings.

### Normalization rules

1. Audit each incoming record for stable ID, viewport, section, one canonical category, evidence class, expected and observed states, explicit tolerance text, severity, cause, correction, owner, pending IDs, and resolvable evidence paths.
2. Split records when independently correctable causes are combined. Merge only true duplicates with identical cause/scope, preserving all historical evidence links.
3. A shared token defect may own multiple locations only when every affected measurement/content/asset ID and regression scope is enumerated.
4. Missing evidence never becomes “no delta”; it becomes an evidence gap and blocks the affected criterion.
5. `P-022 unresolved` is a statement of no authorized tolerance, never a passing tolerance.
6. Aggregate scores, heatmap area, or “visually similar” may prioritize review but cannot lower severity, close a category, or replace local proof.
7. Phase 3 may mark a record Corrected only after a new valid render measures the result, captures paired evidence, and passes connected regressions.
8. Anti-aliasing may be classified as noise only when geometry, wrapping, color role, and occupied bounds remain stable and environment evidence under `P-021` isolates rasterization as the cause.
9. An accepted exception cannot be inferred from planning language or an unresolved pending item; explicit owner authority is required.
10. Any later browser, font, image master, scrollbar, device-scale, capture-tool, or baseline-state change invalidates affected closure evidence and triggers regression.

## Regression Contract

Every correction batch must identify its blast radius before editing and capture fresh evidence afterward:

| Change type | Mandatory regression scope |
| --- | --- |
| Page or section boundary | Full 1440 page, owning and adjacent sections, all downstream hard transitions, total height, all six overflow reports |
| Container/position/size | Owning section, overlapping neighbors, linked measurements, 1440 full page, affected responsive widths |
| Font file/family/weight/token | All 66 content records affected by the role, wraps, CTA dimensions, section heights, all six widths |
| Content string | Owning content ID at all six widths, wrap, section height, accessibility name, linked CTA/control states |
| Asset source/crop/object position | Manifest key at source and display scale, owning/overlap sections, focal point at all six widths, decode/network audit |
| Global color/radius/shadow token | Every consumer, representative magnified crops, full-page surface continuity, contrast/focus states |
| Layering/clipping/decoration | L0–L7 owner, overlap crops, focus clipping, all widths where repositioned/clipped/hidden |
| Breakpoint/layout rule | Both sides of breakpoint, all narrower/wider governed widths, content order, overflow, interaction, asset focal points |
| Interaction state | Baseline state plus keyboard, pointer, focus-visible, disabled, expanded/collapsed, reduced-motion evidence at affected widths |
| Browser/capture environment | Re-baseline all environment-sensitive evidence; prior typography/color/shadow/noise closure does not carry forward |

## Ordered Phase 3 Tasks

### P3-T01 — Audit Phase 2 Entry Evidence and Repository State

- **Task ID:** `P3-T01`
- **Name:** Audit Phase 2 Entry Evidence and Repository State
- **Purpose:** Establish whether Phase 3 can reproduce a real Phase 2 baseline or must stop at an unmet entry gate.
- **Inputs:** `Webpage.png`; Git status; all Phase 1/2 authorities; expected Phase 2 package, source, asset, execution-ledger, render, comparison, runtime, accessibility, and handoff artifacts.
- **Preconditions:** Repository is readable; user work is preserved; no assumption that planning completion equals implementation completion.
- **Exact actions:** Verify reference dimensions/checksum; inventory current files; inspect Git status; test for package/source/public/runtime artifacts without creating them; verify expected Phase 2 commands/evidence paths if present; classify every expected artifact as present-valid, present-incomplete, present-contradictory, or missing; compare counts and invariants; record blockers and the exact Phase 2 owner/task that must recover each gap.
- **Files/directories affected during future execution:** Future Phase 3 execution ledger and preflight report only; no implementation mutation during this audit.
- **Outputs:** Signed entry-evidence matrix; repository fingerprint; source-authority checksums; blocker/recovery list; explicit go/no-go result.
- **Validation commands or procedures:** `git status --short`; file inventory; checksum/dimension verification; package/source/artifact presence checks; path-resolution and manifest-schema checks; requirement-by-requirement comparison with `P2-T20`/`P2-T21` outputs.
- **Visual evidence required:** Existing accepted Phase 2 `i01` full/section renders and comparison artifacts if Phase 2 claims completion; their absence is recorded as missing evidence, not a visual pass.
- **Dependencies:** None inside Phase 3; successful execution depends on completed Phase 2 implementation and handoff.
- **Related measurement IDs:** All 93, for coverage-count and handoff-presence audit.
- **Related content IDs:** All 66.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-001`–`P-035`.
- **Related visual-delta IDs/categories:** All existing/future `V-###`; all 17 categories.
- **Responsive viewports affected:** 1440, 1280, 1024, 768, 390, 320 as entry-package coverage; only 1440 is expected from Phase 2.
- **Failure/recovery behavior:** Stop Phase 3 correction/capture when structural implementation, reproducible 1440 baseline, runtime validity, or delta ownership is absent. Return gaps to the precise Phase 2 task; never fabricate baseline evidence.
- **Regression requirements:** None before entry acceptance; re-run the complete audit after any recovered Phase 2 artifact.
- **Completion criteria:** Every expected artifact has a supported classification, the 93/66/56/35/17 inventories reconcile, critical invariants reconcile, and a reproducible Phase 2 baseline is either proven or explicitly rejected.

### P3-T02 — Reproduce and Verify the Deterministic Baseline

- **Task ID:** `P3-T02`
- **Name:** Reproduce and Verify the Deterministic Baseline
- **Purpose:** Prove the accepted Phase 2 desktop state can be regenerated before Phase 3 changes begin.
- **Inputs:** Passing `P3-T01`; Phase 2 environment runbook, implementation, accepted `i01`, evidence index, and capture contract.
- **Preconditions:** Build/runtime are available; browser and screenshot tooling are pinned; reference checksum matches; Phase 2 baseline artifacts are immutable.
- **Exact actions:** Execute documented clean build/serve flow; record exact environment; wait for fonts/images/layout; render a fresh 1440 reproduction iteration; regenerate full/section captures, measurements, overlays/diffs, runtime/console/network/overflow reports; compare artifact dimensions, hard transitions, state, and inventory coverage to the Phase 2 accepted baseline; explain every discrepancy.
- **Files/directories affected during future execution:** New immutable Phase 3 evidence iteration, run manifest, reproduction report, and evidence index; no overwrite of Phase 2 artifacts.
- **Outputs:** Reproduction manifest; fresh 1440 full/section evidence; baseline-consistency report; explicit accepted/rejected baseline state.
- **Validation commands or procedures:** Documented build/serve/capture commands; checksum comparisons; capture-readiness assertions; DOM measurement script; console/network audit; source-aligned overlay and diff generation.
- **Visual evidence required:** 1440 full page; all 11 sections; hard-transition crops at y=60, 1176, 1709, 3650, 3711, 7414, 7752; `4–3–4` product crop; three-open-FAQ crop; disabled testimonial controls; paired Phase 2/Phase 3 reproduction evidence.
- **Dependencies:** `P3-T01`; all failed entry requirements recovered.
- **Related measurement IDs:** All 93, with mandatory hard-boundary and dominant-composition checks.
- **Related content IDs:** All 66 for presence/state consistency.
- **Related asset keys:** All 56 for resolver/decode/display consistency.
- **Related pending IDs:** `P-001`–`P-035`, especially `P-021`, `P-022`, `P-029`.
- **Related visual-delta IDs/categories:** Existing Phase 2 `V-###`; all 17 categories.
- **Responsive viewports affected:** 1440 only; other widths remain future responsive evidence.
- **Failure/recovery behavior:** Reject the baseline if readiness fails, evidence paths break, implementation differs unexplainedly, or the environment cannot reproduce state. Recover the environment/runtime/Phase 2 task and rerun; never normalize drift as the new reference.
- **Regression requirements:** Reproduce twice when timing/layout stability is suspect; compare consecutive outputs and dimensions before acceptance.
- **Completion criteria:** A fresh valid 1440 iteration reproduces the implementation baseline, all differences from Phase 2 evidence are explained, and Phase 3 begins from an indexed immutable state.

### P3-T03 — Normalize and Prioritize the Visual-Delta Ledger

- **Task ID:** `P3-T03`
- **Name:** Normalize and Prioritize the Visual-Delta Ledger
- **Purpose:** Convert incoming evidence and gaps into a complete, stable, correction-ready Phase 3 backlog.
- **Inputs:** Passing `P3-T02`; authoritative ledger schema; Phase 2 records/evidence; all inventory joins; pending ledger.
- **Preconditions:** Baseline is valid; evidence paths resolve; no record is treated as closed from aggregate similarity.
- **Exact actions:** Audit and normalize every incoming `V-###`; preserve IDs/history; create records for every material unrecorded mismatch and evidence gap; assign category, severity, owner, IDs/keys, pending references, expected/observed state, signed deltas, cause/correction, and regression scope; distinguish implementation-correctable, owner/source-blocked, awaiting approval, and invalid-evidence records; order by capture validity, global height/boundaries, dominant geometry, typography/wrap, crop/scale, local spacing, surfaces, decoration, and noise.
- **Files/directories affected during future execution:** Authoritative visual-delta ledger, Phase 3 execution ledger, normalized backlog report, coverage reports, evidence index.
- **Outputs:** Stable normalized `V-###` backlog; inventory-to-delta joins; severity/owner queue; explicit blocked/approval matrix.
- **Validation commands or procedures:** Schema validation; duplicate/orphan/path audit; 93/66/56/35/17 coverage joins; category and severity audit; missing-evidence search; lead review of every critical/high record.
- **Visual evidence required:** Reference/render/overlay/diff/measurement paths for every material desktop mismatch; evidence-gap records where artifacts do not exist.
- **Dependencies:** `P3-T02`.
- **Related measurement IDs:** All 93.
- **Related content IDs:** All 66.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-001`–`P-035`.
- **Related visual-delta IDs/categories:** All incoming/new `V-###`; all 17 categories.
- **Responsive viewports affected:** 1440 at initialization; later responsive records use 1280, 1024, 768, 390, and 320 without desktop-reference pixel claims.
- **Failure/recovery behavior:** Reject malformed, unowned, unsupported, duplicate, or broken-path records for correction. Preserve history, repair the record from source evidence, and rerun coverage; never delete a valid historical delta to improve counts.
- **Regression requirements:** Re-run normalization after any new inventory, pending decision, baseline, or evidence convention.
- **Completion criteria:** Every material baseline mismatch or evidence gap has one stable owner and actionable record; all 17 categories and all inventories are auditable; no implicit tolerance or aggregate pass remains.

### P3-T17 — Regress and Close the 1440 Desktop Fidelity Baseline

- **Task ID:** `P3-T17`
- **Name:** Regress and Close the 1440 Desktop Fidelity Baseline
- **Purpose:** Prove near-final source-truth desktop fidelity after `P3-T04`–`P3-T16` corrections.
- **Inputs:** Corrected implementation; valid environment; normalized ledger; outputs from desktop geometry, typography/surface, asset/decoration, and interaction workstreams.
- **Preconditions:** All correction tasks through `P3-T16` provide focused evidence; no critical runtime/capture defect remains; FAQ/testimonial baseline states are fixed.
- **Exact actions:** Capture a new 1440 full-page and all-section iteration; measure all 93 records; audit all 66 content records and 56 assets; regenerate source-aligned overlays, absolute/edge diffs, heatmaps, and category evidence; verify total height 7820 and hard transitions; verify all 11 sections, products `4–3–4`, FAQ and testimonial states; update each delta only from fresh evidence; run adjacent-section, full-page, interaction, runtime, and six-width smoke regressions for affected rules.
- **Files/directories affected during future execution:** New immutable evidence iteration, measurements, coverage reports, ledger records, regression report, and evidence index.
- **Outputs:** Near-final 1440 acceptance matrix; fresh evidence package; corrected/open/blocked/approval/exception delta disposition; regression results.
- **Validation commands or procedures:** Deterministic capture; DOM-coordinate extractor; image overlays/diffs; raw color samples; font/wrap audit; image crop/scale audit; console/network/overflow/accessibility checks; ledger schema/coverage validation.
- **Visual evidence required:** 1440 full render; 11 section renders; all hard-boundary crops; every CTA/control; exact product-grid proof; typography/wrap pairs; asset crop/scale pairs; magnified surface/effect crops; three open FAQs; disabled arrows; full and local overlays/diffs.
- **Dependencies:** `P3-T03`; `P3-T04`–`P3-T16` complete with focused evidence.
- **Related measurement IDs:** All 93.
- **Related content IDs:** All 66.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-001`–`P-035` as applicable; `P-022` remains explicit.
- **Related visual-delta IDs/categories:** Every desktop `V-###`; all 17 categories except responsive-only findings still receive overflow smoke evidence.
- **Responsive viewports affected:** Primary 1440 acceptance; 1280, 1024, 768, 390, 320 smoke regressions where shared changes may break responsive structure.
- **Failure/recovery behavior:** Reopen/regress the responsible delta and task for any fresh mismatch. Invalid capture returns to `P3-T02`; unrecorded mismatch returns to `P3-T03`; do not compensate downstream for upstream boundary errors.
- **Regression requirements:** Full page, owning/adjacent sections, linked IDs, baseline interactions, and all affected responsive widths must pass after each correction batch.
- **Completion criteria:** Desktop evidence is valid and near-final; every measurement/category criterion is Corrected, Blocked, Awaiting Approval, or explicitly owner-accepted; no critical defect or unrecorded material mismatch remains; unresolved `P-022` is not used as a pass.

### P3-T24 — Audit Multi-Viewport Assets, Decorations, and Overflow

- **Task ID:** `P3-T24`
- **Name:** Audit Multi-Viewport Assets, Decorations, and Overflow
- **Purpose:** Prove all visuals remain intentional and no width conceals layout failure or essential content.
- **Inputs:** Outputs from `P3-T09`, `P3-T10`, `P3-T18`–`P3-T23`; asset manifest; responsive matrix; section/layer contracts.
- **Preconditions:** All six widths render deterministically; asset resolver and responsive rules exist; width-specific assumptions are recorded.
- **Exact actions:** Audit every manifest key at source and display scale; verify decode, fit, crop, scale, focal point, transparency, contamination, quality, layer, and replacement state; record each key's six-width treatment; measure client/scroll widths and section paint bounds; inspect edge decorations, collages, products, feature, FAQ baker, and footer; reject page-root clipping used to hide defects; link any hidden decoration to `P-020` and any inferred collage transformation to `P-019`.
- **Files/directories affected during future execution:** Asset coverage report, six overflow reports, section findings, visual-delta records, evidence index.
- **Outputs:** 56-key × six-width treatment matrix; decode/crop/focal-point evidence; decoration disposition report; overflow and clipping results.
- **Validation commands or procedures:** Browser image/decode audit; computed-style/object-position report; source/display rectangle comparison; full-page width measurements; per-section paint/scroll bounds; keyboard focus-clipping check; screenshot review at all widths.
- **Visual evidence required:** Full-page and all-section images at six widths; paired asset crops for every material visual; 100%-source and intended-display evidence; edge-decoration crops; collage transformations; scroll-width proof.
- **Dependencies:** `P3-T17` and responsive tasks `P3-T18`–`P3-T23`; asset/decoration tasks `P3-T09`–`P3-T10`.
- **Related measurement IDs:** All asset-, decoration-, layering-, section-boundary-, position-, size-, crop-, and scale-linked records among the 93.
- **Related content IDs:** All 66 for essential-content clipping/presence context.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-004`–`P-008`, `P-018`–`P-020`, `P-023`, `P-026`, `P-030`, `P-033`, `P-034`.
- **Related visual-delta IDs/categories:** All relevant `V-###`; `crop`, `scale`, `decoration`, `layering`, `position`, `size`, `section-boundary`, `responsive-overflow`.
- **Responsive viewports affected:** 1440, 1280, 1024, 768, 390, 320.
- **Failure/recovery behavior:** Reopen the owning asset/layout task; do not hide essential content, alter unrelated geometry to disguise contamination, or declare layout-only/not-viable assets complete. Broken decode/runtime returns to the asset/foundation owner.
- **Regression requirements:** Every changed asset or responsive rule rechecks its owning and overlapping sections at all six widths plus keyboard focus visibility.
- **Completion criteria:** All 56 keys have valid six-width evidence and disposition; splits remain 38/18 and 27/23/3/3; no accidental horizontal overflow, essential clipping, broken asset, or unapproved hidden decoration remains.

### P3-T25 — Audit Multi-Viewport Runtime, Interaction, and Accessibility

- **Task ID:** `P3-T25`
- **Name:** Audit Multi-Viewport Runtime, Interaction, and Accessibility
- **Purpose:** Prove the near-final UI runs cleanly and remains operable and semantically sound at every acceptance width.
- **Inputs:** Outputs from `P3-T16`, `P3-T23`, and `P3-T24`; canonical architecture; content/config; pending-ledger assumptions.
- **Preconditions:** Six-width layouts exist; enabled controls and safe unresolved destinations are centralized; baseline visuals are stable.
- **Exact actions:** Build and serve cleanly; audit route/reload, anchors, console, network, local assets, and base path assumption; inspect landmarks/headings/accessibility tree; test keyboard order, focus-visible, disabled states, FAQ multi-open and individual closed states, mobile menu, CTA/link safety, reduced motion, touch targets, rating name, image alternatives, and focus clipping; capture baseline and dedicated states without altering 1440 source-truth state.
- **Files/directories affected during future execution:** Runtime, accessibility, interaction, state-screenshot, and regression reports; visual-delta records; evidence index.
- **Outputs:** Six-width runtime/accessibility matrix; control-state matrix; blocker list; clean/failed console/network evidence.
- **Validation commands or procedures:** Production build; documented local serve; direct route/reload; browser console/network export; keyboard-only walkthrough; accessibility-tree inspection; reduced-motion emulation; DOM target-size/focus-bounds checks; interaction state assertions.
- **Visual evidence required:** Focus samples on every surface family; open/closed FAQ states with three-open 1440 baseline preserved; disabled testimonial arrows; mobile navigation states; CTA/community/social placeholder states; reduced-motion and focus-clipping evidence.
- **Dependencies:** `P3-T17`, `P3-T23`, `P3-T24`.
- **Related measurement IDs:** All interaction/control/state-linked records among the 93.
- **Related content IDs:** All 66, especially navigation, CTA, FAQ, testimonial, community, social, and footer records.
- **Related asset keys:** All 56 for alt/decorative classification and decode checks.
- **Related pending IDs:** `P-009`–`P-018`, `P-021`–`P-023`, `P-026`–`P-030`, `P-032`, `P-034`, `P-035`.
- **Related visual-delta IDs/categories:** All state/runtime-related `V-###`; `interaction-state`, `responsive-overflow`, plus any visible position/size/typography/wrap/color/border/radius/shadow regression.
- **Responsive viewports affected:** 1440, 1280, 1024, 768, 390, 320.
- **Failure/recovery behavior:** Critical runtime, semantic, keyboard, lost-content, focus-clipping, or unsafe-link failure reopens the owning implementation task. Visible accessibility corrections open/refresh visual deltas; no accessibility fix silently bypasses fidelity review.
- **Regression requirements:** Re-run baseline state and all affected widths after control markup, labels, focus style, navigation, FAQ, or responsive interaction changes.
- **Completion criteria:** Build/runtime/console/network are clean; all supported controls are safe and accessible; all six widths pass keyboard, state, reduced-motion, and focus checks; unresolved product decisions remain pending rather than invented.

### P3-T26 — Capture Final Phase 3 Evidence and Audit Completion

- **Task ID:** `P3-T26`
- **Name:** Capture Final Phase 3 Evidence and Audit Completion
- **Purpose:** Produce the immutable requirement-by-requirement proof needed to claim Phase 3 near-final completion.
- **Inputs:** Passing task evidence through `P3-T25`; final candidate implementation; all authorities and ledgers.
- **Preconditions:** No known critical defect; all material issues have stable records; candidate environment is pinned and clean.
- **Exact actions:** Run one final immutable six-width capture set; generate 1440 overlays/diffs and all-width measurements/reports; checksum every artifact; build evidence index; audit 11 sections, six widths, 93/66/56/35/17 inventories, 11 products, FAQ/testimonial states, runtime, accessibility, overflow, assumptions, and delta dispositions; distinguish Corrected, Accepted Exception, Blocked, Deferred to Phase 4, and responsive approval-needed outcomes.
- **Files/directories affected during future execution:** Final Phase 3 evidence iteration, completion matrix, evidence index, final coverage/runtime/accessibility/overflow reports, updated delta/execution ledgers.
- **Outputs:** Immutable final evidence package; requirement completion matrix; open-item disposition; explicit Phase 3 pass/fail decision.
- **Validation commands or procedures:** Clean build/serve; deterministic capture at six widths; artifact checksum/path audit; schema and inventory joins; requirement matrix review; independent lead spot-check of reference-critical coordinates and state.
- **Visual evidence required:** Six full-page images; 66 section images (11 × 6); 1440 reference overlays/diffs; hard boundaries; product proof; typography/wrap; all material assets; interactions; responsive transformations; overflow/focus evidence.
- **Dependencies:** `P3-T17`, `P3-T24`, `P3-T25`; all other Phase 3 implementation tasks complete or explicitly blocked.
- **Related measurement IDs:** All 93.
- **Related content IDs:** All 66.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-001`–`P-035`.
- **Related visual-delta IDs/categories:** Every Phase 3 `V-###`; all 17 categories.
- **Responsive viewports affected:** 1440, 1280, 1024, 768, 390, 320.
- **Failure/recovery behavior:** Any missing, stale, contradictory, invalid, or indirect evidence fails the affected requirement and returns it to the owning task. Do not infer completion from green aggregate metrics or absence of reported defects.
- **Regression requirements:** Final evidence must be generated from one declared candidate; any candidate-changing correction invalidates affected final artifacts and requires a new iteration.
- **Completion criteria:** Every explicit Phase 3 requirement has direct current evidence; no critical defect/unrecorded material issue remains; near-final desktop and responsive acceptance are proven without claiming unresolved Phase 4 authority.

### P3-T27 — Package the Phase 4 Handoff

- **Task ID:** `P3-T27`
- **Name:** Package the Phase 4 Handoff
- **Purpose:** Give Phase 4 a reproducible near-final baseline, precise hardening backlog, and explicit final-sign-off boundaries.
- **Inputs:** Passing `P3-T26`; final evidence index; current implementation and authority ledgers; pending and delta dispositions.
- **Preconditions:** Phase 3 completion matrix is internally consistent; evidence paths resolve; no Phase 3-critical defect is hidden in handoff prose.
- **Exact actions:** Freeze/index final evidence; document exact build/serve/capture runbook; export ordered remaining backlog; map every remaining issue to owner, severity, IDs/keys, pending authority, evidence, correction/approval need, and regression scope; package desktop and responsive matrices; identify production font/asset/content/URL/licensing/deployment/tolerance/accessibility-label blockers; preserve `P-028` Deferred; state what Phase 4 must verify before release; explicitly deny final sign-off where authority is absent.
- **Files/directories affected during future execution:** Phase 4 handoff document/index selected by the lead, immutable evidence index, current ledgers; no Phase 4 implementation in this task.
- **Outputs:** Reproduction runbook; near-final baseline index; ordered hardening backlog; pending/blocker matrix; accepted-exception register; six-width regression map; release-sign-off checklist.
- **Validation commands or procedures:** Resolve every handoff path; reproduce a sampled capture from the runbook; reconcile all counts; verify each open issue has owner/action/evidence; audit wording for premature production, legal, tolerance, or final pixel-compliance claims.
- **Visual evidence required:** Final 1440 source-truth set; five derived responsive sets; representative open/blocked/exception evidence; runtime/accessibility/overflow proof; all artifact checksums.
- **Dependencies:** `P3-T26` passes.
- **Related measurement IDs:** All 93.
- **Related content IDs:** All 66.
- **Related asset keys:** All 56.
- **Related pending IDs:** `P-001`–`P-035`.
- **Related visual-delta IDs/categories:** Every Phase 3 `V-###`; all 17 categories.
- **Responsive viewports affected:** 1440, 1280, 1024, 768, 390, 320.
- **Failure/recovery behavior:** Broken path, irreproducible runbook, orphan issue, count drift, or premature sign-off reopens `P3-T26` or the owning task. Never relabel an unresolved source/owner dependency as Phase 3 completion evidence.
- **Regression requirements:** Handoff is regenerated whenever the candidate, evidence index, pending status, exception authority, or open-delta disposition changes.
- **Completion criteria:** Phase 4 can reproduce the final candidate and independently audit every requirement, remaining delta, assumption, blocker, and sign-off dependency without rediscovery.

## Requirement-by-Requirement Completion Matrix

The future `P3-T26` matrix must include one row per requirement with `Requirement ID`, authoritative source, expected state, evidence path(s), validation method, result, owner, blocking issue, pending IDs, delta IDs, last-checked iteration, and Phase 4 disposition. At minimum it must prove:

| Requirement group | Direct proof required | Phase 3 pass boundary |
| --- | --- | --- |
| Source integrity | Reference checksum/dimensions and immutable copy | Exact match |
| Desktop canvas | 1440 width, target 7820 height, origin alignment | Measured; any variance corrected or explicitly authorized, never implicit |
| Hard transitions | y=60, 1176, 1709, 3650, 3711, 7414, 7752 | Fresh coordinate evidence for each |
| Canonical structure | 11 sections in order and L0–L7 ownership | DOM/measurement/layer evidence passes |
| Geometry inventory | All 93 table records | Every row has current observed result and evidence |
| Content inventory | All 66 records | Presence, confidence, wrap, state, and six-width ownership pass |
| Asset inventory | All 56 records and 38/18, 27/23/3/3 splits | Every key has treatment/evidence; non-viable classes remain blocked/not complete |
| Product structure | Exactly 11; desktop `4–3–4`; responsive order preserved | Count/order/desktop rectangle evidence passes |
| Desktop state | Three FAQ answers visible; one testimonial; arrows visible/disabled | Dedicated baseline evidence passes |
| Visual categories | All 17 | Every applicable category has direct evidence and no unrecorded material issue |
| Responsive structure | 1280, 1024, 768, 390, 320 | Hierarchy, essential content, interaction, focal points, and overflow pass independently |
| Runtime/integration | Build, serve, route/reload, local assets, console/network | No material errors or failed required resources |
| Accessibility | Landmarks, heading order, keyboard, focus, states, names, reduced motion | No critical defect; visible changes have fidelity evidence |
| Pending authority | `P-001`–`P-035` statuses and impacts | No silent resolution; blockers/placeholder/deferred states explicit |
| Delta closure | Every `V-###` | Fresh-evidence disposition and regression result; no aggregate closure |
| Phase boundary | Phase 3 vs Phase 4 statement | Near-final only; final release/sign-off dependencies remain explicit |

## Phase 4 Handoff Package

Phase 4 must receive:

1. Exact implementation revision/worktree fingerprint and repository-state report.
2. Reproducible build, serve, capture, compare, and audit runbook.
3. Exact browser/tool/environment manifest under `P-021`.
4. Immutable final Phase 3 evidence index with checksums.
5. 1440 source-truth full/section renders, overlays, absolute/edge diffs, heatmaps, and measurement reports.
6. 1280, 1024, 768, 390, and 320 full/section renders and responsive findings.
7. Complete 93-measurement, 66-content, 56-asset, 35-pending, and 17-category coverage reports.
8. Runtime, console, network, route, asset-decode, overflow, accessibility, and interaction-state reports.
9. Stable visual-delta ledger with fresh Corrected/Regression/Blocked/Awaiting Approval/Accepted Exception evidence.
10. Ordered remaining hardening backlog with owner, severity, evidence, correction, dependency, and regression scope.
11. Production-replacement matrix for temporary/layout-only/not-viable assets and unresolved fonts.
12. External destination/content/legal/accessibility-label/deployment/browser-support/licensing decision matrix.
13. Owner-approved exception and tolerance register; if `P-022` remains unresolved, no numerical acceptance is implied.
14. Six-width regression map and breakpoint-assumption approvals under `P-018`–`P-020`.
15. Explicit list of Phase 4 final gates: production assets/licensing, final copy/URLs, deployment/base path, browser matrix, numerical tolerance/exception authority, performance, final accessibility review, and release sign-off.

Phase 4 must not inherit “visually similar,” aggregate similarity, stale evidence, unresolved tolerance, temporary-asset production clearance, or Phase 3 near-final status as final acceptance.

## Assumptions

- A pinned stable Chromium at device scale 1 remains the reversible capture baseline under `P-021` until owner evidence supplies the source environment.
- Phase 2 must eventually provide a valid deterministic 1440 baseline; it does not exist in the current repository.
- Iteration numbering continues from the last valid Phase 2 evidence when available; otherwise the lead defines a non-colliding Phase 3 sequence.
- Artifact root naming is reconciled with actual Phase 2 execution conventions before captures begin.
- The 1440 state uses three independently open FAQ disclosures and one confirmed testimonial with visible disabled controls.
- The five smaller widths are derived designs governed by the responsive matrix, not unseen pixel references.
- Owner/source-blocked fidelity may remain explicitly blocked at Phase 3 completion when implementation cannot resolve it, but no blocked visual is described as compliant.

## Dependencies

- Complete Phase 2 implementation, runtime audit, deterministic baseline, populated delta ledger, and reproducible handoff.
- Desktop, typography/surface, responsive, asset/decoration, and interaction/accessibility Phase 3 workstreams.
- Pinned browser/capture tooling and stable local runtime.
- Authoritative owner decisions where an issue cannot be corrected from the screenshot or planning authorities.
- Lead reconciliation of evidence root, status vocabulary, task dependencies, and any cross-workstream overlap.

## Conflicts for Lead Reconciliation

1. Phase 2 execution artifacts are currently absent, so `P3-T01` is a failing future entry gate rather than current completion evidence.
2. The Phase 1 ledger uses lowercase statuses (`verified`, `regressed`, `accepted-exception`) while the requested Phase 3 reporting language uses title-case outcomes (`Corrected`, `Regression`, `Accepted Exception`). The lead must select one canonical stored vocabulary or publish the lossless mapping defined here.
3. The exact future artifact root and first Phase 3 iteration number depend on actual Phase 2 execution conventions; no current file can resolve them.
4. `P-022` leaves numerical pass thresholds unresolved. Phase 3 may correct measured differences and document explicit owner exceptions, but cannot infer a universal pixel/color/similarity tolerance.
5. The unknown source rendering environment under `P-021` prevents unqualified anti-aliasing equivalence; environment-sensitive differences require measured geometry and explicit rasterization evidence.
6. Responsive widths have no visual source image. Their acceptance must remain separate from 1440 source-truth comparison and must preserve reversible assumptions under `P-018`–`P-020`.

## Blockers

- **Current hard entry blocker:** No Phase 2 implementation, package/runtime state, extracted assets, execution ledger, deterministic `i01`, comparison evidence, populated deltas, or Phase 3 execution handoff exists.
- **Future final-sign-off blocker:** `P-022` provides no authorized numerical tolerance or exception policy.
- **Potential evidence blocker:** Missing clean fonts/assets and unreadable copy can block affected fidelity records under their existing pending IDs.
- **Potential integration blocker:** Final URLs, deployment/base path, browser floor, production asset rights, and approved accessibility labels remain unresolved.
- These conditions do not block writing this plan; they block future execution or final Phase 4 sign-off at the scopes stated.

## Acceptance Evidence for Lead Validation

This workstream is decision-complete when the lead confirms:

- Eight owned tasks are defined: `P3-T01`, `P3-T02`, `P3-T03`, `P3-T17`, `P3-T24`, `P3-T25`, `P3-T26`, `P3-T27`.
- Every task includes all mandated task fields, dependencies, failure/recovery, regression, and completion criteria.
- Six deterministic viewports are independently covered.
- All 93 measurements, 66 content records, 56 assets, 35 pending IDs, and 17 categories have explicit audit ownership.
- Desktop reference comparison is distinct from derived responsive acceptance.
- Every delta closure requires a fresh valid iteration and direct category evidence.
- Aggregate similarity and “visually similar” are diagnostic only and cannot pass any requirement.
- `P-021` assumptions and unresolved `P-022` tolerance remain explicit.
- Runtime, network, console, route, overflow, accessibility, interactions, inventory joins, and evidence paths are audited.
- Phase 3 near-final completion remains distinct from Phase 4 production/release sign-off.
- Current missing Phase 2 artifacts are recorded as a future entry blocker rather than misrepresented as current evidence.

## Subagent Return Summary

- **Exclusive file changed:** `docs/phase-3-workstreams/visual-validation-and-handoff.md`.
- **Proposed task count:** 8.
- **Inputs inspected:** `Webpage.png`, Git status, all listed Phase 1/2 planning authorities and workstreams, `docs/phase-3-ledger.md`, `docs/pending.md`, and `docs/visual-delta-ledger.md`.
- **Measurements:** all 93 authoritative table records; no 94th record inferred.
- **Content:** all 66 records.
- **Assets:** all 56 keys, preserving 38 screenshot-derived/18 CSS-native and quality 27/23/3/3.
- **Pending:** `P-001`–`P-035`; no new ID and no status change proposed.
- **Categories:** all 17 canonical visual-delta categories.
- **Assumptions:** pinned Chromium/device scale 1 remains reversible under `P-021`; five responsive widths are derived; baseline FAQ/testimonial states remain as specified.
- **Dependencies:** complete Phase 2 execution/handoff; all five peer Phase 3 workstreams; pinned local capture/runtime; owner evidence for unresolved decisions.
- **Conflicts:** status-vocabulary mapping, future evidence root/iteration sequence, unresolved `P-022` tolerance, unknown `P-021` source environment, and absent Phase 2 execution evidence require lead reconciliation.
- **Blockers:** Phase 2 execution evidence is currently absent; later final sign-off also depends on unresolved owner/source/integration/tolerance items.
- **Acceptance evidence:** the task contracts, six-width capture/readiness rules, inventory joins, closure/regression policy, completion matrix, and Phase 4 package defined in this file.
