# Impeccable UI workflow

This project uses the Impeccable command set for frontend design work. The Iqbal Lukman route is an **Experience** surface: the page should make the work easy to scan, credible, and visually distinct without adding copy or decoration that does not explain the work.

Source: [Impeccable documentation](https://impeccable.style/docs/), checked 2026-12-21.

## Command groups

Use one focused command per pass. Inspect the route and its components before editing, then run lint and build after the pass.

| Group | Commands | Use for |
| --- | --- | --- |
| Create | `impeccable`, `shape` | Set direction or plan a new surface. |
| Evaluate | `audit`, `critique` | Find hierarchy, accessibility, responsiveness, and interaction problems. |
| Refine | `animate`, `bolder`, `colorize`, `delight`, `layout`, `overdrive`, `quieter`, `typeset` | Make a focused visual change. |
| Simplify | `adapt`, `clarify`, `distill` | Reduce friction, density, or ambiguity. |
| Harden | `harden`, `onboard`, `optimize`, `polish` | Prepare a surface for release. |
| System | `document`, `extract`, `generate`, `init`, `live` | Capture context, extract reusable rules, or work in the browser. |

## Iqbal page sequence

For a broad pass on `/iqbal-lukman`, use this order:

1. `critique` the route and identify the three highest-impact issues.
2. `clarify` the copy and section hierarchy.
3. `layout` the hero, section headers, and project grid.
4. `typeset` the heading scale, line length, and labels.
5. `quieter` decorative 3D objects, Matrix rain, glows, and shadows when they compete with case studies.
6. `harden` keyboard focus, reduced motion, responsive overflow, and contrast.
7. `polish` the final desktop and mobile pass.

Do not run every command by default. Keep the smallest pass that fixes the observed problem.

## Project constraints

- Preserve the existing Iqbal content model in `content/iqbal-lukman/`.
- Keep project links and case-study slugs unchanged unless the route contract changes.
- Use the existing theme variables in `src/app/globals.css`.
- Prefer real project imagery and metadata over invented claims.
- Keep decorative Three.js objects pointer-transparent and respect `prefers-reduced-motion`.
- Check the page at a desktop width and a narrow mobile width after layout changes.

## Validation

```text
npm run lint
npm run build
```

The current workspace may block the build when Next.js cannot write `.next/trace`; report that environment limitation separately from source errors.
