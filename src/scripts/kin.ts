// The kin: five shapes, one family. Each is drawn in a 100 x 100 box.
// Colours are passed in (CSS custom properties on the page, resolved values for PNG export).

export type KinShape = 'circle' | 'arch' | 'tri' | 'pill' | 'odd';
export type KinColor = 'sky' | 'lilac' | 'mint' | 'pink' | 'odd';

export const SHAPES: KinShape[] = ['circle', 'arch', 'tri', 'pill', 'odd'];
export const COLORS: KinColor[] = ['sky', 'lilac', 'mint', 'pink', 'odd'];

export const SHAPE_COLOR: Record<KinShape, KinColor> = {
  circle: 'sky',
  arch: 'lilac',
  tri: 'mint',
  pill: 'pink',
  odd: 'odd',
};

export const SHAPE_NAME: Record<KinShape, string> = {
  circle: 'Bo, the round one',
  arch: 'Dot, the arch',
  tri: 'Pip, the pointy one',
  pill: 'Lu, the tall one',
  odd: 'Ziggy, the odd one',
};

const BODY: Record<KinShape, string> = {
  circle: '<circle cx="50" cy="52" r="44"/>',
  arch: '<path d="M7 82V54a43 43 0 0 1 86 0v28q0 12-12 12H19Q7 94 7 82z"/>',
  tri: '<path d="M50 6c5.5 0 9.4 3 12.4 8.2l29 50.6c6.2 10.8-0.3 24.2-13.6 24.2H22.2c-13.3 0-19.8-13.4-13.6-24.2l29-50.6C40.6 9 44.5 6 50 6z"/>',
  pill: '<rect x="21" y="5" width="58" height="90" rx="29"/>',
  odd: '<rect x="17" y="17" width="66" height="66" rx="19" transform="rotate(14 50 50)"/>',
};

// The original flat kin, kept as an option: crisper corners, no shading.
const BODY_FLAT: Record<KinShape, string> = {
  circle: '<circle cx="50" cy="52" r="44"/>',
  arch: '<path d="M7 94V54a43 43 0 0 1 86 0v40z"/>',
  tri: '<path d="M50 7c3 0 5.6 1.6 7.2 4.4l36 64c3.4 6-0.9 13.6-7.8 13.6H14.6c-6.9 0-11.2-7.6-7.8-13.6l36-64C44.4 8.6 47 7 50 7z"/>',
  pill: '<rect x="21" y="5" width="58" height="90" rx="29"/>',
  odd: '<rect x="17" y="17" width="66" height="66" rx="9" transform="rotate(14 50 50)"/>',
};

// Where each shape keeps its eyes, [cx, cy] for left and right.
const EYES: Record<KinShape, [number, number][]> = {
  circle: [[37, 45], [63, 45]],
  arch: [[37, 52], [63, 52]],
  tri: [[41, 60], [59, 60]],
  pill: [[36, 36], [64, 36]],
  odd: [[38, 46], [62, 49]],
};

export function eyeSpots(shape: KinShape, count = 2): [number, number][] {
  const [l, r] = EYES[shape];
  if (count === 1) return [[(l[0] + r[0]) / 2, (l[1] + r[1]) / 2]];
  if (count === 3) return [l, [(l[0] + r[0]) / 2, l[1] - 13], r];
  return [l, r];
}

export interface KinOptions {
  shape: KinShape;
  fill: string; // any CSS colour
  eye?: string;
  pupil?: string;
  eyes?: 1 | 2 | 3;
  look?: [number, number]; // pupil offset, -1..1
  eyeSize?: number;
  mouth?: 'none' | 'line' | 'o' | 'smile';
  extra?: 'none' | 'antenna' | 'sprout' | 'cheeks';
  scale?: number;
  rotate?: number;
  title?: string;
  className?: string;
  flat?: boolean; // left out: the glass kin (the site's look). true: flat. false: clay
  specs?: boolean; // round glasses. Lu always wears them unless told otherwise
  lids?: boolean; // eyelids, rolled up out of sight until a parent has .is-sleepy (see odd/StudioHours)
}

// Where the light catches each body: a soft highlight, upper left. [cx, cy, rx, ry, turn]
const SHINE: Record<KinShape, [number, number, number, number, number]> = {
  circle: [36, 28, 20, 13, -30],
  arch: [34, 30, 18, 11, -30],
  tri: [44, 30, 11, 15, 25],
  pill: [40, 22, 12, 16, -10],
  odd: [38, 32, 18, 12, -16],
};

// Gradient ids must not clash between the server-built page and kin drawn later in the browser.
const PREFIX = 'k' + Math.random().toString(36).slice(2, 7);
let uid = 0;
const mix = (c: string, with_: string, pct: number) => `color-mix(in oklch, ${c}, ${with_} ${pct}%)`;

