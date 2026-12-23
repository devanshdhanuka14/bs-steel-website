// Every steel on the site. To add a grade, copy one block and edit it:
// its page, its card, the search, the menu, the footer and the form all update.

export type Row = [label: string, value: string];

export interface Grade {
  slug: string; // page address: /grades/<slug>/
  name: string;
  menuName?: string; // longer name for menus, if needed
  title: string; // heading on the grade page
  group: 'doosan' | 'other';
  type: string;
  alsoKnownAs: string; // "Improved from" for Doosan, "Also known as" for the rest
  hardness?: string;
  shortUse: string; // homepage table
  intro: string;
  points: string[];
  pointsHeading: string;
  uses: string[];
  mechanical?: Row[];
  composition?: Row[];
  compositionNote?: string;
  compositionHeading?: string;
  roundsComposition?: Row[]; // when round bars follow a different standard
  roundsNote?: string;
  sizeAsk?: string; // what to send for a price
  equivalents: Row[];
  welding?: Row[];
  next: { heading: string; html: string };
}

const pwht: Row = ['PWHT, if polishing or etching', '500 to 600 °C for 1 to 2 hours, cooled at 50 °C/hr or slower'];
const link = (slug: string, text: string) => `<a href="/grades/${slug}/">${text}</a>`;

