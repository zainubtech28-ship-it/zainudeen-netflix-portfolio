// Builds optimized WebP portrait assets and og-image.jpg directly from the exact supplied image.
// No chroma-keying, recoloring, or alteration of the artwork.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const src = sharp('zainudeen-portrait.jpg');
const { width, height } = await src.metadata();

// Exact image exported cleanly at responsive widths
for (const w of [1100, 720, 420]) {
  await sharp('zainudeen-portrait.jpg')
    .resize({ width: w, withoutEnlargement: false })
    .webp({ quality: 92 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) featuring the exact uploaded image blended on the right
const portrait = await sharp('zainudeen-portrait.jpg')
  .resize({ width: 640, height: 630, fit: 'cover', position: 'top' })
  .png()
  .toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    { input: portrait, left: 560, top: 0 },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="47%" stop-color="#07070a" stop-opacity="1"/>
            <stop offset="72%" stop-color="#07070a" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="g" cx="25%" cy="50%" r="55%">
            <stop offset="0" stop-color="#e5132b" stop-opacity="0.28"/>
            <stop offset="1" stop-color="#e5132b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#fade)"/>
        <rect width="1200" height="630" fill="url(#g)"/>
        <text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="118" fill="#f4f1ec" letter-spacing="4">ZAINUDEEN</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="4">FULL STACK DEVELOPER • B.TECH IT • MERN</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);

console.log(`exact images built from ${width}x${height} source`);
