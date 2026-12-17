# Site refinement, December 2026

A record of what changed in the refinement pass, why, what was left alone, and what the founders still need to supply.

## Audit

**Working, kept as is**
- The headline "Odd people, building meaningful things." and the swelling letters.
- "From a name to a thing in your hand." and "Most projects need more than one of these. That's why we're one team."
- "Three designers who chose each other."
- The six manifesto beliefs and their wording.
- Play: three games that already worked on touch (tap to spot, roll and download, tap or drag to stamp).
- The type page, the glass system, the colour palette, the footer.

**Not working**
- The hero description said "products, brands and websites". It didn't mention industrial design, and "products" was ambiguous.
- The nav label "Make" didn't say what the section was.
- Digital products and Websites read as the same service: both talked about screens.
- On About, the three people looked identical: same title, a kin in a box, nothing personal.
- The manifesto read as beliefs only, with nothing about what a client actually gets.
- The form forced visitors to pick a category; there was no "not sure" option.
- The type page specs were left over from an earlier type setting (weight 500 headings) and didn't match the site.
- The hero hint said "Click" on phones.
- On phones, Play's two buttons in Make your oddkin stacked at uneven widths.
- On the homepage, nothing in the nav lit up while you were in the services section.

## Changes

**Priority 1: positioning**
- Hero description: "An independent studio of kindred misfits, making brands, digital products, websites and physical things." It combines option B's voice with option A's list, so industrial design is named in the first screen.
- The nav says "What we do" instead of "Make". It is the only nav item that points into the homepage, so it now gets the same active pill as the page links while its section is on screen. The section's visual identity is unchanged, and old `#make` links still land on it.
- The hero's second button is "What we do". The footer gained the same link.
- Service copy rewritten in site.ts:
  - **Digital products** are tools people use to get something done.
  - **Websites** are where people meet you first: story, explanation, getting in touch.
  - Industrial design now runs all the way to supplier files.

**Priority 2: people**
- The About layout stays as it was: three straight glass tiles, with kin standing in until photos arrive. (A staggered, tilted version was tried and dropped.)
- Each person has fields for a photo, an intro, interests and a personal link. They appear under the name as soon as they're filled in, and nothing shows while they're empty.

**Priority 3: character**
- One new moment, in the services section, which carries the "one team" line. The four kin behind the cards rise together when the section first arrives, and again whenever you point at "That's why we're one team". It turns off under reduced motion.
- Each manifesto belief now has an "In practice" line saying what it means for a client. For example, Small by design: "You talk directly to the designers making your thing, from the first call to the last file."

**Priority 4: polish**
- Form title: "Tell us what you're making". Added the "Other or not sure yet" choice, and a placeholder that prompts for the useful details.
- The hero, About and Manifesto calls to action now read "Tell us what you're making". The nav keeps "Say hello" because it's short enough for the bar.
- Anchor jumps now stop below the sticky nav.
- Type page specs and rules match the actual type.
- Touch wording in the hero hint, and equal-width Play buttons on phones.

## Deliberately left alone
- Layout, palette, type, glass treatment and the order of homepage sections. The flow already runs who we are, what we do, proof (work), how we think, play, contact.
- The Work section, which is being built separately.
- The games' mechanics. They already worked with touch and keyboard; only the layout was adjusted.
- No new sections, games or experiments.

## Needs founder input
- **About, for each of Athul, Ashfaque and Annuai:**
  - a portrait (4:5, at least 800 × 1000, in `public/team/`);
  - a one- or two-line intro in their own voice;
  - three or four interests;
  - a personal site, if any.

  All of these go in `team` in `src/site.ts`.
- **Roles:** are all three "Designer", or should each have a more specific role?
- **Manifesto:** check that the "In practice" lines are true of how you work. They make promises to clients.
- **Copy:** check the service copy, especially the Industrial design deliverables.

## Odd elements (December 2026)
Ten small odd elements were proposed. All ten are shown where they would live on `/odd`, an unlinked page hidden from search like `/ideas`.
- **Live:**
  - The kin keep studio hours: between midnight and six local time, the hero kin doze with their lids down.
  - A note in the browser console.
  - Selection colours that change with the section: orange on yellow, yellow in the orange and dark bands.
  - The 404 page is unchanged apart from an added "Or play a game with the kin" button.
- **Kept for later, on /odd only:** the crooked Industrial design card, Pip on the band's edge, "Small by design." set small, kin watching the email address, the family thank-you, an alternative 404, and a shorter tab title. Their code lives in `src/components/odd/reference/` and the page's own styles, and none of it loads on the site's pages.

The homepage hero now fills the first screen on every size: the headline at the top, the kin shelf on the bottom edge, and nothing below it showing.

## Text trimmed back (December 2026)
After the refinement the site carried noticeably more text than before, so it was cut back to roughly the earlier length, keeping the meaning:
- Service descriptions are one sentence each again, and their deliverable lists are shorter. Digital products are still "Tools that solve one problem well." and websites "Where people meet you first."
- The manifesto's "In practice" lines are gone. "Small by design." already says that you work directly with the people doing the work.
- The form's wording is back to the original; the extra option is now just "Not sure yet".
- Hero description: "A small studio of kindred misfits making brands, digital products, websites and objects."
