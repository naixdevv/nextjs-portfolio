# Supanai Portfolio

Personal developer portfolio of **Supanai Hilmee** — Front-End Developer specializing in React.js, Next.js, Vue.js, Nuxt.js, and modern UI/UX.

## Live Demo

Deployed on Vercel: [supanai-portfolio-mauve.vercel.app](https://supanai-portfolio-mauve.vercel.app/)

## Features

- **Dark / Light Mode** — System-aware theme switching with zero-FOUC initialization and `localStorage` persistence.
- **Bilingual Support (EN / TH)** — Instant English (default) and Thai language switching with `Noto Sans Thai` + `Poppins` + `JetBrains Mono` typography.
- **Interactive Project Gallery** — Click any project card to browse full screenshots with keyboard navigation (`←` / `→` / `Esc`).
- **Programmer-Focused UI** — Indigo & Cyan accent palette, glassmorphic floating navbar, responsive mobile drawer, and one-click email copy.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) & React 19
- **Styling:** Tailwind CSS v4 & `@midudev/tailwind-animations`
- **Language:** TypeScript 6
- **Animations & Icons:** Motion & Lucide React
- **Linting:** ESLint 10 (`eslint-config-next` flat config)

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4 theme tokens & dark/light CSS variables
│   ├── layout.tsx           # Fonts, ThemeProvider, LocaleProvider, anti-FOUC script
│   └── page.tsx             # Main portfolio page
├── components/
│   ├── layout/              # Header, Footer, ThemeToggle, LocaleToggle
│   ├── sections/            # Hero, About, Projects, Skills, Experience, Education, Contact
│   └── ui/                  # ThemeProvider, LocaleProvider, SectionHeader
├── data/
│   ├── i18n.ts              # EN / TH translations
│   ├── portfolio.ts         # Profile, navigation, skills, and education data
│   ├── experiences.json     # Work experience entries
│   └── projects.json        # Project entries & screenshot galleries
└── types/
    └── portfolio.ts         # Shared TypeScript interfaces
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
