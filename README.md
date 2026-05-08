# Mariam Alkhateeb — Portfolio

A modern, dark-themed personal portfolio website for Mariam Alkhateeb, Software Engineer and Computer Engineer based in Alexandria, Egypt.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR + file-based routing) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Typography | Syne (headings), Plus Jakarta Sans (body), JetBrains Mono (mono) |
| Content | Content Collections (type-safe markdown) |
| Deployment | Netlify |

## Features

- **Single-page portfolio** with smooth scroll navigation
- **Sticky glassmorphism navbar** that transitions on scroll
- **Hero section** with animated typewriter effect cycling through titles
- **About section** with grouped skill pills and awards
- **Projects grid** with glassmorphism cards and hover effects
- **Experience & Education timeline** in two-column layout
- **Contact form** powered by Netlify Forms
- **Animated background** with floating gradient orbs and subtle grid

## Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:8888` (via Netlify CLI) or `http://localhost:3000` (direct Vite).

## Content

Portfolio content is managed through markdown files in the `content/` directory:

- `content/jobs/` — Work experience entries
- `content/education/` — Education entries
- `content/projects/` — Project entries
- `content/blog/` — Blog posts (accessible at `/blog/:slug`)

## Deployment

Deployed on Netlify. The `netlify.toml` configures the build command and publish directory. Contact form submissions are handled by Netlify Forms.
