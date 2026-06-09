# Architecture Decision: Scaffold Next.js with Tailwind CSS and Framer Motion

## Technical Approach

Initialize a fresh Next.js App Router project (with TypeScript), then layer on Tailwind CSS, Framer Motion, and Lucide React. Update the default page to use Tailwind utility classes and import Framer Motion to prove everything is wired correctly. Verify acceptance criteria with a lightweight smoke test.

### Rationale
- Repo is completely empty (greenfield) — `create-next-app` is the canonical, fastest path.
- Accepting TypeScript defaults is fine; the issue does not mention JS-only.
- Tailwind is bundled by Next.js starter when selected during creation.
- Framer Motion and Lucide React are added as runtime deps after scaffolding.

## File Ownership Map

All work is owned by a single workstream because the repo is empty and this is pure boilerplate scaffolding.

### Workstream: `scaffold`

| File(s) | Purpose |
|---------|---------|
| `package.json` | Next.js + Tailwind + Framer Motion + Lucide React deps |
| `next.config.*` | Next.js configuration |
| `tsconfig.json` | TypeScript configuration |
| `tailwind.config.*` | Tailwind CSS configuration |
| `postcss.config.*` | PostCSS configuration |
| `src/app/layout.tsx` | Root layout |
| `src/app/page.tsx` | Default page with Tailwind + Framer Motion demo |
| `src/app/globals.css` | Global styles / Tailwind directives |
| `public/*` | Static assets from scaffold |
| `.eslintrc.*` / `eslint.config.*` | Lint config from scaffold |
| `e2e/smoke.spec.ts` (or `scripts/smoke.ts`) | Smoke test verifying dev server start + Tailwind render + Framer Motion import |

## Dependency Order

N/A — single workstream, no cross-file coordination required.

## Acceptance Criteria per Workstream

### `scaffold`
1. `npm run dev` starts without errors (tested via smoke test or manual run).
2. Default page renders with visible Tailwind utility classes (e.g., `bg-gradient-to-r`, `text-3xl`, `font-bold`).
3. Framer Motion is importable and used in the page without runtime errors (e.g., wrap a heading in `motion.h1`).
4. `npm run build` completes successfully (optional but recommended sanity check).

## Complexity

`trivial` — greenfield scaffold, no existing modules, no business logic, no security surface, single workstream.

## Designer Required

`false` — this is pure tooling and boilerplate setup; no UI/UX design decisions are needed beyond applying basic Tailwind utility classes to the default scaffold page.
