# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

`frontend/` is the client for the `notes2` Spring Boot app in the parent directory (see `../CLAUDE.md` for the backend). It started from the Vite `react-ts` template: `src/main.tsx` mounts `App` into `#root` in `index.html`. `App.tsx` is a single page that shows the notes list. No routing, state management library, or tests exist yet.

## Stack

- React 19, TypeScript ~7.0, Vite 8 with `@vitejs/plugin-react` (Oxc-based transform). ES modules (`"type": "module"`).
- Lint: Oxlint (`.oxlintrc.json`) with the `react`, `typescript`, and `oxc` plugins. `react/rules-of-hooks` is an error, and `react/only-export-components` warns, so component files should export only components for Fast Refresh.
- No test runner is installed.

## Commands

```
npm install
npm run dev       # Vite dev server with HMR (default http://localhost:5173)
npm run build     # tsc -b (type-check both tsconfig projects), then vite build -> dist/
npm run lint      # oxlint
npm run preview   # serve the built dist/
```

`npm run build` is the only type check. Vite's dev server strips types without checking them.

## TypeScript constraints

`tsconfig.json` only references `tsconfig.app.json` (covers `src/`, DOM libs) and `tsconfig.node.json` (covers `vite.config.ts`). Both set `noEmit`, so Vite does all bundling. These options affect how code has to be written:

- `verbatimModuleSyntax`: type-only imports must use `import type { ... }`.
- `erasableSyntaxOnly`: no `enum`, `namespace`, or constructor parameter properties. Use union types or `as const` objects instead.
- `allowImportingTsExtensions`: local imports include the extension (`import App from './App.tsx'`).
- `noUnusedLocals` and `noUnusedParameters` turn unused code into build errors.

## Backend integration

The Spring Boot backend runs on http://localhost:8080 (`./gradlew bootRun` from the parent directory). The frontend calls the backend paths as is (`/notes`, `/notes/{id}`). In `npm run dev`, Vite proxies `/notes` to :8080. In production, Spring serves the built frontend from the same origin, so neither setup needs CORS. A future client-side route under `/notes` would clash with the API. API calls and response types live in `src/api/`.

Deployment: the parent Gradle build runs `npm ci` and `npm run build` (tasks `npmInstall` and `buildFrontend`), then `processResources` copies `dist/` into the jar's `static/`. Don't copy `dist/` into `src/main/resources/static` by hand: it would duplicate the Gradle copy.

## Conventions

- Code style follows the template: 2-space indentation, single quotes, no semicolons.
- Static files served at the root (for example `/favicon.svg` and the `/icons.svg#...` sprite) go in `public/`. Assets imported from code go in `src/assets/`.
