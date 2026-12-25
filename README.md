# Supanai Portfolio

Personal developer portfolio of **Supanai Hilmee** — Front-End & Flutter Mobile Developer with 7+ years of experience building responsive web and cross-platform mobile applications.

## Live Demo

Deployed on Vercel: [supanai-portfolio-mauve.vercel.app](https://supanai-portfolio-mauve.vercel.app/)

## Features

- **Dark / Light Mode** — System-aware theme switching with zero-FOUC initialization and `localStorage` persistence.
- **Bilingual Support (EN / TH)** — Instant English (default) and Thai language switching with localized year formats (CE / Buddhist Era) and **Kanit** typography.
- **Project Filtering & Gallery** — Filter projects by `All / Web / Mobile` and browse full screenshots in an interactive lightbox modal with keyboard navigation (`←` / `→` / `Esc`).
- **Dedicated Screen Walkthroughs** — Custom detail pages for [Hafiz Flow](/projects/hafiz-flow) and [FitForThem](/projects/fit-for-them) explaining every mobile screen (`11` screens each).
- **Navigation & UX** — Glassmorphic floating navbar with active section scroll spy, scroll-reveal animations (`motion/react`), floating Back-to-Top button, and one-click email copy + GitHub/LinkedIn links.
- **SEO & Social Preview** — Dynamic Open Graph image (`opengraph-image.tsx`), custom SVG terminal favicon (`icon.svg`), `sitemap.xml`, and `robots.txt`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) & React 19
- **Styling:** Tailwind CSS v4 & `@midudev/tailwind-animations`
- **Language:** TypeScript 6
- **Animations & Icons:** Motion & Lucide React
- **Font:** Kanit (`next/font/google`)
- **Linting:** ESLint 10 (`eslint-config-next` flat config)

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Tailwind v4 theme tokens & dark/light CSS variables
│   ├── icon.svg                 # Programmer terminal SVG favicon
│   ├── layout.tsx               # Kanit font, SEO metadata, Theme & Locale providers
│   ├── opengraph-image.tsx      # Dynamic 1200x630 Open Graph preview image
│   ├── page.tsx                 # Main portfolio page
│   ├── robots.ts                # Robots.txt configuration
│   ├── sitemap.ts               # Dynamic XML sitemap
│   └── projects/[slug]/page.tsx # Static-generated project walkthrough pages
├── components/
│   ├── layout/                  # Header (scroll spy), Footer, ThemeToggle, LocaleToggle, BackToTop
│   ├── projects/                # HafizFlowShowcase, FitForThemShowcase
│   ├── sections/                # Hero, About, Projects, Skills, Experience, Education, Contact
│   └── ui/                      # ThemeProvider, LocaleProvider, SectionHeader, Reveal, SocialLinks
├── data/
│   ├── i18n.ts                  # EN / TH translations & localized years
│   ├── portfolio.ts             # Profile, navigation, and skills data
│   ├── projectWalkthroughs.ts   # Screen-by-screen walkthrough content (EN / TH)
│   ├── experiences.json         # Work experience entries
│   └── projects.json            # Project entries, categories & screenshot galleries
└── types/
    └── portfolio.ts             # Shared TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint
```
