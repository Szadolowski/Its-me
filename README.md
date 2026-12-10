# Its-me

[![CI](https://github.com/Szadolowski/Its-me/actions/workflows/ci.yml/badge.svg)](https://github.com/Szadolowski/Its-me/actions/workflows/ci.yml)

![Rafał Curzydło, IT Systems Administrator](public/social-card.jpg)

Bilingual portfolio of Rafał Curzydło, an IT Systems Administrator working across infrastructure, software development and automation.

[Live portfolio](https://itsmerafal.netlify.app/)

## Features

- English pages at the original URLs and Polish counterparts under `/pl`. The language control keeps the current page and remembers the selection for future visits to the homepage.
- Animated terminal, expandable experience timeline, and project and skill cards with keyboard-accessible detail dialogs.
- Formspree contact form with validation and an email fallback.
- Localized metadata, canonical URLs, language alternates, sitemap and robots.txt.

## Stack and structure

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and Motion.

- `app/(english)/` and `app/pl/` contain the route entry points and language-specific document layouts.
- `components/` contains shared page views, navigation, dialogs and contact controls.
- `data/` contains typed portfolio content, translations, link definitions and metadata.
- `public/` contains local image assets.

## Screenshots

- [Polish homepage and language switch](public/assets/home-preview.png)
- [Interactive experience timeline](public/assets/timeline-preview.png)

## Getting started

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000/).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build |
| `npm run typecheck` | Generate Next.js route types and run TypeScript |
| `npm run start` | Serve the production build locally |

## Testing

Run lint, build and typecheck. With the production build running, check both language versions, navigation, project and skill dialogs, reduced motion and keyboard focus. Intercept the Formspree request when checking form success and failure locally.

## CI and deployment

GitHub Actions runs lint, build and typecheck for pull requests and pushes to `main`. Netlify hosts the portfolio using the repository's existing deployment configuration.

## Author

Rafał Curzydło · [GitHub](https://github.com/Szadolowski) · [LinkedIn](https://www.linkedin.com/in/rafalcurzydlo/)
