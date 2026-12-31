# Reece DeAlmeida

Personal portfolio built with SvelteKit, Svelte 5 and TypeScript. The site includes a rocket constellation, dark and light themes and keyboard-accessible project tabs.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run check
npm run build
npm run preview
```

The static adapter writes the site to `dist/`. For hosting under a path such as `/portfolio/`, build with `BASE_PATH=/portfolio npm run build`. Leave `BASE_PATH` unset for a domain root.

## Edit the site

- Update projects, experience, skills and links in `src/lib/portfolio.ts`.
- Edit the introduction and page sections in `src/routes/+page.svelte`.
- Replace the resume at `static/Reece_DeAlmeida_Resume.pdf`. Keep the same file name so existing links still work.
- `llms.txt`, `sitemap.xml`, `robots.txt` and the search data build themselves from `src/lib/portfolio.ts`. The link preview image is `static/preview.jpg`.
- Set colors, typography and layout in `src/routes/style.css`.
- Change the 3D models in `src/lib/renders/viewer.ts`. Each one uses its project's id, and `static/renders/` holds the still picture shown until it loads.
- Adjust the rocket and background stars in `src/lib/Constellation.svelte` and `src/lib/sky.ts`.
