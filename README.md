# Udit Awasthi — Portfolio

Personal portfolio with two visual themes:

- **Victorian** (default) — estate archive of folios, atlas, and correspondence
- **Ghost of Tsushima** — island chronicle with guiding wind and Kurosawa mode

Press **`T`** or use the floating theme toggle to switch. Preference is saved in localStorage.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React Three Fiber / Three.js (Tsushima sanctuary)
- Lucide React
- MDX Content

## Rooms (same routes in both themes)

| Route | Victorian | Tsushima |
|-------|-----------|----------|
| `/` | Frontispiece | Sanctuary |
| `/tales` | Folios | Journal |
| `/mythic` | Magnum Opus | Mythic |
| `/map` | Atlas | Map |
| `/techniques` | Disciplines | Techniques |
| `/gear` | Cabinet | Gear |
| `/shrines` | Observatory | Shrines |
| `/chronicles` | Annals | Clan |
| `/council` | Correspondence | Council |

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
- Victorian lore: `src/lib/victorian-lore.ts`
- Tsushima lore: `src/lib/tsushima-lore.ts`

## Deploy

Vercel-ready. Import this GitLab repository and deploy with the Next.js preset.
