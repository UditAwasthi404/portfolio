# Udit Awasthi — Portfolio

Soft-dark developer portfolio. Next.js 16, React 19, Tailwind CSS 4, Framer Motion, and MDX.

## Routes

| Route | What it is |
|-------|------------|
| `/` | Home |
| `/work`, `/tales` | Project index |
| `/work/[slug]`, `/tales/[slug]` | Project detail |
| `/mythic` | Featured work |
| `/map` | Projects by area |
| `/techniques` | Skills |
| `/gear` | Stack |
| `/shrines` | Live GitHub + writing |
| `/about`, `/chronicles` | About and timeline |
| `/writing` | MDX notes and reports |
| `/contact`, `/council` | Contact |
| `/api/github`, `/api/leetcode`, `/api/codeforces` | Live profile APIs |

Press **⌘K** / **Ctrl+K** to jump.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- Identity: `src/lib/config.ts`
- Timeline and skills: `src/lib/content.ts`
- Projects: `content/projects.json` + `content/extra-projects.json`
- MDX: `content/origins`, `content/field-reports`, `content/experiments`, `content/future`

## Deploy

Vercel-ready. Import the repository and deploy with the Next.js preset.
