# Phase 2 Workstream — Foundation and Tooling

## Workstream Contract

- **Owner:** Subagent 1 — Foundation and Tooling Planner.
- **Ledger mapping:** `P2-W01`.
- **Proposed Phase 2 tasks:** `P2-T01` through `P2-T04`.
- **Purpose:** Define an execution-time foundation that produces a minimal Vite + React + Tailwind application, preserves all Phase 1 authority contracts, and supports deterministic 1440-pixel reconstruction and capture.
- **Planning boundary:** This document specifies future commands and files only. No package initialization, dependency installation, scaffold, implementation source, configuration, or asset extraction occurs while this plan is authored.
- **Visual authority:** `Webpage.png`, 1440 × 7820. Tool defaults never override measured geometry, semantic asset identity, deliberate text wrapping, or the measured 11-tile 4–3–4 product composition.

## Authority Inputs

| Authority | Foundation use |
| --- | --- |
| `docs/phase-2-ledger.md` | Work ownership, task range, dependencies, and completion gate |
| `docs/reference-measurements.md` | Reference dimensions, section IDs, hard transitions, and unique compliance values |
| `docs/content-typography-register.md` | Content IDs, confidence, typography roles, and font-readiness requirements |
| `docs/asset-manifest.md` | Semantic asset keys, deterministic filenames, formats, crop contracts, and 38 screenshot-derived versus 18 CSS-native records |
| `docs/component-architecture.md` | Canonical DOM order, component ownership, conceptual data contracts, and browser-native interaction policy |
| `docs/design-tokens.md` | CSS custom-property names, raw values, layout/layer roles, and token replacement policy |
| `docs/responsive-matrix.md` | Future breakpoint intent; it may not weaken the 1440 desktop baseline |
| `docs/visual-delta-ledger.md` | Capture environment, evidence naming, readiness gate, and comparison categories |
| `docs/pending.md` | Unresolved environment, tolerance, deployment, and asset-format decisions |

## Foundation Decisions

1. Use the latest stable Vite React template available at execution time, with JavaScript rather than TypeScript unless the lead explicitly changes the project language before scaffolding. Phase 1 defines conceptual contracts but does not require TypeScript, and adding a type toolchain is not necessary for visual fidelity.
2. Use the latest stable React and React DOM versions resolved by the Vite template at execution time. Do not force versions from this planning document.
3. Use the latest stable Tailwind CSS release and its current official Vite integration path discovered at execution time. Prefer the first-party Vite plugin when it is the documented stable path; use the documented PostCSS path only as the recovery branch.
4. Use npm because the project constraint explicitly discusses npm initialization and no alternative package manager is established. Commit exactly one npm lockfile after successful installation during execution.
5. Use React, Tailwind, CSS custom properties, native HTML semantics, and browser APIs as the default capability set. Add no router, carousel, accordion, state, animation, icon, class-merging, CSS-in-JS, image-processing, testing, or accessibility runtime library during foundation setup.
6. Use one page at `/` with section anchors. Vite's development and static-build behavior is sufficient; routing is unsupported by the reference.
7. Keep all acceptance visuals local. Remote fonts, images, CDNs, or runtime APIs invalidate deterministic capture readiness.
8. Keep Tailwind utilities for composition and expose reference-derived values through CSS custom properties. Unique measured values remain explicit section-scoped compliance values rather than being rounded onto a conventional spacing scale.

## Latest-Stable Version Discovery

Version discovery happens immediately before scaffolding because package versions and official setup paths can change. Do not browse or freeze versions during planning.

### Discovery commands

Run from the repository root in this order:

```sh
node --version
npm --version
npm view vite version
npm view react version
npm view react-dom version
npm view tailwindcss version
npm view @tailwindcss/vite version
npm view @vitejs/plugin-react version
```

If the current Tailwind release documentation does not list `@tailwindcss/vite` as the stable Vite integration, also inspect the currently documented first-party package names with `npm view <documented-package> version`. Do not infer a package name from an older Tailwind generation.

