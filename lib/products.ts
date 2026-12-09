export type Product = {
  slug: 'pks-charcoal' | 'copra';
  name: string;
  short: string;
  kicker: string;
  summary: string;
  lead: string;
  photo: string;
  accent: string;
  facts: { value: string; label: string }[];
  specs: [string, string][];
  forms: { title: string; text: string }[];
  uses: { title: string; text: string; icon: string }[];
  steps: { title: string; text: string }[];
  packing: { title: string; text: string }[];
};

export const products: Product[] = [
  {
    slug: 'pks-charcoal',
    name: 'PKS Charcoal',
    short: 'Palm Kernel Shell Charcoal',
    kicker: 'Energy & carbon',
    summary:
      'Dense, high-carbon charcoal carbonised from palm kernel shells — a clean, consistent feedstock for activated carbon, industrial fuel and BBQ.',
    lead:
      'Palm kernel shells are collected from Philippine palm oil mills, carbonised under controlled conditions and screened to size. The result is a hard, low-ash charcoal with a high calorific value and very little dust.',
    photo: '/photos/pks-shells.webp',
    accent: '#ff7a1a',
    facts: [
      { value: '6,500+', label: 'kcal/kg typical GCV' },
      { value: '≤ 8%', label: 'ash content' },
      { value: '≥ 70%', label: 'fixed carbon' },
      { value: '≤ 8%', label: 'moisture' },
    ],
    specs: [
      ['Raw material', 'Palm kernel shell (Elaeis guineensis), Philippine origin'],
      ['Fixed carbon', '70% min (typical 72–80%)'],
      ['Ash content', '8% max (typical 4–7%)'],
      ['Volatile matter', '22% max'],
      ['Moisture', '8% max'],
      ['Calorific value (GCV)', '6,500 kcal/kg min'],
      ['Size options', '3–8 mm · 8–15 mm · 15–25 mm · custom screening'],
      ['Appearance', 'Black, hard, glossy fracture, low dust'],
      ['Documents', 'Certificate of analysis · Certificate of origin · Packing list · B/L'],
    ],
    forms: [
      { title: 'Granular 3–8 mm', text: 'Fine grade for activated-carbon feedstock and filtration media.' },
      { title: 'Medium 8–15 mm', text: 'All-round grade for industrial burners, blends and briquette binders.' },
      { title: 'Lump 15–25 mm', text: 'Coarse lump for BBQ, metallurgy and high-temperature furnaces.' },
    ],
    uses: [
      { icon: 'filter', title: 'Activated carbon', text: 'A hard, micro-porous precursor prized for water, air and gold-recovery carbon.' },
      { icon: 'flame', title: 'Industrial fuel', text: 'High energy density for kilns, boilers and furnaces with low smoke.' },
      { icon: 'grill', title: 'BBQ & briquettes', text: 'Clean-burning base for premium BBQ and shisha charcoal blends.' },
      { icon: 'factory', title: 'Metallurgy', text: 'A carbon source and reductant for smelting and foundry operations.' },
      { icon: 'sprout', title: 'Biochar & soil', text: 'Stable carbon for soil conditioning and carbon-removal programmes.' },
    ],
    steps: [
      { title: 'Collect', text: 'Palm kernel shells are sourced from oil mills and checked for stones and fibre.' },
      { title: 'Dry', text: 'Shells are air-dried so carbonisation is even and yield stays high.' },
      { title: 'Carbonise', text: 'Controlled low-oxygen burn drives off volatiles and locks in carbon.' },
      { title: 'Cool & screen', text: 'Charcoal is cooled in sealed chambers, then screened to your size range.' },
      { title: 'Test & pack', text: 'Lot is sampled, analysed and packed in labelled, moisture-proof bags.' },
    ],
    packing: [
      { title: '25 kg PP bags', text: 'Palletised and stretch-wrapped for retail or blending lines.' },
      { title: '50 kg PP bags', text: 'Double-stitched, moisture-lined, loaded by hand or by pallet.' },
      { title: '1 MT jumbo bags', text: 'Bulk bags with liner for industrial buyers and port handling.' },
      { title: 'Container loads', text: 'Approx. 10–12 MT per 20′ and 22–25 MT per 40′ HC, depending on size and packing.' },
    ],
  },
  {
    slug: 'copra',
    name: 'Copra',
    short: 'Dried Coconut Kernel',
    kicker: 'Agri-commodity',
    summary:
      'Sun- and hot-air-dried coconut kernel from Philippine groves — the oil-rich raw material behind coconut oil, soaps, foods and oleochemicals.',
    lead:
      'Copra is the dried meat of mature coconuts. We source milling-grade copra from Philippine coconut-growing provinces, graded for moisture, oil content and free fatty acids, and shipped under the right documentation for your destination.',
    photo: '/photos/copra-bag.webp',
    accent: '#e6c619',
    facts: [
      { value: '62%+', label: 'oil content' },
      { value: '≤ 6%', label: 'moisture' },
      { value: '≤ 1.5%', label: 'free fatty acids' },
      { value: '100%', label: 'Philippine origin' },
    ],
    specs: [
      ['Product', 'Milling-grade copra (cups / halves / cut chips)'],
      ['Origin', 'Philippines — mature coconuts (Cocos nucifera)'],
      ['Moisture', '6% max'],
      ['Oil content', '62% min'],
      ['Free fatty acids (as lauric)', '1.5% max (grade-dependent)'],
      ['Foreign matter', '1% max'],
      ['Aflatoxin / mould', 'Free from visible mould; lot tested on request'],
      ['Colour', 'White to light brown kernel, dry and brittle'],
      ['Documents', 'Phytosanitary · Fumigation · Certificate of origin · Packing list · B/L'],
    ],
    forms: [
      { title: 'Milling copra', text: 'Standard grade for expellers and solvent extraction into crude coconut oil.' },
      { title: 'Hot-air dried copra', text: 'Cleaner, lighter colour and lower FFA for premium oil and food uses.' },
      { title: 'Copra cuts / chips', text: 'Uniform pieces for easier feeding and higher throughput at the mill.' },
    ],
    uses: [
      { icon: 'drop', title: 'Coconut oil', text: 'Pressed into crude coconut oil — the main route for copra worldwide.' },
      { icon: 'flask', title: 'Oleochemicals', text: 'Lauric oils for fatty acids, alcohols, surfactants and detergents.' },
      { icon: 'bowl', title: 'Food & confectionery', text: 'Refined oil and fractions for baking, margarine and snack frying.' },
      { icon: 'soap', title: 'Soap & cosmetics', text: 'Lauric-rich base for soap noodles, creams and personal care.' },
      { icon: 'wheat', title: 'Copra meal', text: 'Protein-rich pressed cake sold on as animal-feed ingredient.' },
    ],
    steps: [
      { title: 'Harvest', text: 'Mature nuts are gathered and dehusked by farm families across the provinces.' },
      { title: 'Split', text: 'Nuts are halved so the meat can dry evenly and quickly.' },
      { title: 'Dry', text: 'Sun, kiln or hot-air drying brings moisture down to milling-grade levels.' },
      { title: 'Grade', text: 'Kernel is sorted, tested for moisture, oil and FFA, and cleaned.' },
      { title: 'Bag & ship', text: 'Copra is bagged, fumigated if required and loaded for export.' },
    ],
    packing: [
      { title: '50 kg PP bags', text: 'New, stitched polypropylene bags with clear lot marking.' },
      { title: 'Bulk container', text: 'Liner-lined bulk loading for large mills and traders.' },
      { title: 'Fumigation', text: 'Treatment and certificates per destination requirements.' },
      { title: 'Container loads', text: 'Approx. 12–14 MT per 20′ and 24–27 MT per 40′ HC, depending on packing.' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
