// Small delights that live on every page. None of them is always on:
// the family drops by now and then, a kin peeks up once in a while, and the rest wait to be found.
import { kinSvg, SHAPES, SHAPE_COLOR, cssColor, type KinShape } from './kin';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// The tab misses you while you're away.
export function tabMissesYou() {
  let original = document.title;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      original = document.title;
      document.title = 'Come back, the kin miss you';
    } else {
      document.title = original;
    }
  });
}

// Type o, d, d anywhere and the family marches across the bottom of the screen.
export function oddParade() {
  const parade = () => {
    if (document.querySelector('.parade')) return;
    const row = document.createElement('div');
    row.className = 'parade';
    row.setAttribute('aria-hidden', 'true');
    row.innerHTML = SHAPES.map(
      (s, i) => `<span class="parade-kin" style="--i:${i}">${kinSvg({ shape: s, fill: cssColor(SHAPE_COLOR[s]), look: [1, 0] })}</span>`,
    ).join('');
    document.body.append(row);
    setTimeout(() => row.remove(), still ? 2200 : 5200);
  };
  let typed = '';
  addEventListener('keydown', (e) => {
    const t = e.target;
    if (t instanceof Element && t.closest('input, textarea, select, [contenteditable]')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-3);
    if (typed === 'odd') {
      typed = '';
      parade();
    }
  });
  document.querySelectorAll('[data-parade-btn]').forEach((b) => b.addEventListener('click', parade));
}

let visiting = false;

// Reach the bottom of a page and a kin always peeks up to say you made it.
// Mid-page it happens only now and then, once you stop scrolling.
export function bottomPeek() {
  let lastPeek = -Infinity;
  let stopTimer = 0;
  let hideTimer = 0;
  let el: HTMLElement | null = null;
  // Like the hero kin, the one that peeks watches your pointer (when there is one).
  let px = -1, py = -1, frame = 0;
  const watch = () => {
    frame = 0;
    if (!el || px < 0) return;
    for (const p of el.querySelectorAll<SVGGElement>('.kin-pupil')) {
      const eye = p.previousElementSibling as SVGCircleElement | null;
      if (!eye) continue;
      const b = eye.getBoundingClientRect();
      const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220), reach = (b.width / 2) * 0.42;
      p.style.transform = `translate(${((dx / d) * k * reach).toFixed(2)}px, ${((dy / d) * k * reach).toFixed(2)}px)`;
    }
  };
  const aim = (x: number, y: number) => {
    px = x; py = y;
    if (el && !frame) frame = requestAnimationFrame(watch);
  };
  // a mouse or trackpad
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') aim(e.clientX, e.clientY); }, { passive: true });
  // a finger: a tap or a swipe steers the eyes too
  const touch = (e: TouchEvent) => { const t = e.touches[0]; if (t) aim(t.clientX, t.clientY); };
  addEventListener('touchstart', touch, { passive: true });
  addEventListener('touchmove', touch, { passive: true });
  const duck = () => {
    if (!el) return;
    const gone = el;
    el = null;
    gone.classList.remove('is-up');
    setTimeout(() => gone.remove(), 600);
  };
  const peek = (stay = false) => {
    if (visiting || el || document.hidden) return;
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)] as KinShape;
    el = document.createElement('div');
    el.className = 'peek';
    el.setAttribute('aria-hidden', 'true');
    el.style.left = `${rand(8, 86).toFixed(1)}%`;
    el.innerHTML = kinSvg({ shape, fill: cssColor(SHAPE_COLOR[shape]), look: px < 0 ? [rand(-0.6, 0.6), -0.9] : [0, 0] });
    document.body.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el?.classList.add('is-up')));
    // keep watching while it rises, so the eyes land on the pointer
    const t0 = performance.now();
    const follow = () => { watch(); if (el && performance.now() - t0 < 700) requestAnimationFrame(follow); };
    if (px >= 0) requestAnimationFrame(follow);
    lastPeek = performance.now();
    if (!stay) hideTimer = window.setTimeout(duck, 2600);
  };
  addEventListener(
    'scroll',
    () => {
      clearTimeout(stopTimer);
      const atEndNow = innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (el && atEndNow) return; // still at the bottom: stay up and keep watching
      clearTimeout(hideTimer);
      duck();
      stopTimer = window.setTimeout(() => {
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
        const since = performance.now() - lastPeek;
        if (atEnd) peek(true); // at the end, it stays until you scroll again
        else if (since > 25000 && Math.random() < 0.3) peek();
      }, 300);
    },
    { passive: true },
  );
}

// Kept for later, not running: now and then the whole family drops by, follows the pointer for a while, then wanders off.
export function familyVisits() {
  if (!finePointer || still) return;
  let px = innerWidth / 2;
  let py = innerHeight / 2;
  let lastMove = 0;
  addEventListener(
    'pointermove',
    (e) => {
      px = e.clientX;
      py = e.clientY;
      lastMove = performance.now();
    },
    { passive: true },
  );

  const visit = () => {
    if (document.hidden || performance.now() - lastMove > 3000 || document.querySelector('.parade')) {
      setTimeout(visit, 5000);
      return;
    }
    visiting = true;
    const order: KinShape[] = ['circle', 'pill', 'arch', 'tri', 'odd'];
    const layer = document.createElement('div');
    layer.className = 'family-visit';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = order.map((s) => `<div class="visit-kin">${kinSvg({ shape: s, fill: cssColor(SHAPE_COLOR[s]) })}</div>`).join('');
    document.body.append(layer);
    const kids = [...layer.querySelectorAll<HTMLElement>('.visit-kin')];
    const pos = kids.map((_, i) => ({ x: -60 - i * 50, y: innerHeight + 40 }));
    const start = performance.now();
    const stay = rand(8000, 11000);
    let rebelUntil = 0;
    let nextRebel = start + rand(3000, 5000);

    const tick = (t: number) => {
      const leaving = t - start > stay;
      if (!leaving && t > nextRebel) {
        rebelUntil = t + 1100;
        nextRebel = t + rand(3500, 6000);
      }
      kids.forEach((k, i) => {
        const p = pos[i];
        const last = i === kids.length - 1;
        let ax = i === 0 ? px + 36 : pos[i - 1].x;
        let ay = i === 0 ? py + 36 : pos[i - 1].y;
        if (leaving) {
          ax = innerWidth + 120;
          ay = innerHeight + 80;
        } else if (last && t < rebelUntil) {
          ax = innerWidth - px;
          ay = innerHeight - py;
        }
        const dx = ax - p.x;
        const dy = ay - p.y;
        const d = Math.hypot(dx, dy) || 1;
        const reach = i === 0 || leaving ? 0 : 42;
        const f = leaving ? 0.05 : last && t < rebelUntil ? 0.05 : 0.14;
        if (d > reach) {
          p.x += (dx - (dx / d) * reach) * f;
          p.y += (dy - (dy / d) * reach) * f;
        }
        const tilt = Math.max(-18, Math.min(18, dx * 0.2));
        k.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
      });
      const allGone = leaving && pos.every((p) => p.x > innerWidth + 60 || p.y > innerHeight + 50);
      if (allGone || t - start > stay + 6000) {
        layer.remove();
        visiting = false;
        setTimeout(visit, rand(70000, 110000));
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  setTimeout(visit, rand(10000, 18000));
}

export function startDelight() {
  tabMissesYou();
  oddParade();
  bottomPeek();
  // familyVisits(); kept for later, switched off by request
}
