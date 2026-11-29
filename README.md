# SYSTEM//BOOT — Udit Awasthi's portfolio

A portfolio you boot like a machine. Scroll and thousands of silicon cells fly in and lock
into a procedural 3D processor. Every module docked on the chip is a project; each chapter
powers one up, lights its bus traces and flies the camera to it. The finale fires a beam
out of the core.

- Next.js 16 (App Router, static), three.js via react-three-fiber, postprocessing bloom
- GSAP ScrollTrigger + Lenis smooth scroll drive one shared `rig.stage` value
- 100% procedural geometry and shaders: zero 3D model or texture downloads
- The 3D bundle is lazy-loaded after the intro (or the first interaction)
- Lite mode for phones / low-power devices (fewer cells, no bloom, lower DPR), `?lite` to force
- `prefers-reduced-motion`: no smooth scroll, no camera easing, frozen shader time
- No WebGL: static SVG chip fallback; all content is server-rendered HTML
- Soundtrack: procedurally generated ambient loop (`public/audio/core-ambient.mp3`), off by default,
  only downloaded when switched on

```bash
npm install
npm run dev
```

Edit content in `src/lib/site.ts`.

The previous paper-folio / Victorian / Tsushima site lives at tag `v1-folio` (commit 879fecb).
