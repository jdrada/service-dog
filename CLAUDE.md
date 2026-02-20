# Civitas Service Dogs - Website

## Project Overview

Website for Civitas Service Dogs — a service dog organization

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Components**: Material UI (MUI) v6 — latest Material Design 3
- **Styling**: Emotion (MUI default) + CSS Modules for custom styles
- **Deployment**: Vercel
- **i18n**: next-intl (locales: `es`, `en` — default: `es`)
- **Package Manager**: npm

## MCP Tools

- **Pencil.dev**: Used for design mockups and prototyping (.pen files)
- **Playwright**: Used for end-to-end testing and visual regression

## Project Structure

```
/
├── src/
│   ├── app/[locale]/      # Locale-scoped pages (routes: /en/*, /es/*)
│   │   ├── layout.tsx     # Root layout with MUI + next-intl providers
│   │   ├── page.tsx       # Home page
│   │   └── ...
│   ├── components/        # Reusable React components
│   ├── i18n/              # Internationalization config
│   │   ├── messages/      # Translation JSON files (en.json, es.json)
│   │   ├── routing.ts     # Locale routing config
│   │   └── request.ts     # Server-side locale resolution
│   ├── middleware.ts       # Locale redirect middleware
│   ├── theme/             # MUI theme configuration (Material Design 3)
│   └── lib/               # Utilities and helpers
├── public/                # Static assets (images, fonts)
├── tests/                 # Playwright e2e tests
├── designs/               # Pencil.dev design files (.pen)
├── CLAUDE.md              # This file
└── instructions.md        # Project brief
```

## Conventions

- Use functional components with TypeScript
- Use MUI components as the primary UI building blocks
- Follow Next.js App Router patterns (server components by default, 'use client' only when needed)
- Keep components small and focused
- Use Next.js Image component for optimized images
- Use next/font for font loading
- All user-facing strings go in `src/i18n/messages/{locale}.json` — use `useTranslations()` in components
- Pages live under `src/app/[locale]/` — all routes are prefixed with locale (`/es`, `/en`)

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npx playwright test` — Run e2e tests

## Deployment

- Hosted on Vercel
- Automatic deployments from main branch
- Environment variables managed in Vercel dashboard
