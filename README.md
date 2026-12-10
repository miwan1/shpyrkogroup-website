# Shpyrko Group Website

Source for the current Shpyrko Research Group site (UC San Diego, Department of Physics). This package is only that site. It does not include earlier design drafts.

The site is a static [Astro](https://docs.astro.build) project. There is no server, database, or login. After a build, the `dist` folder is the website.

Cr. Designed by Emilio Escauriza

## Requirements

- Node.js 22.12 or newer
- npm

## Preview locally

```bash
npm install
npm run dev
```

Open the URL Astro prints, usually http://localhost:4321.

## Build the site to upload

```bash
npm install
npm run build
```

Upload the `dist` folder. That folder is the finished site. Do not upload this source folder itself, and do not upload `node_modules`.

`npm run preview` serves the built `dist` folder locally if you want to check it before uploading.

## Pages

| Path | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/research` | `src/pages/research.astro` |
| `/people` | `src/pages/people.astro` |
| `/facilities` | `src/pages/facilities.astro` |
| `/publications` | `src/pages/publications.astro` |
| `/join` | `src/pages/join.astro` |
| `/contact` | `src/pages/contact.astro` |

## Where to edit content

- Group facts, facilities, and funding: `src/data/site.ts`
- People: `src/data/people.ts`. Photos live in `src/assets/people`.
- Research directions and the method glossary: `src/data/research.ts`
- Publications: `src/data/publications.ts`
- News items on the home page: `src/data/news.ts`
- Shared header, footer, and navigation: `src/layouts/SiteLayout.astro`
- Browser icon: `public/favicon.ico`, sourced from `https://ucsd.edu/favicon.ico`.
- The footer's "Last updated on" date is generated automatically at build time in the `America/Los_Angeles` time zone.
- Visual design: `src/styles/site.css`
- Home page group photo: `src/assets/home/group-lab.jpg`

Pages link from the site root (`/research`, `/people`, and so on). Keep new pages at that same level.

## Notes for anyone editing this project, including coding agents

- Treat this repository as the live site. Do not add alternate designs, concept galleries, or a `/site` or `/concepts` path prefix.
- Change copy in `src/data` when the text already lives there, instead of hard-coding a second copy in a page.
- Keep the stack as Astro with static output. Do not add a backend or a UI framework unless asked.
- `npm run dev` is the local preview. `npm run build` must succeed before the site is handed off for upload.
- The built site is `dist`. `node_modules` and `.astro` are generated and should not be committed or uploaded.
- Fonts are Nunito Sans for titles and body text, and Figtree for small labels. They are configured in `astro.config.mjs` and loaded in `src/layouts/SiteLayout.astro`.
- The home page hero is a decorative canvas in `src/components/SpeckleHero.astro`. It is inspired by coherent X-ray scattering. It is not a physics simulation. Leave the caption as it is unless asked to change it.
- News items and the Join page were drafted for review. Confirm them with the group before treating them as final.