export const grades: Grade[] = [
  // ---------- Doosan ----------
  {
    slug: 'hp4a-d1',
    name: 'HP4A(D1)',
    title: 'HP4A(D1)',
    group: 'doosan',
    type: 'Plastic mould steel',
    alsoKnownAs: '1.2311',
    hardness: '28 to 32 HRC',
    shortUse: 'Cores, cavities, mass production moulds',
    intro:
      'HP4A(D1) is a pre-hardened plastic mould steel from Doosan Enerbility, improved from 1.2311. It is the general purpose choice for cores and cavities, and it is easy to machine.',
    pointsHeading: 'Why toolrooms use it',
    points: [
      "Machines very well. In Doosan's cutting test the tool lasted about twice as long as on 1.2311.",
      'Even hardness through the block',
      'Clean steel that takes photo-etching well',
      'Can be repair welded',
    ],
    uses: ['Cores and cavities', 'General moulds for mass production'],
    mechanical: [
      ['Surface hardness', '28 to 32 HRC'],
      ['Yield strength', '650 to 800 N/mm²'],
      ['Tensile strength', '800 to 900 N/mm²'],
      ['Supplied', 'Pre-hardened'],
    ],
    composition: [
      ['Carbon (C)', '0.25 to 0.35'],
      ['Nickel (Ni)', '0.20 to 0.50'],
      ['Chromium (Cr)', '1.00 to 1.50'],
      ['Molybdenum (Mo)', '0.20 to 0.40'],
    ],
    compositionNote: 'Doosan also adds special alloying elements.',
    equivalents: [['DIN', '1.2311'], ['AISI', '4140'], ['JIS', 'SCM440']],
    welding: [
      ['Filler rod (AWS)', 'ER80S-B2 or ER80S-G'],
      ['Preheat', '250 to 350 °C'],
      ['Post heat', '330 to 370 °C, 30 min per inch, then cool slowly'],
      pwht,
    ],
    next: {
      heading: 'Need something harder?',
      html: `${link('hp4ma-d2', 'HP4MA(D2)')} is supplied at 31 to 34 HRC, and ${link('hp4ma-d2-hh', 'HP4MA(D2)_HH')} at 35 to 39 HRC.`,
    },
  },
  {
    slug: 'hp4ma-d2',
    name: 'HP4MA(D2)',
    title: 'HP4MA(D2)',
    group: 'doosan',
    type: 'Plastic mould steel',
    alsoKnownAs: '1.2738',
    hardness: '31 to 34 HRC',
    shortUse: 'Bumper moulds and higher hardness moulds',
    intro:
      'HP4MA(D2) is a pre-hardened plastic mould steel from Doosan Enerbility, improved from 1.2738 and P20. The hardness stays even from the surface to the centre, so it suits deep cavities and large moulds.',
    pointsHeading: 'Why toolrooms use it',
    points: [
      "Machines well. In Doosan's cutting test the tool lasted about twice as long as on 1.2738.",
      'Good wear resistance for long production runs',
      'Clean steel that takes photo-etching well',
      'Can be repair welded',
    ],
    uses: ['Car bumper moulds', 'Moulds that need higher hardness', 'General moulds for mass production'],
    mechanical: [
      ['Surface hardness', '31 to 34 HRC'],
      ['Yield strength', '750 to 900 N/mm²'],
      ['Tensile strength', '900 to 1100 N/mm²'],
      ['Supplied', 'Pre-hardened'],
    ],
    composition: [
      ['Carbon (C)', '0.25 to 0.35'],
      ['Nickel (Ni)', '0.20 to 0.50'],
      ['Chromium (Cr)', '1.50 to 2.00'],
      ['Molybdenum (Mo)', '0.30 to 0.60'],
    ],
    compositionNote: 'Doosan also adds special alloying elements.',
    equivalents: [['DIN', '1.2738'], ['AISI', 'P20'], ['JIS', 'SNCM']],
    welding: [
      ['Filler rod (AWS)', 'ER80S-B2, ER80S-G or ER90S-B3'],
      ['Preheat', '200 to 300 °C'],
      ['Post heat', '300 to 340 °C, 30 min per inch, then cool slowly'],
      pwht,
    ],
    next: {
      heading: 'Need something softer or harder?',
      html: `${link('hp4a-d1', 'HP4A(D1)')} is supplied at 28 to 32 HRC. ${link('hp4ma-d2-hh', 'HP4MA(D2)_HH')} is the same family at 35 to 39 HRC. For a higher polish, look at ${link('dpx1', 'DPX1')}.`,
    },
  },
  {
    slug: 'hp4ma-d2-hh',
    name: 'HP4MA(D2)_HH',
    title: 'HP4MA(D2)_HH',
    group: 'doosan',
    type: 'Plastic mould steel',
    alsoKnownAs: '1.2738',
    hardness: '35 to 39 HRC',
    shortUse: 'High hardness with a good polish',
    intro:
      'HP4MA(D2)_HH is the high hardness version of HP4MA(D2). It comes pre-hardened to 35 to 39 HRC, so the mould lasts longer and takes a better polish.',
    pointsHeading: 'Why toolrooms use it',
    points: [
      "Machines well for its hardness. In Doosan's cutting test the tool lasted about twice as long as on improved 2738.",
      'Uniform hardness through the block',
      'Polishes better than HP4MA(D2)',
      'Good wear resistance and photo-etching',
    ],
    uses: ['Moulds for long production runs', 'Moulds that need a good polish', 'Textured and photo-etched parts'],
    mechanical: [
      ['Surface hardness', '35 to 39 HRC'],
      ['Yield strength', '830 to 1050 N/mm²'],
      ['Tensile strength', '1020 to 1250 N/mm²'],
      ['Supplied', 'Pre-hardened'],
    ],
    composition: [
      ['Carbon (C)', '0.25 to 0.35'],
      ['Nickel (Ni)', '0.40 to 0.90'],
      ['Chromium (Cr)', '1.50 to 2.10'],
      ['Molybdenum (Mo)', '0.30 to 0.70'],
    ],
    compositionNote: 'Doosan also adds special alloying elements.',
    equivalents: [['DIN', '1.2738'], ['AISI', 'P20'], ['JIS', 'SNCM']],
    welding: [
      ['Filler rod (AWS)', 'ER90S-B3'],
      ['Preheat', '200 to 300 °C'],
      ['Post heat', '300 to 340 °C, 1 hour per 50 mm, then cool slowly'],
      pwht,
    ],
    next: {
      heading: 'Need a higher polish?',
      html: `${link('dpx1', 'DPX1')} is remelted (ESR) for a cleaner steel, and it is supplied at 38 to 43 HRC.`,
    },
  },
  {
    slug: 'dpx1',
    name: 'DPX1',
    title: 'DPX1',
    group: 'doosan',
    type: 'Plastic mould steel',
    alsoKnownAs: '1.2738 HH',
    hardness: '38 to 43 HRC',
    shortUse: 'High polish and high strength moulds',
    intro:
      'DPX1 is a pre-hardened mould steel that Doosan remelts (electro slag remelting, or ESR) to make it cleaner and more uniform. Use it where the mould needs high polish, high hardness and high strength together.',
    pointsHeading: 'Why toolrooms use it',
    points: [
      'Polishes to a very smooth surface',
      'Even hardness and fine structure from surface to centre',
      'Machines well for its hardness, with less tool wear',
      'Very low segregation, so photo-etching comes out even',
      'Good repair weldability',
    ],
    uses: ['Moulds with a high polish', 'High hardness and high strength moulds', 'Textured and photo-etched parts'],
    mechanical: [
      ['Surface hardness', '38 to 43 HRC'],
      ['Yield strength', '950 to 1200 N/mm²'],
      ['Tensile strength', '1150 to 1400 N/mm²'],
      ['Supplied', 'Pre-hardened, ESR'],
    ],
    equivalents: [['DIN', '1.2738 HH'], ['AISI', 'P20 HH'], ['JIS', 'SNCM']],
    welding: [
      ['Filler rod (AWS)', 'ER90S-B3'],
      ['Preheat', '200 to 300 °C'],
      ['Post heat', '270 to 370 °C, 1 hour per 50 mm, then cool slowly'],
      pwht,
    ],
    next: {
      heading: 'Do not need this much polish?',
      html: `${link('hp4ma-d2-hh', 'HP4MA(D2)_HH')} at 35 to 39 HRC is the next step down.`,
    },
  },

  // ---------- Other steels ----------
  {
    slug: 'c45',
    name: 'C45',
    menuName: 'C45 plates and rounds',
    title: 'C45 carbon steel',
    group: 'other',
    type: 'Carbon steel',
    alsoKnownAs: '1.0503, AISI 1045',
    shortUse: 'Machine parts, shafts, base plates',
    intro:
      'C45 is a medium carbon steel with about 0.45% carbon. It is stronger than mild steel, machines well and costs less than alloy steel, which is why it is used for so many general engineering parts. We supply it as plates and as round bars.',
    pointsHeading: 'Good to know',
    points: [
      'The surface can be flame or induction hardened',
      'It hardens mostly near the surface, so choose 4140 for thick parts that need strength right through',
      'Preheat before welding, because of the carbon content',
    ],
    uses: ['Mould base plates and die bolsters', 'Shafts, pins and couplings', 'Machine parts and fixtures'],
    composition: [
      ['Carbon (C)', '0.42 to 0.50'],
      ['Manganese (Mn)', '0.50 to 0.80'],
      ['Silicon (Si)', '0.40 max'],
      ['Phosphorus (P)', '0.045 max'],
      ['Sulphur (S)', '0.045 max'],
    ],
    compositionHeading: 'Chemical composition, plates',
    compositionNote: 'As per EN 10083-2. Our plates are certified to SAE 1045 (ASTM A830).',
    roundsComposition: [
      ['Carbon (C)', '0.40 to 0.50'],
      ['Manganese (Mn)', '0.60 to 0.90'],
      ['Silicon (Si)', '0.10 to 0.35'],
      ['Phosphorus (P)', '0.035 max'],
      ['Sulphur (S)', '0.035 max'],
    ],
    roundsNote: 'As per IS 1875, grade 45C8.',
    sizeAsk: 'For plates, send the thickness, width and length. For rounds, send the diameter and length.',
    equivalents: [['DIN / EN number', '1.0503'], ['AISI / SAE', '1045'], ['JIS', 'S45C'], ['BS', '080M46'], ['IS', '45C8']],
    next: {
      heading: 'Need more strength?',
      html: `${link('4140', '4140 round bars')} are tougher and harden deeper. For parts with a hard surface and a tough core, look at ${link('20mncr5', '20MnCr5')}, ${link('16mncr5', '16MnCr5')} or ${link('en36c', 'EN36C')}.`,
    },
  },
  {
    slug: 'p20',
    name: 'P20',
    menuName: 'P20 / 1.2311',
    title: 'P20 (1.2311) mould steel',
    group: 'other',
    type: 'Mould steel',
    alsoKnownAs: '1.2311',
    shortUse: 'Moulds, mould bases, die holders',
    intro:
      'P20, or 1.2311, is the standard plastic mould steel. It is normally supplied pre-hardened, so the mould can be machined and put to use without another heat treatment.',
    pointsHeading: 'Good to know',
    points: [
      'Machines well in the pre-hardened condition',
      'Can be polished and photo-etched',
      'In very thick blocks the core is softer than the surface, so use 1.2738 there',
    ],
    uses: ['Plastic injection moulds', 'Mould bases and frames', 'Die holders and tool holders'],
    composition: [
      ['Carbon (C)', '0.35 to 0.45'],
      ['Silicon (Si)', '0.20 to 0.40'],
      ['Manganese (Mn)', '1.30 to 1.60'],
      ['Chromium (Cr)', '1.80 to 2.10'],
      ['Molybdenum (Mo)', '0.15 to 0.25'],
    ],
    compositionNote: 'Standard values for 1.2311.',
    equivalents: [['DIN / EN number', '1.2311'], ['DIN name', '40CrMnMo7'], ['AISI', 'P20'], ['Usual hardness', '29 to 36 HRC']],
    next: {
      heading: 'Making a bigger or better mould?',
      html: `For thick blocks look at ${link('p20-ni', 'P20+Ni (1.2738)')}. For longer tool life and cleaner steel, look at Doosan ${link('hp4a-d1', 'HP4A(D1)')}, which is improved from 1.2311.`,
    },
  },
  {
    slug: 'p20-ni',
    name: 'P20+Ni',
    menuName: 'P20+Ni / 1.2738',
    title: 'P20+Ni (1.2738) mould steel',
    group: 'other',
    type: 'Mould steel',
    alsoKnownAs: '1.2738',
    shortUse: 'Larger moulds that need even hardness',
    intro:
      'P20+Ni, or 1.2738, is P20 with about 1% nickel added. The nickel helps the steel harden evenly right through, so it is the better choice for thick blocks and deep cavities.',
    pointsHeading: 'Good to know',
    points: [
      'More uniform hardness than P20 in thick sections',
      'Machines and polishes well',
      'Normally supplied pre-hardened',
    ],
    uses: ['Large injection moulds', 'Bumper and automotive moulds', 'Deep cavities'],
    composition: [
      ['Carbon (C)', '0.35 to 0.45'],
      ['Silicon (Si)', '0.20 to 0.40'],
      ['Manganese (Mn)', '1.30 to 1.60'],
      ['Chromium (Cr)', '1.80 to 2.10'],
      ['Molybdenum (Mo)', '0.15 to 0.25'],
      ['Nickel (Ni)', '0.90 to 1.20'],
    ],
    compositionNote: 'Standard values for 1.2738.',
    equivalents: [['DIN / EN number', '1.2738'], ['DIN name', '40CrMnNiMo8-6-4'], ['AISI', 'P20+Ni'], ['Usual hardness', '280 to 325 HB, about 30 to 34 HRC']],
    next: {
      heading: 'Want the Doosan version?',
      html: `${link('hp4ma-d2', 'HP4MA(D2)')} is improved from 1.2738. ${link('hp4ma-d2-hh', 'HP4MA(D2)_HH')} is the harder version, at 35 to 39 HRC.`,
    },
  },
  {
    slug: '4140',
    name: '4140 rounds',
    menuName: '4140 round bars',
    title: '4140 round bars',
    group: 'other',
    type: 'Alloy steel',
    alsoKnownAs: '1.7225, 42CrMo4',
    shortUse: 'Shafts, spindles, bolts',
    intro:
      '4140 is a chromium molybdenum alloy steel. It is stronger and tougher than C45, and it hardens deeper, so thicker parts keep their strength. We supply it as round bars.',
    pointsHeading: 'Good to know',
    points: [
      'Usually hardened and tempered to the strength the part needs',
      'The surface can be induction hardened or nitrided',
      'Preheat before welding and cool slowly',
    ],
    uses: ['Shafts, spindles and axles', 'Bolts and studs', 'Gears and couplings'],
    composition: [
      ['Carbon (C)', '0.38 to 0.43'],
      ['Silicon (Si)', '0.15 to 0.30'],
      ['Manganese (Mn)', '0.75 to 1.00'],
      ['Chromium (Cr)', '0.80 to 1.10'],
      ['Molybdenum (Mo)', '0.15 to 0.25'],
      ['Phosphorus (P)', '0.035 max'],
      ['Sulphur (S)', '0.035 max'],
    ],
    compositionNote: 'SAE 4140, as per our mill test certificate.',
    sizeAsk: 'Send the diameter, length and number of pieces.',
    equivalents: [['DIN / EN number', '1.7225'], ['DIN name', '42CrMo4'], ['JIS', 'SCM440'], ['BS', 'EN19']],
    next: {
      heading: 'Making gears?',
      html: `For a hard surface with a tough core, look at the case hardening steels: ${link('20mncr5', '20MnCr5')}, ${link('16mncr5', '16MnCr5')} and ${link('en36c', 'EN36C')}. For simpler parts, ${link('c45', 'C45')} costs less.`,
    },
  },
  {
    slug: 'en36c',
    name: 'EN36C',
    title: 'EN36C case hardening steel',
    group: 'other',
    type: 'Case hardening',
    alsoKnownAs: '3.5% nickel steel',
    shortUse: 'Heavy duty gears, crankshafts',
    intro:
      'EN36C is a case hardening steel with about 3.5% nickel, plus chromium and molybdenum. After carburising it has a very hard surface over a strong, tough core, so it suits parts that take heavy loads and shocks.',
    pointsHeading: 'Good to know',
    points: [
      'Machine first, then carburise, harden and temper',
      'High nickel gives a tougher core than the MnCr5 grades',
      'Suits larger and heavily loaded sections',
    ],
    uses: ['Heavy duty gears and pinions', 'Crankshafts and connecting rods', 'Shafts and couplings'],
    composition: [
      ['Carbon (C)', '0.12 to 0.18'],
      ['Silicon (Si)', '0.10 to 0.35'],
      ['Manganese (Mn)', '0.30 to 0.60'],
      ['Nickel (Ni)', '3.00 to 3.75'],
      ['Chromium (Cr)', '0.60 to 1.10'],
      ['Molybdenum (Mo)', '0.10 to 0.25'],
    ],
    compositionNote: 'Standard values for EN36C.',
    sizeAsk: 'Send the size, length and number of pieces.',
    equivalents: [['BS', 'EN36C'], ['AISI, nearest', '9310']],
    next: {
      heading: 'Lighter loads?',
      html: `${link('20mncr5', '20MnCr5')} and ${link('16mncr5', '16MnCr5')} are the usual choice for ordinary gears and pins.`,
    },
  },
  {
    slug: '20mncr5',
    name: '20MnCr5',
    title: '20MnCr5 case hardening steel',
    group: 'other',
    type: 'Case hardening',
    alsoKnownAs: '1.7147, AISI 5120',
    shortUse: 'Gears, pins, cardan joints',
    intro:
      '20MnCr5 is a manganese chromium case hardening steel. After carburising and hardening, the surface is hard and wear resistant while the core stays tough.',
    pointsHeading: 'Good to know',
    points: [
      'Machine first, then carburise and harden',
      'Surface hardness of about 58 to 60 HRC after case hardening',
      'Hardens a little deeper than 16MnCr5',
    ],
    uses: ['Gears and pinions', 'Pins and cardan joints', 'Shafts that need a hard surface'],
    composition: [
      ['Carbon (C)', '0.15 to 0.20'],
      ['Silicon (Si)', '0.40 max'],
      ['Manganese (Mn)', '1.10 to 1.30'],
      ['Chromium (Cr)', '0.95 to 1.15'],
      ['Phosphorus (P)', '0.035 max'],
      ['Sulphur (S)', '0.035 max'],
    ],
    compositionNote: 'As per our mill test certificate.',
    sizeAsk: 'Send the size, length and number of pieces.',
    equivalents: [['DIN / EN number', '1.7147'], ['AISI / SAE', '5120'], ['JIS', 'SMnC420H']],
    next: {
      heading: 'Other case hardening steels',
      html: `${link('16mncr5', '16MnCr5')} is a close alternative for smaller parts. ${link('en36c', 'EN36C')} is the one for heavy loads.`,
    },
  },
  {
    slug: '16mncr5',
    name: '16MnCr5',
    title: '16MnCr5 case hardening steel',
    group: 'other',
    type: 'Case hardening',
    alsoKnownAs: '1.7131, AISI 5115',
    shortUse: 'Gears, pinions, bushes',
    intro:
      '16MnCr5 is one of the most common case hardening steels. It machines easily when soft, and after carburising and hardening it has a wear resistant surface over a tough core.',
    pointsHeading: 'Good to know',
    points: [
      'Machine first, then carburise and harden',
      'Good for small and medium parts',
      '20MnCr5 hardens a little deeper, so use it for bigger parts',
    ],
    uses: ['Gears and pinions', 'Bushes and pins', 'Small shafts'],
    composition: [
      ['Carbon (C)', '0.14 to 0.20'],
      ['Silicon (Si)', '0.40 max'],
      ['Manganese (Mn)', '1.00 to 1.30'],
      ['Chromium (Cr)', '0.95 to 1.15'],
      ['Phosphorus (P)', '0.025 max'],
      ['Sulphur (S)', '0.035 max'],
    ],
    compositionNote: 'As per our mill test certificate.',
    sizeAsk: 'Send the size, length and number of pieces.',
    equivalents: [['DIN / EN number', '1.7131'], ['AISI / SAE', '5115']],
    next: {
      heading: 'Other case hardening steels',
      html: `${link('20mncr5', '20MnCr5')} hardens a little deeper. ${link('en36c', 'EN36C')} is the one for heavy loads.`,
    },
  },
];

export const doosan = grades.filter((g) => g.group === 'doosan');
export const others = grades.filter((g) => g.group === 'other');
export const menuLabel = (g: Grade) => g.menuName ?? g.name;