### Discovery evidence

Before installation, record the following in the Phase 2 execution ledger or a repository-tracked run note selected by the lead:

- Date and time in ISO 8601.
- Operating system and architecture.
- `node --version` and `npm --version`.
- Registry-resolved stable versions for Vite, React, React DOM, Tailwind CSS, the React plugin, and the selected Tailwind integration.
- Official initialization path selected: first-party Vite plugin or documented PostCSS fallback.
- Any engine requirement printed by npm or declared by the resolved Vite package.

### Discovery gate

- Node satisfies the resolved Vite engine range.
- npm can reach the configured registry and reports non-prerelease stable versions.
- React and React DOM resolve to compatible versions.
- The selected Tailwind integration exists and is compatible with the resolved Vite major version.
- If any condition fails, stop before scaffolding; do not downgrade silently. Record the blocker and either upgrade Node with owner authorization or select an owner-approved supported stable package set.

## Exact Initialization Sequence

All commands below are future execution commands. Run them only after the lead confirms the worktree preflight and Phase 2 implementation is authorized.

### 1. Repository preflight

```sh
pwd
git status --short
git rev-parse --show-toplevel
find . -maxdepth 2 -type f -print | sort
```

Validate:

- Repository root is `/Users/saanvikapalisetti/zWebsite-BB`.
- `Webpage.png` and the Phase 1/Phase 2 planning authorities remain present.
- No pre-existing user file will be overwritten by scaffold output.
- No package manifest, lockfile, `node_modules`, Vite config, or application source already exists unless the lead has reconciled it as user work.
- The tree remains safe to scaffold in place. Any collision blocks initialization until the lead assigns a preservation strategy.

### 2. Scaffold Vite React in place

After version discovery and preflight:

```sh
npm create vite@latest . -- --template react
```

Validate immediately, before installing:

```sh
git status --short
find . -maxdepth 2 -type f -print | sort
```

Expected scaffold contract:

- `package.json`, `index.html`, a Vite config file, and React entry files exist.
- Existing `Webpage.png` and `docs/` remain untouched.
- No router, test framework, CSS framework, or unrelated dependency was added by the template.
- The generated package name is deterministic and suitable for the repository; if invalid or generic, normalize only the `name` field before installation.

If the current Vite CLI refuses a non-empty directory, use the recovery procedure in “Scaffold Recovery” below. Do not answer prompts interactively in a way that deletes or overwrites existing files.

### 3. Install scaffold dependencies

```sh
npm install
```

Validate:

```sh
npm ls --depth=0
npm run build
```

- Exactly one `package-lock.json` is created.
- Installed top-level dependencies match the scaffold plus the first-party React plugin.
- The untouched scaffold builds before Tailwind changes.
- npm reports no unresolved peer dependency or engine error.
- Do not treat advisory output as permission to run destructive or major-version `npm audit fix` commands.

### 4. Install Tailwind through the current first-party Vite path

When the discovery gate confirms the first-party Vite plugin path:

```sh
npm install tailwindcss @tailwindcss/vite
```

Then update the Vite config to register the Tailwind Vite plugin alongside the React plugin and replace the scaffold stylesheet contents with the current documented Tailwind import directive plus the Phase 1 token entrypoint imports.

Validate:

```sh
npm ls --depth=0
npm run build
```

- Tailwind and its selected integration resolve without peer errors.
- Vite contains one React plugin and one Tailwind integration.
- The build emits CSS containing a known temporary utility used only for the integration smoke check.
- Remove the temporary utility probe after validation so it cannot affect reference geometry.

Do not run `npx tailwindcss init` unless the resolved stable Tailwind documentation explicitly requires it. That command is generation-specific and must not be assumed.

## Scaffold Recovery

If `npm create vite@latest . -- --template react` refuses the non-empty repository:

