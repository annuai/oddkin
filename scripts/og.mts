// Builds public/og.png, the picture shown when a link to the site is shared.
// Run: node --experimental-strip-types scripts/og.mts
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { kinSvg, SHAPES } from '../src/scripts/kin.ts';

// OKLCH -> hex, so the image uses the exact token colours.
const oklch = (L: number, C: number, H: number) => {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return '#' + lin.map((v) => { const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; return Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0'); }).join('');
};
const paper = oklch(0.94, 0.125, 102), ink = oklch(0.2, 0.045, 285);
const fills: Record<string, string> = { circle: oklch(0.52, 0.2, 264), arch: oklch(0.62, 0.18, 302), tri: oklch(0.59, 0.15, 162), pill: oklch(0.63, 0.23, 357), odd: oklch(0.666, 0.179, 41.2) };

const logo = readFileSync(new URL('../src/assets/oddkin-logo-original.svg', import.meta.url), 'utf8');
const kin = SHAPES.map((sh, i) => {
  const svg = kinSvg({ shape: sh, fill: fills[sh], flat: true }).replace(/var\(--color-ink\)/g, ink).replace(/var\(--color-paper\)/g, '#ffffff').replace(/var\(--color-eye\)/g, oklch(0.985, 0.01, 100)).replace(/var\(--color-pupil\)/g, ink);
  return `<svg x="${120 + i * 150}" y="380" width="120" height="120" viewBox="0 0 100 100" overflow="visible">${svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>`;
}).join('');
const logoInner = logo.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const out = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${paper}"/>
<svg x="120" y="130" width="760" height="137" viewBox="0 0 2009.505 362.594">${logoInner}</svg>
${kin}
</svg>`;
if (/var\(/.test(out)) console.warn('unresolved CSS variables:', out.match(/var\([^)]*\)/g)?.slice(0, 5));
await sharp(Buffer.from(out)).png().toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('wrote public/og.png');
