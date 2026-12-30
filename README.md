# ZAINUDEEN — THE SERIES

A cinematic, streaming-inspired portfolio for **Zainudeen S.**: Full Stack Developer and B.Tech Information Technology student at Ramco Institute of Technology (2024–2028).
Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify, GitHub Pages or any static host.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**

**Resume:** `public/assets/Zainudeen_S_Resume.pdf`.

**Photo:** `zainudeen-portrait.jpg` (exact supplied image). Rebuild responsive WebP portraits and the social share image with:

```bash
npm run images
```
