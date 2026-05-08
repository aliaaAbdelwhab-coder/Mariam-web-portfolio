# AGENTS.md

This document provides an overview of the project architecture for developers and AI agents working on this codebase.

## Project Overview

A personal portfolio website for Mariam Alkhateeb, Software Engineer and ECPC Finalist. Built on TanStack Start and deployed on Netlify. The site features a dark, premium aesthetic with warm gold accents and animated UI.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR, file-based routing) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (no CSS modules) |
| Typography | Syne (headings), Plus Jakarta Sans (body), JetBrains Mono (labels/mono) |
| Content | Content Collections (type-safe markdown) |
| Deployment | Netlify (Netlify Forms for contact) |

## Directory Structure

```
content/
  jobs/           # Work experience markdown files
  education/      # Education markdown files
  projects/       # Project markdown files
  blog/           # Blog post markdown files

src/
  routes/
    __root.tsx    # Root layout — sets title, dark class on <html>, loads fonts
    index.tsx     # MAIN PORTFOLIO — full single-page portfolio (Hero, About, Projects, Experience, Contact, Footer)
    resume.tsx    # Resume page — uses content-collections allJobs + allEducations
    projects.tsx  # Projects page — uses content-collections allProjects
    contact.tsx   # Standalone contact form page
    blog/$slug.tsx # Blog post detail page
  styles.css      # All global styles: CSS vars, animations, utility classes
  components/ui/  # Radix UI primitives (badge, card, etc.)
  lib/utils.ts    # cn() helper
```

## Design System

### Color Palette (CSS variables in styles.css)
- `--bg: #060918` — page background (deep dark navy)
- `--gold: #e8b86d` — primary accent (warm gold)
- `--mint: #6ee7b7` — secondary accent (mint green)
- `--text: #f0ede8` — primary text (warm white)
- `--muted: #8894a8` — secondary text (cool blue-grey)

### Typography
- Headings: `Syne` (Google Fonts)
- Body: `Plus Jakarta Sans` (Google Fonts)
- Mono/labels: `JetBrains Mono` (Google Fonts)

### Key CSS Classes
- `.glass-card` — glassmorphism card with hover lift
- `.btn-primary` / `.btn-outline` — gold CTA buttons
- `.skill-pill-gold`, `.skill-pill-mint`, `.skill-pill-blue` — tag pills
- `.gold-text` / `.gold-shimmer` — gradient heading text
- `.section-label` — mono uppercase section prefix
- `.timeline-line` / `.timeline-dot` — experience timeline
- `.form-field` — dark form input

## Main Portfolio (src/routes/index.tsx)

The entire portfolio is a single-file component. All data (skills, projects, experience) is defined as constants at the top. Content Collections data is used only by `resume.tsx` and `projects.tsx`.

**Important**: To update portfolio data, edit the constants at the top of `index.tsx` AND the markdown files in `content/`.

## Conventions

- **Styling**: Inline `style={{}}` props for the main portfolio design (not Tailwind utilities). This is intentional.
- **Dark mode**: `<html className="dark">` is set in `__root.tsx`. Dark-only design.
- **Contact form**: Netlify Forms (`data-netlify="true"`), submits to `/contact.html`.
- **No CSS modules**: All styles are global in `src/styles.css`.
