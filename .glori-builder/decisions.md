## 2026-06-09 — Project Scaffold Decision
**Decision**: Use `create-next-app` with App Router + TypeScript to scaffold the project, then add Framer Motion and Lucide React manually.
**Reason**: `create-next-app` handles the bulk of Tailwind/PostCSS/Next.js configuration automatically. Framer Motion and Lucide React are not part of the scaffold template and must be added after initialization.
**Impact**: Future features should assume the standard App Router file structure (`app/`, `public/`, no `src/` directory).
