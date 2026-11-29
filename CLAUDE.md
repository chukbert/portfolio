# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website for Faiz Muhammad Muflich (Fullstack AI Engineer), built with Next.js 16 and Tailwind CSS v4.

## Commands

```bash
# Install dependencies (uses pnpm)
cd temp-app && pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## Architecture

The project uses the **Next.js App Router**. All copy lives in one data file, so content edits never touch layout code.

```
temp-app/
├── src/
│   ├── content/site.ts         # ALL copy: profile, products, clients, experience, skills
│   ├── components/ui.tsx       # Header, SectionHead, Pipeline, StatusBadge, ContactBlock, Footer
│   └── app/
│       ├── layout.tsx          # Fonts (next/font: Geist, Geist Mono, Instrument Serif), metadata, JSON-LD
│       ├── page.tsx            # Home: hero, stats, products, clients, principles, experience, skills, more work
│       ├── work/[slug]/page.tsx# Case study template, statically generated from site.ts
│       ├── sitemap.ts
│       └── globals.css         # Design tokens (light + dark via prefers-color-scheme)
├── public/cv-faiz-muhammad-muflich.pdf   # CV linked from the site; replace when the CV changes
└── public/images/              # Screenshots
```

## Key Patterns

- **Content**: edit `src/content/site.ts`. Add a case study by adding an entry to `products` or `clients`.
- **Private repos**: most product and client repos are private. Never link them; use `note` and "demo on request".
- **Styling**: Tailwind CSS v4. Component classes (`.wrap`, `.card`, `.chip`, `.btn`) sit in `@layer components` so utilities can override them.
- **No client JS** on the home page; animations are CSS-only and respect `prefers-reduced-motion`.
- Old URLs `/seha`, `/paham-pajak`, `/creator-pulse`, `/komate` redirect in `next.config.ts`.
