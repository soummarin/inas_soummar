# Inas Soummar: Portfolio

Source code of [inas-soummar.vercel.app](https://inas-soummar.vercel.app), a portfolio of AI, machine learning and data engineering projects.

## Demo

![Demo of the main pages](docs/demo/demo.gif)

![Projects page](docs/projects.webp)

![SinaDiag project page](docs/project-page.webp)

## Stack

React 19, TypeScript, Vite, Tailwind CSS, TanStack Router and Framer Motion. Hosted on Vercel.

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev       # development server
npm run lint      # ESLint and Prettier
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where to edit

| What | File |
|---|---|
| Projects: text, results, limitations and links | `src/data/projects.ts` |
| Page titles, descriptions and availability | `src/data/site.ts` |
| CV | `public/Inas_Soummar_CV.pdf` |
| Project images (WebP) | `public/projects/` |

`vite.config.ts` writes one HTML file per page at build time, so link previews show the right title and description.
