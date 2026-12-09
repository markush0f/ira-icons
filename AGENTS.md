# AGENTS.md

Instructions for AI coding agents working in **Ira Icons**.

## Non-Negotiable Rules

- **100% original icons only.** Every icon in `icons/` must be original Ira Icons geometry (`24x24` `viewBox`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Never import, adapt, or copy third-party icon sets** (no Tabler, Lucide, Heroicons, Phosphor, Feather, etc.) and never introduce third-party icon licenses.
- Every icon family ships in **three variants**: original (`<name>.svg`), minimalist (`<name>-minimalist.svg`, distinct simplified geometry), and animated (`<name>-animated.svg`, respecting `@media (prefers-reduced-motion: no-preference)`).

## Icon Pipeline

- Add or edit generated icon definitions in `scripts/icon-expansion/native/` and register modules with their category tags in `scripts/icon-expansion/native/index.ts`.
- Do not hand-edit generated files under `icons/` when they are owned by `scripts/icon-expansion/generate.ts`; edit the source module and regenerate instead.
- Animated variants are produced automatically by `scripts/icon-expansion/generate.ts` via:
  - `arrow-reveal.ts` (directional arrows)
  - `design-reveal.ts` (charts, circles, tables, databases, boxes)
  - `stroke-reveal.ts` (progressive stroke tracing for everything else)

## Local Skills

Consult `.agents/skills/` before specialized icon work:
- `icon-designer`: create a single new original icon in all three variants.
- `icon-refiner`: refine motion or categories of existing icons.
- `icon-circular-reveal`: circular geometry animation rules.
- `icon-animal-motion`: animal motion conventions.

## Verification

Run these checks after modifying icon definitions, generators, or catalog metadata:

```bash
bun scripts/icon-expansion/generate.ts
bun scripts/icon-expansion/generate.ts --check
bun x tsc --noEmit
bun test --timeout 30000 ./web/test/
```

Before publishing npm packages, also run `bun run package:build` and `bun run test:adapters`.