1. Create a temporary sibling-free staging directory under `/tmp` using `mktemp -d`.
2. Run the same Vite scaffold command in that empty temporary directory.
3. Inspect the generated file list and compare every destination path against the repository.
4. Copy only the known scaffold files into the repository using an explicit path-by-path operation approved by the lead; never recursively replace the project root.
5. Delete or retain the temporary directory according to the environment's cleanup policy only after the repository copy is verified.
6. Re-run `git status --short` and confirm all original planning files are unchanged.

If the current template prompts for experimental features, select stable defaults. Do not enable preview bundlers, experimental React transforms, or framework variants unless the resolved stable template makes them mandatory.

## Tailwind Integration Recovery

Use these branches in order; record which branch was used and why.

1. **Preferred:** Current official first-party Vite integration, expected to be `@tailwindcss/vite` when supported by the resolved stable release.
2. **Fallback:** Current official PostCSS integration documented for the resolved Tailwind release. Install only the explicitly documented first-party packages, add the minimal PostCSS config, and keep Vite's React plugin unchanged.
3. **Legacy-only documentation conflict:** If current package behavior and local cached knowledge disagree, stop and consult the installed package README or official release documentation during implementation. Do not install a previous Tailwind major or run a legacy `init -p` workflow by guesswork.
4. **Build failure:** Remove only the unsuccessful integration edits created in the current task, preserve the lockfile for diagnosis, inspect package peer requirements and Vite logs, then apply the documented compatible integration. Do not add community wrappers.

The recovery branch must still satisfy `npm run build`, produce Tailwind utilities, preserve CSS custom properties, and introduce no remote runtime dependency.

## Minimal Dependency Policy

### Allowed foundation dependencies

- Runtime: `react`, `react-dom`.
- Development: `vite`, `@vitejs/plugin-react`, `tailwindcss`, and the selected official Tailwind/Vite or Tailwind/PostCSS integration packages.
- Existing scaffold lint packages may remain only if generated by the stable Vite template and used by an explicit `lint` script.

### Disallowed by default

- React Router or another router.
- Carousel/slider packages.
- Accordion/disclosure packages.
- State-management packages.
- Animation libraries.
- Icon packs.
- Component systems or headless UI libraries.
- Class-merging and variant libraries.
- CSS-in-JS or Sass.
- Image CDN/loaders and runtime optimization services.
- Screenshot/diff libraries in the application dependency graph.
- Analytics, consent, ecommerce, CMS, API, or form packages.

Native anchors, `<details>`/`<summary>` or minimal React disclosure state, buttons, local arrays, CSS transitions, inline generic SVG, and browser APIs cover all reference-supported behavior. Any later dependency request requires a written capability gap, proof that browser-native behavior cannot meet it, lead approval, and a ledger entry before installation.

## Planned Repository Structure

The future implementation should converge on this structure while retaining all planning files:

```text
/
├── Webpage.png
├── docs/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── assets/
│       ├── images/
│       │   ├── announcement/
│       │   ├── header/
│       │   ├── hero/
│       │   ├── about/
│       │   ├── purpose/
│       │   ├── products/
│       │   ├── testimonials/
│       │   ├── featured-product/
│       │   ├── faq/
│       │   └── footer/
│       └── fonts/
└── src/
    ├── app/
    │   └── App.jsx
    ├── components/
    │   ├── sections/
    │   └── ui/
    ├── config/
    │   ├── links.js
    │   └── site.js
    ├── content/
    │   ├── copy.js
    │   └── navigation.js
    ├── data/
    │   ├── assets.js
    │   ├── faqs.js
    │   ├── products.js
    │   ├── testimonials.js
    │   └── footer.js
    ├── styles/
    │   ├── index.css
    │   ├── tokens.css
    │   ├── typography.css
    │   └── capture.css
    └── main.jsx
```

Structure rules:

