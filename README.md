# Udit Awasthi

Personal portfolio: a single dark page with a hero, selected work, about, and contact. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Display type is Silkscreen and body type is Doto, both from Google Fonts.

There is no theme toggle and no required environment variables. A WebGL dot field loads after first paint and pauses when it leaves the screen. `prefers-reduced-motion` keeps the static layout and skips smooth scroll, the custom cursor, and the 3D scene.

## Prerequisites

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Lint and production build

```bash
npm run lint
npm run build
```

`npm run build` statically exports the site to `out/`. Preview that folder with any static file server, for example:

```bash
npx --yes serve out
```

## Deploy on Vercel

The project is set up for a zero-config Vercel deploy.

1. Import this GitLab repository in [Vercel](https://vercel.com/new).
2. Leave the framework preset as Next.js.
3. Leave the build command as `npm run build` (or `next build`).
4. Do not add environment variables.
5. Deploy.

`output: 'export'` in `next.config.ts` makes the build a static export. Vercel detects Next.js and serves that export without a `vercel.json`.

Open Graph and Twitter image URLs are filled in from the Vercel deployment host. A local build has no public host, so those image URLs fall back to `http://localhost:3000`. Title and description tags are the same in both.
