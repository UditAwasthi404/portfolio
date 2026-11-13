# Udit Awasthi — Portfolio

Personal portfolio for Udit Awasthi, built as a Ghost of Tsushima chronicle: project scrolls, island map, gear, shrines, and live GitHub / LeetCode surfaces.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Three Fiber / Three.js
- Lucide React
- MDX Content

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Controls

- `G` — summon Guiding Wind
- `K` — toggle Kurosawa cinema mode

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

Vercel-ready. Import this GitLab repository, keep the Next.js preset, and deploy.
