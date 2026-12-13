# Rota Defteri

Rota Defteri is a small React application for collecting places to visit. It implements add, list, update, delete, search, visited-state toggles, responsive layouts, and browser `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`. The project uses React and Vite, and its layout is written with plain CSS. No account or server is required; entries stay in the current browser.

## Project structure

- `src/Pages` - page composition and application state
- `src/Components` - reusable place card and form
- `src/interfaces` - place model, starter records, local storage helpers

## Before submission

Deploy the `dist` output using Netlify or another static host. Publish the repository publicly, add the actual deployment URL here, and capture at least one screenshot of the running app. The external Google Fonts import is decorative; system serif/sans fallbacks remain available offline.