- `src/main.jsx` is the single React mount and imports `src/styles/index.css`.
- `src/app/App.jsx` owns canonical section order but not section internals.
- `src/components/sections/` owns the eleven section components from `component-architecture.md`.
- `src/components/ui/` contains only proven reusable primitives, not premature abstractions.
- `src/config/links.js` centralizes unresolved external and anchor destinations, including `P-009`, `P-010`, `P-011`, `P-012`, and `P-027`.
- `src/content/` preserves visible copy and confidence-backed replacement points.
- `src/data/` contains local deterministic records for exactly 11 products, FAQ items, the confirmed testimonial, footer groups, and the asset adapter.
- `public/assets/images/<section>/` stores semantically named temporary raster assets exactly as assigned by `docs/asset-manifest.md`; paths never encode coordinates or extraction sequence.
- `public/assets/fonts/` remains empty unless locally usable font files are supplied or an approved local fallback is added. Acceptance capture cannot depend on remote font delivery.
- No generated evidence screenshots belong in `public/`; the lead must select a separate evidence/artifact path consistent with `docs/visual-delta-ledger.md`.

## Tailwind and Global Style Entrypoints

### `src/styles/index.css`

Future responsibility:

1. Import the current Tailwind entry directive required by the resolved stable release.
2. Import `tokens.css`, `typography.css`, and `capture.css` in a deterministic order compatible with the current integration.
3. Define only global reset/base behavior that is intentional and measured: box sizing, body margin, minimum width policy, root isolation, default background, and text rendering.
4. Avoid global `overflow-x: hidden`; section-local clipping owns decorations and global overflow must remain detectable.

### `src/styles/tokens.css`

- Transcribe semantic tokens from `docs/design-tokens.md` without renaming them.
- Keep measured raw colors and fixed hard-transition values exact.
- Keep font families replaceable under `P-001`–`P-003`.
- Keep `L0`–`L7` layer mappings centralized.
- Allow unique section compliance variables for measured coordinates and sizes; do not coerce them into generic Tailwind spacing.
- Expose tokens to Tailwind using the current official CSS-first theme mechanism when supported. If the resolved release requires JavaScript configuration, map the same CSS variables rather than duplicating raw values.

### `src/styles/typography.css`

- Define local `@font-face` rules only for approved local files.
- Define the five Phase 1 typography roles and section-specific metric variables.
- Preserve deliberate line breaks in content markup; do not use tracking as a substitute for wrong copy or font choice.
- Provide a documented system-font fallback chain while font identity is unresolved.

### `src/styles/capture.css`

- Activate deterministic capture behavior through a root class or query-controlled attribute selected by the validation workstream.
- Disable animation, transition, caret blinking, smooth scrolling, autoplay movement, and other time-dependent rendering.
- Set `prefers-reduced-motion`-compatible behavior without changing normal semantic visibility.
- Never alter geometry, hide content, substitute assets, or special-case visual values solely to improve a diff.

## Content, Configuration, and Data Contracts

| Path | Contract | Foundation validation |
| --- | --- | --- |
| `src/config/site.js` | Static site metadata, canonical section IDs, reference viewport metadata | Contains all 11 canonical section IDs in source order |
| `src/config/links.js` | Centralized internal anchors and unresolved external destinations | No repeated literal Order Now URL; placeholders visibly marked and pending-backed |
| `src/content/copy.js` | Copy records keyed to content-register IDs with confidence metadata where unresolved | All 66 records have an owner or explicit deferral |
| `src/content/navigation.js` | Announcement and header labels mapped to canonical anchors | Matches architecture; no router dependency |
| `src/data/assets.js` | Read-only adapter from semantic manifest key to `/assets/images/...` path plus metadata | All 56 asset records represented; CSS-native entries cannot emit image URLs |
| `src/data/products.js` | Exactly 11 ordered records preserving measured row grouping 4–3–4 | Count assertion/check equals 11 and rows equal `[4,3,4]` |
| `src/data/faqs.js` | Visible FAQ records and provisional multi-open reference state | Unclear copy remains marked under `P-015` |
| `src/data/testimonials.js` | One confirmed visible testimonial, carousel-ready shape | Controls can be disabled with one record; no invented slides |
| `src/data/footer.js` | Footer groups, legibility/confidence, and pending links | Unconfirmed details remain replaceable under `P-013` |

