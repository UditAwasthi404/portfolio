# Udit Awasthi

Personal portfolio for Udit Awasthi. A dark editorial page with a glass sculpture, a horizontal project strip, and a contact finale. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Three.js.

Display type is Syne and body type is Inter Tight, both from Google Fonts. The WebGL scene is loaded after first paint. `prefers-reduced-motion` skips the sculpture, smooth scroll, preloader, and custom cursor. No environment variables are required.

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
