export const copraDryingPhoto = {
  src: '/photos/copra-drying.webp',
  alt: 'Split coconuts drying on a wooden rack in an open-sided shed',
} as const;

export type Product = {
  slug: 'coconut-shell-charcoal' | 'copra';
  name: string;
  short: string;
  kicker: string;
  summary: string;
  lead: string;
  photo: string;
  photoAlt: string;
  accent: string;
  facts: { value: string; label: string }[];
  specs: [string, string][];
  forms: { title: string; text: string }[];
  uses: { title: string; text: string; icon: string; shortText?: string }[];
  steps: { title: string; text: string }[];
  packing: { title: string; text: string }[];
};

export const products: Product[] = [
  {
    slug: 'coconut-shell-charcoal',
    name: 'Coconut Shell Charcoal',
    short: 'Premium Coconut Shell Charcoal',
    kicker: 'Natural carbon & sustainable energy',
    summary:
      'From discarded coconut shells to a valuable source of carbon. Our coconut shell charcoal combines high carbon content, low ash and excellent thermal performance, making it a versatile raw material for activated carbon, industrial energy and premium charcoal products.',
    lead:
      'The humble coconut shell holds remarkable potential. Through carefully controlled carbonisation, mature coconut shells are transformed into a dense, durable and carbon-rich material. Its natural hardness, low ash content and distinctive porous structure make coconut shell charcoal a preferred choice for industries where performance, purity and consistency matter.',
    photo: '/photos/coconut_shell_charcoal.png',
    photoAlt: 'Coconut shell charcoal',
    accent: 'var(--cyan)',
    facts: [
      { value: '7,000+', label: 'kcal/kg typical GCV' },
      { value: '≤ 2%', label: 'ash content' },
      { value: '≥ 75%', label: 'fixed carbon' },
      { value: '< 10%', label: 'moisture' },
    ],
    specs: [
      ['Raw material', 'Mature coconut shells (Cocos nucifera)'],
      ['Fixed carbon', '75% min (typical 80–85%)'],
      ['Ash content', '2% max'],
      ['Volatile matter', '15% max'],
      ['Moisture', 'Less than 10%'],
      ['Calorific value (GCV)', 'Approximately 7,000–7,500 kcal/kg, dry basis'],
      ['Foreign matter', '0.5% max'],
      ['Size options', '3–8 mm · 8–15 mm · 15–25 mm · Natural shell pieces · Custom screening'],
      ['Appearance', 'Natural black, hard texture, shiny fracture surface'],
      ['Documents', 'Certificate of analysis · Certificate of origin · Packing list · B/L'],
    ],
    forms: [
      {
        title: 'Granular 3–8 mm',
        text: 'Finely screened charcoal suited to activated carbon manufacturing, carbon processing and specialised industrial applications.'
      },
      {
        title: 'Medium 8–15 mm',
        text: 'A versatile grade offering a balance of particle uniformity and handling efficiency for industrial processing and charcoal formulations.'
      },
      {
        title: 'Coarse 15–25 mm',
        text: 'Larger charcoal particles suitable for industrial heating, carbon conversion and high-temperature applications.'
      },
      {
        title: 'Natural shell pieces',
        text: 'Carbonised coconut shells retaining their original curved structure, ideal for further crushing, processing and premium charcoal production.'
      },
    ],
    uses: [
      {
        icon: 'filter',
        title: 'Activated carbon',
        shortText: 'Feedstock for water and air filtration.',
        text: 'A naturally carbon-rich precursor for manufacturing high-performance activated carbon used in water purification, air treatment and industrial filtration.'
      },
      {
        icon: 'flame',
        title: 'Industrial energy',
        shortText: 'Low-ash fuel for boilers, kilns, and industrial heating.',
        text: 'An alternative biomass-derived fuel with high calorific value and low ash generation, suitable for boilers, kilns and industrial heating systems.'
      },
      {
        icon: 'grill',
        title: 'BBQ charcoal',
        shortText: 'Briquettes that burn steadily and leave little ash.',
        text: 'A preferred raw material for premium barbecue briquettes, valued for its consistent heat, extended burning time and low ash residue.'
      },
      {
        icon: 'layers',
        title: 'Shisha charcoal',
        shortText: 'A base for hookah cubes and briquettes.',
        text: 'A high-quality carbon base for manufacturing premium hookah charcoal cubes and briquettes with controlled burning characteristics.'
      },
      {
        icon: 'factory',
        title: 'Metallurgy',
        shortText: 'A carbon source for foundries and metal processing.',
        text: 'A biomass-derived carbon source for selected metal processing, foundry and high-temperature industrial applications.'
      },
      {
        icon: 'gem',
        title: 'Gold recovery',
        shortText: 'Feedstock for activated carbon used in gold extraction.',
        text: 'An essential precursor for specialised activated carbon used in gold extraction and precious metal recovery processes.'
      },
    ],
    steps: [
      {
        title: 'Source',
        text: 'Mature coconut shells are collected from coconut processing facilities, giving a valuable second life to an agricultural by-product.'
      },
      {
        title: 'Prepare & dry',
        text: 'The shells are cleaned, sorted and dried to reduce moisture and remove unwanted fibre and impurities before carbonisation.'
      },
      {
        title: 'Carbonise',
        text: 'The prepared shells undergo controlled thermal treatment in a limited-oxygen environment, transforming organic material into carbon-rich charcoal.'
      },
      {
        title: 'Cool & stabilise',
        text: 'Freshly carbonised shells are cooled under controlled conditions to minimise oxidation and preserve their structural integrity.'
      },
      {
        title: 'Grade & screen',
        text: 'The charcoal is sorted and screened into specified particle sizes, ensuring suitability for different industrial requirements.'
      },
      {
        title: 'Inspect & pack',
        text: 'Each production lot is checked against agreed quality parameters and packed according to customer specifications and shipment requirements.'
      },
    ],
    packing: [
      {
        title: '25 kg PP bags',
        text: 'Convenient packaging for smaller production facilities, distributors and specialised charcoal processors.'
      },
      {
        title: '50 kg PP bags',
        text: 'Heavy-duty woven polypropylene bags designed for efficient handling, storage and bulk distribution.'
      },
      {
        title: '1 MT jumbo bags',
        text: 'Large-capacity bulk packaging for industrial manufacturers requiring efficient material handling and reduced packaging waste.'
      },
      {
        title: 'Container loads',
        text: 'Export-ready shipments with loading quantities optimised according to particle size, bulk density, packaging and container configuration.'
      },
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
    photo: copraDryingPhoto.src,
    photoAlt: copraDryingPhoto.alt,
    accent: 'var(--logo-green)',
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
