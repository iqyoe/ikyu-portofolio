# Ikyu Portfolio Agent Documentation

This directory is the concise source of truth for agents working on the portfolio.

## Navigation

- [Configuration](./config.yml) — documentation scope and update settings.
- [Architecture overview](./architecture-overview.md) — application flow, route groups, rendering, and styling.
- [Data models](./data-models.md) — Iqbal metadata, MDX, and loading behavior.
- [Components](./components.md) — route and component responsibilities.
- [Timeline project case-study guide](./timeline-project-case-study-guide.md) — reusable workflow for documenting timeline projects.
- [Development workflow](./development-workflow.md) — local commands and change workflow.
- [Deployment guide](./deployment-guide.md) — verified production commands and unknowns.
- [Known issues](./known-issues.md) — evidence-backed risks and placeholders.
- [Roadmap](./roadmap.md) — maintenance priorities.
- [Journal](./journal.md) — documentation update history.
- [Validation report](./validation-report.md) — checks run for the current source state.
- [Site review](./site-review.md) — route-by-route review, reference comparison, and prioritized findings.
- [Bento homepage and documentation context](./bento-homepage-and-documentation-context.md) — how the bento composition and documentation content flow are built.
- [Impeccable UI workflow](./impeccable-workflow.md) — the 24-command frontend design workflow and Iqbal page sequence.
- [Three.js and Remotion skills guide](./threejs-remotion-skills.mdx) — installed 3D and video agent skills, invocation examples, and the portfolio workflow.
- [Three.js hero enhancement plan](./threejs-hero-enhancement-plan.mdx) — staged race-track improvements, requirement placeholders, attachment slots, validation gates, and a copy-ready implementation prompt.

## Verified facts

- The root route is a portfolio hub linking to Iqbal Lukman, Ikyu Racer, and Nadya Racer.
- The Iqbal route group owns project summaries, case studies, the project grid, skills marquee, and timeline.
- Racer route groups share `RacerPortfolio` while supplying identity, imagery, and accent theme.
- Iqbal content is loaded from `content/iqbal-lukman/`.
- The Iqbal page and `/api/resume` share the normalized resume model from `content/iqbal-lukman/resume.json`, project summaries, and MDX frontmatter.
- The application uses Next.js 16, React 19, Tailwind CSS v4, MDX, Mermaid, and `gray-matter`.

## Documentation rules

- Treat source files as authoritative when prose and implementation differ.
- Mark hosting, CI, tests, external integrations, and unverified portfolio content as unknown or placeholder.
- Update this index and the relevant document when routes, content contracts, commands, or known risks change.


