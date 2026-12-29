# Project Documentation Journal

## 2026-09-22 - Align documentation with portfolio hub architecture

**Goal**: Update `README.md` and all files in `docs/` to match the current source tree.

**Inputs**: Route groups, shared components, content loader, public assets, `package.json`, and current Next configuration.

**Actions**:

- Documented the portfolio hub and the Iqbal, Ikyu Racer, and Nadya Racer routes.
- Moved Iqbal content references from `content/` to `content/iqbal-lukman/`.
- Added shared racer components, carousel components, public assets, and legacy redirect behavior to the documentation.
- Marked racer results, media, contact submission, hosting, CI, and tests according to their actual repository status.

**Decisions**: Keep source behavior authoritative and avoid presenting placeholder portfolio content or undocumented infrastructure as complete.

## 2026-09-20 - Initial agent documentation

Created the initial concise documentation set covering architecture, content contracts, components, workflow, deployment unknowns, known issues, roadmap, and validation.

## Future entry template

**Goal**:

**Inputs**:

**Actions**:

**Facts**:

**Assumptions**:

**Decisions**:

**Next prompts**:

## 2026-12-28 - Add the homepage Three.js hero enhancement plan

**Goal**: Define a staged, measurable workflow for improving the homepage race-track scene.

**Inputs**: `SojiHeroScene.tsx`, `HomeHero.tsx`, `globals.css`, the installed Three.js skills guide, and the repository documentation rules.

**Actions**:

- Added `docs/threejs-hero-enhancement-plan.mdx` with the current scene contract, staged geometry/material/lighting/animation workflow, requirement placeholders, screenshot attachment slots, acceptance criteria, and copy-ready implementation prompt.
- Linked the plan from `docs/INDEX.md`.
- Stored the approved track reference at `docs/assets/neon-night-race-track.jpg` and recorded the approved right-hand bend, dry asphalt, simple grandstand silhouette, overhead lights, and logo-toggled kart easter egg requirements.
- Added recommended performance targets for frame rate, pixel ratio, draw calls, hero-specific payload, and scene-related console warnings, while keeping the measurement table for observed results.
- Defined the camera as a one-meter-high track-following camera with a 58-degree field of view, 10-meter look-ahead, 2.5 m/s cinematic speed, and reduced-motion hold behavior.
- Added GLB integration guidance based on inspection of `STREET.glb`, `InteriorFloor.glb`, and `RoadsideItem_Asset_Pack_03-Barrier.glb`, including extraction, optimization, provenance, and the logo interaction boundary required for the kart easter egg.
- Recorded the 1536 × 864 desktop and 402 × 874 mobile targets, latest-phone viewport minimum, Go-Kart source metadata and CC-BY-4.0 attribution requirement, plus the camera direction interaction and loop-versus-finite-pass decision guide.
- Added a sequential Three.js skill map with stage handoffs and copy-ready prompts for fundamentals, performance, geometry, materials, textures, lighting, asset pipeline, loaders, animation, interaction, shaders, postprocessing, and the conditional React Three Fiber migration.
- Ran a focused implementation pass and review: fixed the kart to load the supplied GLB on demand, corrected the focusable logo’s `aria-hidden` boundary, added the CC-BY attribution file, removed duplicate CSS track ownership, centralized scene dimensions, and verified lint/build.
- Updated the hero track after visual feedback: curb blocks now use arc-length spacing, wall-side line lights use warm/cool color groups, overhead lights form directional chevrons, and the camera uses a closed loop with wrapped look-ahead. Lint and build passed after review.
- Removed the procedural grandstand blocks from `SojiHeroScene` and added a prototype `road_pack.glb` loader that keeps only road and barrier nodes. Recorded the asset's Sketchfab Standard license and the need to optimize and verify redistribution rights before production.
- Added a separate blue-green sky dome and dark ground plane, then enlarged the overhead chevrons with additive warm/cool materials so the arrows read as bold guidance lights against the sky.
- Reshaped the overhead chevrons into vertically oriented forward arrows with shorter bars and explicit spacing, preventing the previous X-shaped overlap.

**Facts**: The plan describes the current imperative Three.js scene and preserves the existing client boundary, HTML branding, reduced-motion behavior, visibility pause, and cleanup requirements.

**Validation**: Documentation-only change; source lint and build were not required for this pass.

## 2026-10-31 - Review routes and explain bento/documentation composition

**Goal**: Review every public page against the current implementation and the Bentofolio reference, then create an agent-readable context for the homepage bento and documentation flow.

**Inputs**: Route source, shared components, content loaders, local HTTP smoke tests, lint, resume validation, production build, and the published Bentofolio reference description.

**Actions**:

- Added `docs/site-review.md` with route-by-route findings, cross-site risks, and prioritized next actions.
- Added `docs/bento-homepage-and-documentation-context.md` with the current card composition, content ownership, MDX flow, resume flow, and bento acceptance criteria.
- Linked both documents from `docs/INDEX.md` and `README.md`.

**Facts**: The Iqbal route already uses an asymmetric bento composition. The root homepage is a regular three-card portal grid. Racer results/media/contact and the certification date remain content risks documented in the review.

**Validation**: `npm.cmd run lint`, `npm.cmd run validate:resume`, and `npm.cmd run build` passed. Public route smoke tests returned HTTP 200.