The asset adapter must be the only application-level mapping from semantic key to file path. Section code requests keys such as those in `docs/asset-manifest.md`; replacing a temporary crop with a production file must require changing the adapter or manifest record, not component markup.

## Semantic Asset Path and Format Policy

- Keep manifest filenames unchanged unless the lead records a reconciled correction.
- Use root-relative Vite public paths such as `/assets/images/hero/<semantic-name>.webp` during local development.
- Isolate base-path handling in the asset adapter because deployment base path remains unresolved under `P-029`.
- Do not import files from `public/` through JavaScript bundler imports; reference them through the adapter's public URL contract.
- Preserve PNG for transparency-bearing screenshot crops and WebP for photographic opaque crops as specified by the manifest.
- Keep unoptimized extraction masters outside the served asset path if the extraction workstream requires them. Only validated display assets enter `public/assets`.
- Do not transcode, resize, or recompress by build plugin during Phase 2; production format and optimization policy remains open under `P-033` and any transform could alter crop/color evidence.
- CSS-native manifest records map to component/style tokens and must never generate empty placeholder image files.

## Development, Build, and Preview Commands

Expected package scripts after scaffold normalization:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

Use the scaffold's formatter/linter only if present and configured. Do not install Prettier or another formatter solely for Phase 2. If the stable Vite template omits ESLint, replace the lint gate with build plus targeted static checks rather than introducing an unplanned toolchain.

Execution commands:

```sh
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
npm run lint
```

Validation rules:

- Development server binds locally and renders `/` without network-hosted assets.
- Production build succeeds from a clean checkout with the lockfile.
- Preview serves the generated build and anchor navigation remains functional.
- Lint, when configured, reports no errors in owned implementation files.
- Browser console has no React key, hydration, asset-loading, accessibility, or runtime errors.
- `document.documentElement.scrollWidth` does not exceed `1440` at the canonical viewport.

## Deterministic Capture Prerequisites

This workstream prepares capture capability but does not select or install a screenshot library. The validation workstream owns the capture implementation.

Before the first accepted capture:

1. Build and serve the production bundle locally; do not capture from a remote deployment.
2. Pin and record the exact stable Chromium executable/version available at execution time under `P-021`.
3. Use 1440 CSS pixels, device scale factor `1`, zoom `100%`, light color scheme, locale `en-IN`, time zone `Asia/Kolkata`, and the fixed scrollbar policy declared by `docs/visual-delta-ledger.md`.
4. Wait for `document.fonts.ready`, all images to complete/decode with non-zero dimensions, and document height to settle across two animation frames.
5. Activate capture styles, reduced motion, deterministic FAQ/testimonial state, and no hover/focus state.
6. Block or fail on any remote request, missing asset, fallback image, font substitution not recorded in the manifest, or console error.
7. Capture lossless PNG without resizing and record the required run manifest.
8. Treat the unresolved source-browser match and numerical tolerances as open under `P-021` and `P-022`; tooling readiness cannot close either item.

Capture tooling, if later needed, belongs outside the runtime dependency set. Prefer an already available browser automation capability or a lead-approved development-only package. Record its exact version because changing it creates a new visual baseline.

## Proposed Ordered Tasks

### P2-T01 — Preflight, Stable-Version Discovery, and Environment Contract