export function kinSvg(o: KinOptions): string {
  const eye = o.eye ?? 'var(--color-eye)';
  const pupil = o.pupil ?? 'var(--color-pupil)';
  const r = o.eyeSize ?? 8.5;
  const [lx, ly] = o.look ?? [0, 0];
  const spots = eyeSpots(o.shape, o.eyes ?? 2);
  const deep = o.flat === false; // clay, only when asked for (see /kintest)
  const glass = o.flat === undefined; // the site's kin: tinted glass, like a boiled sweet held up to the light
  const id = `${PREFIX}${++uid}`;

  // depth, matte clay like a soft toy: the light follows the body's own outline, not a ball.
  // an even body, a soft glow inside the top edge, a soft shade inside the bottom edge, a dull broad sheen. no shadows
  const body = deep || glass ? BODY[o.shape] : BODY_FLAT[o.shape];
  const [sx, sy, srx, sry, st] = SHINE[o.shape];
  const defs = glass
    ? `<defs>` +
      `<clipPath id="${id}c">${body}</clipPath>` +
      `<filter id="${id}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter>` +
      `<filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.6"/></filter>` +
      `<linearGradient id="${id}b" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" style="stop-color:${mix(o.fill, 'white', 38)}"/><stop offset=".5" style="stop-color:${o.fill}"/><stop offset="1" style="stop-color:${mix(o.fill, 'black', 14)}"/></linearGradient>` +
      `</defs>`
    : deep
    ? `<defs>` +
      `<clipPath id="${id}c">${body}</clipPath>` +
      `<filter id="${id}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>` +
      `<filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>` +
      `<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${mix(o.fill, 'white', 16)}"/><stop offset=".55" style="stop-color:${o.fill}"/><stop offset="1" style="stop-color:${mix(o.fill, 'black', 8)}"/></linearGradient>` +
      `<radialGradient id="${id}e" cx=".42" cy=".36" r=".7"><stop offset=".6" style="stop-color:${eye}"/><stop offset="1" style="stop-color:${mix(eye, pupil, 16)}"/></radialGradient>` +
      `</defs>`
    : '';
  const bodyFill = deep || glass ? `url(#${id}b)` : o.fill;
  const eyeFill = deep ? `url(#${id}e)` : eye;

  const eyes = spots
    .map(([x, y]) => {
      const px = (x + lx * r * 0.45).toFixed(1);
      const py = (y + ly * r * 0.45).toFixed(1);
      const glint = deep || glass ? `<circle cx="${(+px - r * 0.17).toFixed(1)}" cy="${(+py - r * 0.19).toFixed(1)}" r="${(r * 0.15).toFixed(1)}" fill="white" opacity=".85"/>` : '';
      const R = r + 0.6;
      const lid = o.lids ? `<g class="kin-lid"><path d="M${x - R} ${y + 1}A${R} ${R} 0 0 1 ${x + R} ${y + 1}Z" fill="${o.fill}"/><path d="M${x - R} ${y + 1}H${x + R}" stroke="${pupil}" stroke-width="1.8" stroke-linecap="round"/></g>` : '';
      return `<g class="kin-eye"><circle cx="${x}" cy="${y}" r="${r}" fill="${eyeFill}"/><g class="kin-pupil"><circle cx="${px}" cy="${py}" r="${(r * 0.5).toFixed(1)}" fill="${pupil}"/>${glint}</g>${lid}</g>`;
    })
    .join('');
  // specs: round frames around two eyes, a bridge, little arms to the sides of the face
  let specs = '';
  if ((o.specs ?? o.shape === 'pill') && spots.length === 2) {
    const [[ax, ay], [bx, by]] = spots;
    const lr = r + 4;
    const sw = 2.8;
    const glare = deep
      ? `<g fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" opacity=".6"><path d="M${ax - lr * 0.62} ${ay - lr * 0.28}a${lr * 0.7} ${lr * 0.7} 0 0 1 ${lr * 0.42} ${-lr * 0.42}"/><path d="M${bx - lr * 0.62} ${by - lr * 0.28}a${lr * 0.7} ${lr * 0.7} 0 0 1 ${lr * 0.42} ${-lr * 0.42}"/></g>`
      : '';
    specs =
      `<g class="kin-specs" fill="none" stroke="${pupil}" stroke-width="${sw}" stroke-linecap="round">` +
      `<circle cx="${ax}" cy="${ay}" r="${lr}"/><circle cx="${bx}" cy="${by}" r="${lr}"/>` +
      `<path d="M${ax + lr} ${ay - 1}q${(bx - ax - 2 * lr) / 2} -4 ${bx - ax - 2 * lr} 0"/>` +
      `<path d="M${ax - lr} ${ay - 1}h-5M${bx + lr} ${by - 1}h5"/>` +
      `</g>${glare}`;
  }
  const ys = spots.map((s) => s[1]);
  const my = Math.max(...ys) + r + 9;
  const mx = spots.reduce((a, s) => a + s[0], 0) / spots.length;
  let mouth = '';
  if (o.mouth === 'line') mouth = `<path d="M${mx - 6} ${my}h12" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  if (o.mouth === 'o') mouth = `<circle cx="${mx}" cy="${my + 1}" r="3.6" fill="${pupil}"/>`;
  if (o.mouth === 'smile') mouth = `<path d="M${mx - 7} ${my - 1}q7 7 14 0" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  let extra = '';
  if (o.extra === 'cheeks') {
    const [a, b] = [spots[0], spots[spots.length - 1]];
    extra = `<g fill="${eye}" opacity=".45"><circle cx="${a[0] - 4}" cy="${a[1] + r + 6}" r="4"/><circle cx="${b[0] + 4}" cy="${b[1] + r + 6}" r="4"/></g>`;
  }
  // antenna and sprout sit outside the 100 box, so the viewBox grows upward
  const top = o.extra === 'antenna' || o.extra === 'sprout' ? -22 : 0;
  let above = '';
  if (o.extra === 'antenna') above = `<path d="M50 12V-10" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round"/><circle cx="50" cy="-12" r="6" fill="${bodyFill}" stroke="${pupil}" stroke-width="3"/>`;
  if (o.extra === 'sprout') above = `<path d="M50 12c0-10 0-14 0-18" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round"/><path d="M50 -4c-10 0-15-6-15-12 8 0 15 4 15 12zM50 -6c8 0 13-5 13-10-7 0-13 3-13 10z" fill="${pupil}"/>`;
  const shine = deep ? `<g clip-path="url(#${id}c)"><ellipse cx="${sx}" cy="${sy}" rx="${srx}" ry="${sry}" transform="rotate(${st} ${sx} ${sy})" fill="white" opacity=".32" filter="url(#${id}g)"/></g>` : '';
  const rim = deep
    ? `<g clip-path="url(#${id}c)">` +
      // shade: the outline nudged up and blurred, so it only shows inside the lower edge
      `<g filter="url(#${id}f)" fill="none" stroke="${mix(o.fill, 'black', 26)}" stroke-width="14" transform="translate(-1 -9)">${body}</g>` +
      // glow: the outline nudged down, so it only shows inside the upper edge
      `<g filter="url(#${id}f)" fill="none" stroke="${mix(o.fill, 'white', 50)}" stroke-width="10" opacity=".7" transform="translate(1 10)">${body}</g>` +
      `</g>`
    : '';
  // glass: light pooled along the bottom edge, a bright rim all round, one crisp highlight, a hairline edge
  const glassLight = glass
    ? `<g clip-path="url(#${id}c)">` +
      `<g filter="url(#${id}f)" fill="none" stroke="${mix(o.fill, 'white', 62)}" stroke-width="9" opacity=".75" transform="translate(0 -7)">${body}</g>` +
      `<g filter="url(#${id}f)" fill="none" stroke="white" stroke-width="5" opacity=".5">${body}</g>` +
      `<ellipse cx="${sx}" cy="${sy}" rx="${srx * 0.62}" ry="${sry * 0.42}" transform="rotate(${st} ${sx} ${sy})" fill="white" opacity=".72" filter="url(#${id}s)"/>` +
      `<circle cx="${sx + srx * 0.75}" cy="${sy - sry * 0.1}" r="2.2" fill="white" opacity=".7"/>` +
      `</g>` +
      `<g fill="none" stroke="white" stroke-width="1.1" opacity=".55">${body}</g>`
    : '';
  const t = `translate(50 50) rotate(${o.rotate ?? 0}) scale(${o.scale ?? 1}) translate(-50 -50)`;
  const title = o.title ? `<title>${o.title}</title>` : '';
  const role = o.title ? 'role="img"' : 'aria-hidden="true" focusable="false"';
  return `<svg class="kin${glass ? ' kin-glass' : ''} ${o.className ?? ''}" viewBox="-4 ${top - 4} 108 ${108 - top}" ${role} xmlns="http://www.w3.org/2000/svg">${title}${defs}<g transform="${t}">${above}<g fill="${bodyFill}"${glass ? ' fill-opacity=".9"' : ''}>${body}</g>${rim}${shine}${glassLight}${extra}${eyes}${specs}${mouth}</g></svg>`;
}

export const cssColor = (c: KinColor) => `var(--color-kin-${c})`;
