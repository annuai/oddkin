// The kin: five shapes, one family. Each is drawn in a 100 x 100 box.
// Colours are passed in (CSS custom properties on the page, resolved values for PNG export).

export type KinShape = 'circle' | 'arch' | 'tri' | 'pill' | 'odd';
export type KinColor = 'sky' | 'sun' | 'leaf' | 'pink' | 'odd';

export const SHAPES: KinShape[] = ['circle', 'arch', 'tri', 'pill', 'odd'];
export const COLORS: KinColor[] = ['sky', 'sun', 'leaf', 'pink', 'odd'];

export const SHAPE_COLOR: Record<KinShape, KinColor> = {
  circle: 'sky',
  arch: 'sun',
  tri: 'leaf',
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
  pill: [[39, 34], [61, 34]],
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
}

export function kinSvg(o: KinOptions): string {
  const eye = o.eye ?? 'var(--color-eye)';
  const pupil = o.pupil ?? 'var(--color-pupil)';
  const r = o.eyeSize ?? 8.5;
  const [lx, ly] = o.look ?? [0, 0];
  const spots = eyeSpots(o.shape, o.eyes ?? 2);
  const eyes = spots
    .map(
      ([x, y]) =>
        `<g class="kin-eye"><circle cx="${x}" cy="${y}" r="${r}" fill="${eye}"/><circle class="kin-pupil" cx="${(x + lx * r * 0.45).toFixed(1)}" cy="${(y + ly * r * 0.45).toFixed(1)}" r="${(r * 0.5).toFixed(1)}" fill="${pupil}"/></g>`,
    )
    .join('');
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
  if (o.extra === 'antenna') above = `<path d="M50 12V-10" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round"/><circle cx="50" cy="-12" r="6" fill="${o.fill}" stroke="${pupil}" stroke-width="3"/>`;
  if (o.extra === 'sprout') above = `<path d="M50 12c0-10 0-14 0-18" stroke="${pupil}" stroke-width="3.2" stroke-linecap="round"/><path d="M50 -4c-10 0-15-6-15-12 8 0 15 4 15 12zM50 -6c8 0 13-5 13-10-7 0-13 3-13 10z" fill="${pupil}"/>`;
  const t = `translate(50 50) rotate(${o.rotate ?? 0}) scale(${o.scale ?? 1}) translate(-50 -50)`;
  const title = o.title ? `<title>${o.title}</title>` : '';
  const role = o.title ? 'role="img"' : 'aria-hidden="true" focusable="false"';
  return `<svg class="kin ${o.className ?? ''}" viewBox="-4 ${top - 4} 108 ${108 - top}" ${role} xmlns="http://www.w3.org/2000/svg">${title}<g transform="${t}">${above}<g fill="${o.fill}">${BODY[o.shape]}</g>${extra}${eyes}${mouth}</g></svg>`;
}

export const cssColor = (c: KinColor) => `var(--color-kin-${c})`;