- **Purpose:** Prove that scaffolding can proceed without overwriting user work and pin the exact execution environment.
- **Inputs:** Repository state, `docs/phase-2-ledger.md`, package registry metadata, Vite engine requirements, `P-021`, `P-029`.
- **Preconditions:** Lead authorizes Phase 2 implementation; Git status and source authorities are readable; registry access is available.
- **Exact actions:** Run repository preflight; run all discovery commands; record Node/npm/package versions and official integration path; verify engine/peer compatibility; declare package manager and lockfile policy.
- **Future files affected:** Phase 2 execution ledger/run note only; no application file until gate passes.
- **Outputs:** Preserved-worktree evidence, exact version matrix, environment contract, approved initialization branch.
- **Validation:** `git status --short`; `git rev-parse --show-toplevel`; `node --version`; `npm --version`; package `npm view` commands; package engine/peer inspection when needed.
- **Visual evidence required:** None; this task establishes reproducibility metadata used by future visual evidence.
- **Dependencies:** None.
- **Related measurement IDs:** Canvas/viewport authority records only; no geometry mutation.
- **Related content IDs:** None.
- **Related asset keys:** None.
- **Related pending IDs:** `P-021`, `P-029`.
- **Failure/recovery:** Stop before scaffold on collision, unsupported Node, registry failure, prerelease-only resolution, or peer conflict. Preserve the tree and escalate the exact blocker; do not silently downgrade.
- **Completion criteria:** Lead can reproduce the selected toolchain and prove no existing file will be overwritten.

### P2-T02 — Scaffold Vite React and Establish Minimal Dependency Baseline

- **Purpose:** Create the smallest stable React application capable of rendering the single reference page.
- **Inputs:** Passed `P2-T01`, selected stable Vite React template, dependency policy.
- **Preconditions:** Exact package versions recorded; repository collision check passed.
- **Exact actions:** Scaffold React in place or use the explicit `/tmp` recovery; inspect generated files; install scaffold dependencies; verify build; remove demo assets/content only after preserving valid entrypoints; retain no unsupported package.
- **Future files affected:** `package.json`, `package-lock.json`, `index.html`, Vite config, scaffold React entry/source files.
- **Outputs:** Buildable minimal React/Vite shell with one root mount and no application functionality beyond a smoke render.
- **Validation:** `git status --short`; generated-file inventory; `npm ls --depth=0`; `npm run build`; local `/` smoke load.
- **Visual evidence required:** One non-acceptance smoke screenshot proving the shell renders; it is not a pixel-compliance artifact.
- **Dependencies:** `P2-T01`.
- **Related measurement IDs:** Reference width/canvas records only.
- **Related content IDs:** None.
- **Related asset keys:** None.
- **Related pending IDs:** `P-029`.
- **Failure/recovery:** Use explicit temporary scaffold copying for non-empty-directory refusal; diagnose engine/peer failure without force flags; never erase existing project files.
- **Completion criteria:** Clean minimal Vite/React build succeeds and dependency inventory contains no unsupported runtime capability.

### P2-T03 — Integrate Tailwind and Reference-Derived Style Foundation

- **Purpose:** Provide a current, first-party styling pipeline that exposes measured tokens without normalizing them away.
- **Inputs:** `P2-T02`, discovered Tailwind integration, `docs/design-tokens.md`, `docs/visual-delta-ledger.md`.
- **Preconditions:** Untouched Vite scaffold builds; selected Tailwind integration is verified compatible.
- **Exact actions:** Install Tailwind and official integration; register it; create global style entrypoints; transcribe semantic tokens; add typography fallback roles; add capture mode; run and remove utility smoke probe; preserve section-local clipping and observable global overflow.
- **Future files affected:** `package.json`, `package-lock.json`, Vite or PostCSS config, `src/styles/index.css`, `src/styles/tokens.css`, `src/styles/typography.css`, `src/styles/capture.css`, React style import.
- **Outputs:** Buildable Tailwind pipeline, centralized token foundation, deterministic capture CSS contract.
- **Validation:** `npm ls --depth=0`; `npm run build`; inspect emitted CSS for probe then remove it; verify raw hard-transition colors and token names; verify no global horizontal-overflow concealment.
- **Visual evidence required:** Token swatch/type-role diagnostic may be used as non-acceptance evidence; first accepted evidence waits for section implementation.
- **Dependencies:** `P2-T02`.
- **Related measurement IDs:** Hard-transition and canonical canvas records; unique section values remain delegated to structural tasks.
- **Related content IDs:** Typography role records only.
- **Related asset keys:** CSS-native visual records consume tokens later but create no files here.
- **Related pending IDs:** `P-021`, `P-022`.
- **Failure/recovery:** Follow official Vite-plugin then PostCSS recovery order; do not use legacy commands or community wrappers by assumption; reset only unsuccessful current-task integration edits.
- **Completion criteria:** Current Tailwind utilities and all Phase 1 semantic token categories build deterministically without unsupported dependencies or geometry-altering globals.

