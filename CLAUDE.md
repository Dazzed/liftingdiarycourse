# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

- `npm run dev` - Start development server (runs on port 3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 application using the App Router pattern with TypeScript and React 19.

### Key Technologies
- **Framework**: Next.js 16.1.6 with App Router
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS v4 via PostCSS
- **Linting**: ESLint 9 with flat config format

### Directory Structure
- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with fonts and global styles
  - `page.tsx` - Home page component
  - `globals.css` - Global styles with Tailwind imports
- `public/` - Static assets

### Path Aliases
- `@/*` maps to the project root (`./`)

### Styling Approach
- Tailwind CSS utility classes
- Dark mode via `prefers-color-scheme` media query
- CSS custom properties for theming (--background, --foreground)
- Geist font family via Next.js font optimization
