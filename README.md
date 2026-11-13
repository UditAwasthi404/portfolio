# Udit Awasthi — Portfolio

Personal portfolio framed as a Victorian estate archive: folios, atlas, disciplines, cabinet, observatory, and correspondence.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Lucide React
- MDX Content

## Rooms

| Route | Label |
|-------|-------|
| `/` | Frontispiece |
| `/tales` | Folios |
| `/mythic` | Magnum Opus |
| `/map` | Atlas |
| `/techniques` | Disciplines |
| `/gear` | Cabinet |
| `/shrines` | Observatory |
| `/chronicles` | Annals |
| `/council` | Correspondence |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- Identity: `src/lib/config.ts`
- Timeline & skills: `src/lib/content.ts`
- Projects: `content/projects.json` + `src/lib/projects.ts`
- Lore: `src/lib/victorian-lore.ts`

## Deploy

Vercel-ready. Import this GitLab repository and deploy with the Next.js preset.
