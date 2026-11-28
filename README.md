# Suleman Hassan — Portfolio

Personal portfolio for **Suleman Hassan**, a Flutter developer based in Islamabad. Built as a Vite static site in the same product-page style as modern Apple-inspired developer portfolios: matte dark/light theme, floating pill nav, hero bento, screenshot project cards, journey timeline, and Gmail-ready email CTAs.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://127.0.0.1:3847`).

```bash
npm run build
npm run preview
```

## Edit content

All copy, projects, journey, and profile details live in [`src/content.js`](src/content.js). Project cover art lives in [`public/projects/`](public/projects/). Replace the placeholder SVG covers and [`public/cv.pdf`](public/cv.pdf) with real screenshots and your CV. Email buttons open Gmail compose with your address prefilled.

## Stack

- Vite
- Vanilla JS (hash routes for home, all projects, project detail)
- CSS design tokens for dark/light themes

## Deploy (Netlify)

Same pattern as your other Netlify sites: Vite build publishes `dist`.

```bash
npm run build
```

Then deploy `dist` from [Netlify](https://app.netlify.com/teams/sulemanhassan899/projects) (manual deploy / drag-and-drop), or link the repo with:

- Build command: `npm run build`
- Publish directory: `dist`

`netlify.toml` already sets those.

