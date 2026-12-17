export const site = {
  name: 'oddkin',
  email: 'hello@oddkin.in',
  tagline: 'Odd people, building meaningful things.',
  description: 'An independent studio of kindred misfits, making brands, digital products, websites and physical things.',
  url: 'https://www.oddkin.in',
  // Web3Forms access key for the Say hello form (free, from web3forms.com, sent to hello@oddkin.in).
  // It is public by design. If it is ever emptied, the form opens the visitor's mail app with their answers filled in.
  web3formsKey: '99e5a311-8a14-4e85-b06e-d2c463381a33',
};

// practice: what each belief means for a client, day to day. Founders: check these read true.
export const manifesto = [
  { title: 'Odd on purpose.', body: "Each of us was the one who didn’t quite fit. We stopped trying to. Different is where the good ideas live.", practice: 'We’ll show you the obvious answer and the odd one, and tell you which we’d pick.' },
  { title: 'Kin, not a company.', body: 'We chose each other. We work like family: honest, loud when it matters, always on the same side.', practice: 'You’ll hear what we really think, including when we disagree with you.' },
  { title: 'Meaning before making.', body: "We ask why before we ask how. If a thing doesn’t need to exist, we’ll say so, and we won’t make it.", practice: 'Every project starts with what it’s for and who it’s for, before anyone opens a design file.' },
  { title: 'Small by design.', body: 'The people you meet are the people who do the work. No hand-offs, no layers, no one lost in translation.', practice: 'You talk directly to the designers making your thing, from the first call to the last file.' },
  { title: 'Craft is respect.', body: 'For the people who will use it and the people who pay for it. The last two percent is where we live.', practice: 'We check the details most people won’t notice: spacing, edge cases, tolerances, the screen nobody asked about.' },
  { title: 'Leave it better.', body: 'For the client, for the people who use it, for the planet, and for the next odd one who wants in.', practice: 'You get files, systems and notes you can keep using without us.' },
];

export const disciplines = [
  {
    name: 'Brand identity', shape: 'circle',
    line: 'A name, a face and a voice that hold together.',
    body: 'We start with who you are and who you’re for, then make the name, the logo, the type, the colour and the rules that keep it all consistent wherever it turns up.',
    deliverables: ['Brand strategy', 'Naming', 'Logo and marks', 'Type and colour', 'Brand guidelines', 'Launch assets'],
  },
  {
    name: 'Digital products', shape: 'pill',
    line: 'Tools that solve one problem well.',
    body: 'Apps, platforms and software people use to get something done. We work out what the product should do, how people move through it, and every screen and component it needs.',
    deliverables: ['Product strategy', 'Research', 'User flows', 'Prototypes', 'Interface design', 'Design systems'],
  },
  {
    name: 'Websites', shape: 'arch',
    line: 'Where people meet you first.',
    body: 'Sites that explain what you do, tell your story and get the right people in touch. Designed and coded by the same people, so nothing gets lost between the two.',
    deliverables: ['Site strategy', 'Structure and copy', 'Design', 'Front-end build', 'CMS setup', 'Launch'],
  },
  {
    name: 'Industrial design', shape: 'odd',
    line: 'Objects you can hold, use, drop and keep.',
    body: 'Physical products from the first sketch to files a factory can build from: form, materials, mechanics and finish, designed alongside the brand and the app that come with them.',
    deliverables: ['Concept sketches', 'Form studies', '3D CAD', 'Prototypes', 'Colour, material and finish', 'Supplier files'],
  },
] as const;

// The people. Each one has a kin standing in until their own details arrive. Fill these in and the About page shows them:
//   photo: a portrait in public/team/, e.g. '/team/athul.jpg' (4:5, at least 800 x 1000)
//   intro: one or two lines in their own voice: what they're drawn to, what they like making. Not a LinkedIn bio.
//   interests: a few short things they're good at or into, e.g. ['Form', 'Prototyping']
//   link: their own site or portfolio, e.g. { label: 'athul.design', href: 'https://athul.design' }
export type Person = {
  name: string;
  role: string;
  shape: 'circle' | 'tri' | 'pill' | 'arch' | 'odd';
  photo?: string;
  intro?: string;
  interests?: string[];
  link?: { label: string; href: string };
};
export const team: Person[] = [
  { name: 'Athul', role: 'Designer', shape: 'circle' },
  { name: 'Ashfaque', role: 'Designer', shape: 'tri' },
  { name: 'Annuai', role: 'Designer', shape: 'pill' },
];
