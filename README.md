# kidwise.github.io

Personal site of **kidwise**: thoughts and projects. Built with [Astro](https://astro.build),
deployed to GitHub Pages at the domain in [`site.config.ts`](site.config.ts).

## Everyday use

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

**Write a thought:** add `src/content/thoughts/my-post.md`

```md
---
title: "My post"
date: 2026-11-15
summary: "One line shown in lists and RSS."
tags: ["notes"]
draft: false        # true = only visible in `npm run dev`
cover: "/thoughts/my-post.jpg"             # optional picture under the title (in public/); also the share image
coverDark: "/thoughts/my-post-night.jpg"   # optional, shown in dark mode instead
coverAlt: "What the picture shows"
---
```

**Add a project:** add `src/content/projects/name.md` (see `west-lake-dreams.md` for the fields).
For a cover image, put a screenshot in `public/projects/` and add `cover: "/projects/name.jpg"`.
Add `coverDark: "/projects/name-dark.jpg"` to show a different image in dark mode (e.g. a dusk or night view).
Leave out `url` for something with nothing to visit (e.g. a local tool); the card then shows only **Source**.
A project that is its own GitHub Pages repo can use a relative `url` like `/repo-name/`,
which follows the custom domain automatically. Also add it to `reservedPaths` in `site.config.ts`.

Pushing to `main` deploys automatically.

## Where things live

| Path | What |
|---|---|
| `site.config.ts` | Name, tagline, domain, social links. **Single source of truth.** |
| `src/styles/global.css` | Design tokens (colors, fonts, spacing) at the top |
| `src/components/HeroInk.astro` | The live ink-wash hero (WebGL). Preview palettes with `/?sky=dawn`, `day`, `dusk`, `moon` |
| `src/components/InkHills.astro` | Static SVG landscape (project-card art and no-WebGL fallback) |
| `src/pages/` | Home, Thoughts, Projects, About, RSS, 404 |
| `DOMAIN.md` | How to change domains / DNS (GoDaddy) |
