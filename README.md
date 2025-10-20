# Wuxia Web Game (Scaffold)

Text-first wuxia RPG web app scaffold using Vite + React + TypeScript + Tailwind CSS + Zustand + localForage.

## Getting started

Prereqs: Node 18+.

Install deps (choose one):
- pnpm install
- npm install

Run dev server:
- pnpm dev
- npm run dev

Build:
- pnpm build
- npm run build

Preview production build:
- pnpm preview
- npm run preview

## Linting & formatting
- Lint: `npm run lint`
- Format: `npm run format`
- Typecheck: `npm run typecheck`
- CI lint script: `npm run ci:lint`

Husky pre-commit runs lint, format check, and typecheck.

## Project structure
- src/app – app-level setup (routing/providers to be added later)
- src/ui – UI components
- src/game
  - state – Zustand stores
  - systems – game systems (combat, exploration, etc.)
  - models – domain models
  - services – data/persistence/services
- assets – static assets
- content – narrative/content files

## Tailwind theme
Base CSS variables define theme tokens. See `src/index.css` and `tailwind.config.ts`.

## Aliases
Path alias `@/*` maps to `src/*`.
