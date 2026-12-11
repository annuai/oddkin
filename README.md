# oddkin

The first prototype of the oddkin studio site. Astro, static, no framework runtime, fonts self-hosted.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Deploy to Vercel (free plan)

1. Push this folder to a GitHub repo.
2. In Vercel, "Add New Project", import the repo. Vercel detects Astro; keep the defaults (build `npm run build`, output `dist`).
3. Add the domain `oddkin.in` under Project, Settings, Domains.

## Where things live

- `src/site.ts`: email, tagline, the manifesto, the five disciplines. Edit copy here.
- `src/styles/tokens.css`: the design system (colour, type, spacing, motion tokens).
- `src/styles/global.css`: page styles.
- `src/scripts/kin.ts`: the five kin shapes, used by the hero, the list and the two games in the Play section (a bit of fun on the site, not a service).
- `src/components/Logo.astro`: the studio's logo (source file in `src/assets/oddkin-logo-original.svg`) plus the kin hover swap. `public/favicon.svg`: the orange o.
- `src/components/SpotTheOdd.astro`, `src/components/MakeKin.astro`: the two Play-section games.
- `MANIFESTO.md`: the manifesto as plain text.
- `src/pages/type.astro`: the type document (/type): roles, widths, rules and the faces Archivo beat.
- `src/scripts/delight.ts`: small things on every page. A kin always peeks up when you reach the bottom of a page and sometimes when you stop scrolling mid-page (the family following the pointer is written but switched off, kept for later), the tab title misses you when you leave, and typing “odd” starts a parade. Text selects in riso pink.
- `src/components/StampKin.astro`: the third toy in Play, stamping the kin in riso ink. The hero headline letters widen and thicken near the pointer.
- `src/pages/kintest.astro`: the kin in clay and flat, side by side (/kintest). The site uses flat.
- `src/pages/ideas.astro`: eleven interaction ideas to choose from (/ideas). Not linked from the site.

## Brand in one paragraph

oddkin is a family of five shapes (Bo the blue circle, Dot the lilac arch, Pip the mint triangle, Lu the pink pill) plus one that doesn't fit: Ziggy, a tilted orange square. The logo is solid ink letters with one orange o; that orange is the site's accent. Hover the logo and the kin run in to replace it. Everything is set in one family, Archivo (weights 400, 500, 800; widths 100 and 125), documented at /type. The ground is bright lemon paper with riso grain and deep indigo ink. Colour comes in blocks down the page: an electric blue band for the statement (we are all 90s kids), a hot pink ticker with the kin as full stops, the ink manifesto, and an orange panel to say hello. Every colour is a token in `src/styles/tokens.css`.