### P2-T04 — Establish Application Paths, Local Data Contracts, and Asset Adapter

- **Purpose:** Give every later section, content record, and asset a stable owner and replacement-safe path before structural reconstruction starts.
- **Inputs:** `P2-T03`, component architecture, 66 content records, 56 asset records, 11 product contract, pending ledger.
- **Preconditions:** Styling foundation builds; workstream file ownership for later implementation is assigned.
- **Exact actions:** Create planned directories; establish App/main ownership; create canonical section ID metadata; centralize links/copy/data; create semantic asset adapter; encode exactly 11 products in rows `[4,3,4]`; keep CSS-native entries pathless; document base-path and format assumptions; add local contract checks.
- **Future files affected:** `src/app/`, `src/components/`, `src/config/`, `src/content/`, `src/data/`, `public/assets/images/`, `public/assets/fonts/`.
- **Outputs:** Stable module/path contract, centralized reversible placeholders, all-record ownership, and asset replacement boundary.
- **Validation:** Import/build check; record-count checks for 11 products, 66 content records, and 56 asset records; duplicate semantic-key/path check; assert CSS-native entries have no raster URL; verify all paths are local and deployment-base handling is isolated.
- **Visual evidence required:** None before structural sections consume the contracts; contract evidence must be linked into the first 1440 render manifest.
- **Dependencies:** `P2-T03`; coordinates and actual extraction depend on the asset and section workstreams.
- **Related measurement IDs:** All section IDs and section-order authority; geometry values remain owned by section reconstruction.
- **Related content IDs:** All 66 content-register IDs.
- **Related asset keys:** All 56 asset-manifest keys.
- **Related pending IDs:** `P-029`, `P-033` plus content/link/asset pending IDs consumed by their owning workstreams.
- **Failure/recovery:** Stop on count mismatch, duplicate key, broken semantic filename, base-path leakage, or an attempted raster path for a CSS-native visual; reconcile against Phase 1 authorities rather than inventing missing records.
- **Completion criteria:** Every downstream implementation owner imports from stable local contracts; replacing a URL, copy string, or temporary asset does not require section-markup changes.

## Dependency and Handoff Map

```text
P2-T01 preflight/version contract
  -> P2-T02 Vite/React scaffold
    -> P2-T03 Tailwind/token foundation
      -> P2-T04 paths/data/asset adapter
        -> asset extraction, content/interaction, and section reconstruction workstreams
          -> deterministic desktop validation
```

Handoff evidence required by downstream workstreams:

- Exact resolved package/version matrix and lockfile.
- Successful baseline build and local preview commands.
- Stable directory/module ownership.
- Token and capture-style entrypoints.
- Canonical section IDs and single-page anchor policy.
- Centralized content/link/data paths.
- Asset adapter contract for all 56 records.
- Exactly 11 product records preserving 4–3–4 row identity.
- Written recovery branch used, if any.

## Assumptions and Pending Treatment

| Pending ID | Current implementation-time assumption | Effect on this workstream | Resolution behavior |
| --- | --- | --- | --- |
| `P-021` | Pin the stable Chromium available when implementation starts at 1440 CSS px and device scale 1 | Determines capture manifest and baseline reproducibility; does not change app dependencies | Record exact browser/environment; establish a new baseline if owner supplies a different target |
| `P-022` | No implicit numerical pixel tolerance or aggregate similarity pass | Foundation can enable deterministic evidence but cannot declare pixel deltas acceptable | Leave open; every material mismatch requires measured evidence and owner policy |
| `P-029` | Build a standard static Vite app with isolated, relative-safe base-path handling and evergreen support | Avoid router/server assumptions and centralize public asset URL construction | Keep deployment-specific `base` configurable; rebuild/validate when target is supplied |
| `P-033` | Preserve manifest-selected WebP/PNG display files and unmodified high-quality masters; no optimization plugin | Prevents unapproved conversion, crop drift, and runtime image services | Add optimization only after format/CDN/performance requirements are confirmed |

