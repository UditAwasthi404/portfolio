# Udit Awasthi — Portfolio

Personal portfolio for Udit Awasthi. Design and themes come from The Archive: three switchable realms (Axiom, Ghost of Tsushima, Batman) with project scrolls, map, gear, shrines, and live GitHub / LeetCode surfaces. Content and identity come from this portfolio repository.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Three Fiber / Three.js
- Lucide React
- MDX Content

## Themes

| Realm | Look |
|-------|------|
| Axiom | Pure white, specification-index editorial |
| Tsushima | Sumi-e Ghost of Tsushima chronicles |
| Batman | Gotham / Batcave tactical UI |

Press `T` or use the theme toggle to cycle realms.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- Identity & social links: `src/lib/config.ts`
- Timeline, philosophy, skills: `src/lib/content.ts`
- Project catalog: `content/projects.json` + `src/lib/projects.ts`
- MDX field reports: `content/`

## Scripts

```bash
npm run lint
npm run build
npm start
```

## Deploy

Vercel-ready. Import this GitLab repository, keep the Next.js preset, and deploy. No environment variables are required for the static identity and project pages; optional live stats APIs use public GitHub / LeetCode endpoints.
