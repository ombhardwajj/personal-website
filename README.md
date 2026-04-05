# ombhardwaj.toolsmithlabs.com

Personal portfolio website built with React + TypeScript + Vite.

## Stack

- React 19, TypeScript, Vite
- Vanilla CSS with dark/light theme (CSS custom properties)
- Pre-rendered HTML for SEO (`scripts/prerender.tsx`)
- Hosted on Cloudflare

## Development

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
```

Runs TypeScript compilation, Vite build, and pre-renders `dist/index.html` with server-side rendered HTML.

## Structure

```
src/
  config.ts          # All site content (experience, projects, skills)
  components/        # React components (Nav, Hero, Experience, Projects, Skills, Achievements, Footer)
  hooks/useTheme.ts  # Dark/light theme toggle
  index.css          # All styles
scripts/
  prerender.tsx      # SSR pre-render script for SEO
```

To update content, edit `src/config.ts` — all experience highlights, projects, skills, and achievements are defined there.