Additional reversible assumptions:

- npm is the package manager because no alternative is established.
- JavaScript is the minimum sufficient template language; Phase 1 conceptual types are implemented as documented data shapes and validation checks.
- The current first-party Tailwind Vite plugin is preferred only if it remains the official stable path at execution time.
- Vite template-provided ESLint is retained if present; no formatter is added solely for this phase.
- Acceptance assets and fonts are local; remote delivery is prohibited for canonical capture.
- Screenshot/diff tooling remains development-only or external to the application and is selected by the validation owner.

## Conflicts Requiring Lead Reconciliation

1. **Task-range boundary:** `P2-W01` assigns `P2-T01–P2-T04` to foundation, while the broader minimum sequence lists content/configuration as task 5 and asset registration as task 6. This plan limits `P2-T04` to path contracts, adapter shape, canonical IDs, and count invariants; population of final content and extracted assets remains with the content and asset workstreams.
2. **Asset URL and unresolved deployment base:** Root-relative public paths are simplest for local deterministic captures, but `P-029` leaves a non-root production base possible. Resolve by keeping path construction in one adapter and configuring Vite `base` only when deployment is known; do not spread literal paths through components.
3. **Tailwind generation drift:** Older Tailwind setup conventions may conflict with the latest stable official path. Execution-time package discovery and official installed-package documentation override legacy `init` assumptions.
4. **Lint availability drift:** Vite templates may change their default lint setup. Preserve the generated stable lint path if present; otherwise the lead must decide whether build plus targeted checks is enough or a minimal official lint setup is warranted. Do not silently add a toolchain.

None of these conflicts alters the 1440 × 7820 authority, the eleven-section DOM, the 56-record asset contract, or the measured 11-tile 4–3–4 composition.

## Acceptance Evidence

The lead may validate this workstream when all of the following are true:

- The document maps four ordered tasks to `P2-T01–P2-T04` and `P2-W01`.
- Each task specifies purpose, inputs, preconditions, actions, future paths, outputs, validation, visual evidence, dependencies, authority mappings, pending IDs, recovery, and completion criteria.
- Version discovery is explicitly deferred to implementation time and includes exact registry/engine evidence.
- Initialization order is executable and verifies the repository after every state-changing stage.
- Vite non-empty-directory and Tailwind integration drift have non-destructive recovery paths.
- Runtime dependencies remain limited to React and React DOM; tooling remains first-party and minimal.
- No router, carousel, state, animation, icon, accessibility, class-merging, CSS-in-JS, or image-optimization library is assumed.
- The structure defines global token/style entrypoints, centralized content/config/data, semantic assets, and one manifest adapter.
- All 56 asset records are accommodated without creating raster files for 18 CSS-native visuals.
- Product data is contractually fixed at 11 records with `[4,3,4]` row grouping.
- Capture prerequisites preserve the deterministic 1440 baseline and leave `P-021`/`P-022` open.
- Deployment and asset-format uncertainty remain reversible under `P-029`/`P-033`.
- No command in this document was executed as part of this planning work.

## Return Summary

- **Files changed:** `docs/phase-2-workstreams/foundation-and-tooling.md` only.
- **Proposed task count:** 4 (`P2-T01`–`P2-T04`).
- **Required pending IDs:** `P-021`, `P-022`, `P-029`, `P-033`.
- **Primary dependencies:** Phase 1 authority set, lead-approved implementation start, registry access, compatible Node/npm environment, and downstream asset/content/section workstreams.
- **Primary acceptance evidence:** Exact version matrix, preserved-worktree preflight, successful clean build, minimal dependency inventory, Tailwind utility probe, token/path contract checks, all-record count checks, and deterministic capture metadata.
