import { PRODUCT_IMAGES } from './imageRegistry';

export const ALUMINIUM_GRADES = [
  'AA1050',
  '1100',
  '2024',
  '2014',
  '2017',
  '3003',
  '5052',
  '5083',
  '5086',
  '5754',
  '6061',
  '6063',
  '6351',
  '6082',
  '7075',
  '7050',
  '6101',
  '8011',
];

export const STAINLESS_GRADES = [
  '202',
  '304',
  '304 2B',
  '316',
  '316L',
  '409',
  '409L',
  '430',
  '430 BA',
];

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'aluminium', label: 'Aluminium' },
  { id: 'stainless-steel', label: 'Stainless Steel' },
  { id: 'catalogue-forms', label: 'Additional Catalogue Forms' },
];

export const CORE_OFFERINGS = [
  {
    id: 'aluminium-sheets',
    slug: 'aluminium-sheets',
    title: 'Aluminium Sheets',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Flat Rolled',
    sourceTag: 'Core Website Offering',
    form: 'Flat Rolled Sheet',
    image: PRODUCT_IMAGES['aluminium-sheets'],
    gallery: [PRODUCT_IMAGES['aluminium-sheets'], PRODUCT_IMAGES['aluminium-plates']],
    shortDescription:
      'Precision-rolled aluminium sheets supplied for aerospace, marine, engineering, and industrial fabrication.',
    overview:
      'Precision-rolled aluminium sheets available across major commercial and aerospace-grade alloy series. Supplied with consistent surface condition, lot traceability, and cut-to-size options tailored to customer processing schedules.',
    grades: ['1100', '2014', '2017', '2024', '3003', '5052', '5083', '5086', '5754', '6061', '6063', '6082', '7050', '7075'],
    applications: ['Aerospace', 'Marine', 'Manufacturing', 'Fabrication'],
    highlights: [
      'Wide selection of verified aluminium alloy grades',
      'Custom cut-to-size supply to minimize downstream wastage',
      'Full material traceability and quality documentation',
    ],
  },
  {
    id: 'aluminium-plates',
    slug: 'aluminium-plates',
    title: 'Aluminium Plates',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Flat Rolled',
    sourceTag: 'Core Website Offering',
    form: 'Heavy-Gauge Rolled Plate',
    image: PRODUCT_IMAGES['aluminium-plates'],
    gallery: [PRODUCT_IMAGES['aluminium-plates'], PRODUCT_IMAGES['aluminium-sheets']],
    shortDescription:
      'Heavy-gauge aluminium plates with full lot traceability for structural, tooling, and defence applications.',
    overview:
      'Heavy-gauge aluminium alloy plates engineered for structural integrity and precision machining. Available as full plates or bandsaw-cut blocks processed up to documented machine capacities of 600 mm height, 1600 mm width, and 4000 mm length.',
    grades: ['1100', '2014', '2017', '2024', '3003', '5052', '5083', '5086', '5754', '6061', '6063', '6082', '7050', '7075'],
    applications: ['Aerospace', 'Defence', 'Engineering', 'Manufacturing'],
    highlights: [
      'Virtually burr-free custom block cutting up to 600 × 1600 × 4000 mm machine capacity',
      'Billet and plate traceability for aerospace and defence subcontractors',
      'Instant processing readiness with zero unnecessary offcut waste',
    ],
  },
  {
    id: 'aluminium-coils',
    slug: 'aluminium-coils',
    title: 'Aluminium Coils',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Flat Rolled',
    sourceTag: 'Core Website Offering',
    form: 'Rolled Coil Stock',
    image: PRODUCT_IMAGES['aluminium-coils'],
    gallery: [PRODUCT_IMAGES['aluminium-coils'], PRODUCT_IMAGES['stainless-steel-coils']],
    shortDescription:
      'Consistent-gauge aluminium coils for manufacturing, cladding, insulation, and continuous production lines.',
    overview:
      'Rolled aluminium coils sourced through strategic alliances with leading mills to ensure continuous supply and consistent dimensional quality across commercial and industrial alloy grades.',
    grades: ['AA1050', '1100', '3003', '5052', '5083', '5086', '5754', '8011'],
    applications: ['Manufacturing', 'Infrastructure', 'Fabrication'],
    highlights: [
      'Consistent gauge control across full coil runs',
      'Sourced from leading international and domestic mills',
      'Dependable supply coordination across India and export markets',
    ],
  },
  {
    id: 'aluminium-bars',
    slug: 'aluminium-bars',
    title: 'Aluminium Bars',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Bars & Long Products',
    sourceTag: 'Core Website Offering',
    form: 'Solid Bar Stock',
    image: PRODUCT_IMAGES['aluminium-bars'],
    gallery: [
      PRODUCT_IMAGES['aluminium-bars'],
      PRODUCT_IMAGES['round-bars'],
      PRODUCT_IMAGES['hexagonal-bars'],
    ],
    shortDescription:
      'Precision aluminium bars in multiple alloy grades for CNC turning, shafts, structural supports, and fittings.',
    overview:
      'Aluminium bar stock supplied across round, flat, square, and hexagonal profiles to support high-precision CNC machining, structural engineering, and industrial fabrication.',
    grades: ['AA1050', '1100', '2014', '2017', '2024', '3003', '5052', '5083', '5086', '5754', '6061', '6063', '6082', '6101', '6351', '7050', '7075'],
    applications: ['Engineering', 'Aerospace', 'Manufacturing', 'Defence'],
    highlights: [
      'Multiple profile options including flat, round, square, and hex bars',
      'Cut-to-length supply available for rapid machine loading',
      'High-strength 2xxx, 6xxx, and 7xxx series options',
    ],
  },
  {
    id: 'aluminium-extrusions',
    slug: 'aluminium-alloy-extrusions',
    title: 'Aluminium Extrusions',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Extruded Profiles',
    sourceTag: 'Core Website Offering',
    form: 'Extruded Structural & Custom Profiles',
    image: PRODUCT_IMAGES['aluminium-alloy-extrusions'],
    gallery: [
      PRODUCT_IMAGES['aluminium-alloy-extrusions'],
      PRODUCT_IMAGES['aluminium-drawn-products'],
      PRODUCT_IMAGES['channels'],
    ],
    shortDescription:
      'Standard and custom aluminium alloy extrusions engineered for structural, architectural, and aerospace precision.',
    overview:
      'Standard structural shapes and specialized aluminium alloy extrusions supporting industrial machinery frames, infrastructure systems, transport, and high-specification engineering assemblies.',
    grades: ['AA1050', '1100', '2014', '2024', '6061', '6063', '6082', '6101', '6351', '7075'],
    applications: ['Infrastructure', 'Fabrication', 'Engineering', 'Aerospace'],
    highlights: [
      'Channels, equal angles, unequal angles, tubes, and custom profiles',
      'Strict grade identification and surface quality control',
      'Cut-to-size and machining support per customer drawings',
    ],
  },
  {
    id: 'stainless-steel-sheets-plates',
    slug: 'stainless-steel-sheets-plates',
    title: 'Stainless Steel Sheets & Plates',
    category: 'stainless-steel',
    categoryLabel: 'Stainless Steel — Flat Rolled',
    sourceTag: 'Core Website Offering',
    form: 'Sheet & Heavy Plate',
    image: PRODUCT_IMAGES['stainless-steel-sheets-plates'],
    gallery: [
      PRODUCT_IMAGES['stainless-steel-sheets-plates'],
      PRODUCT_IMAGES['stainless-steel-sheets'],
      PRODUCT_IMAGES['stainless-steel-plates'],
    ],
    shortDescription:
      'Corrosion-resistant stainless steel sheets and plates for aerospace, industrial, marine, and structural service.',
    overview:
      'Stainless steel flat rolled sheets and plates across austenitic and ferritic grades, delivering dependable corrosion resistance, mechanical durability, and traceable mill certification.',
    grades: ['202', '304', '304 2B', '316', '316L', '409', '409L', '430', '430 BA'],
    applications: ['Manufacturing', 'Marine', 'Engineering', 'Infrastructure'],
    highlights: [
      'Available in 202, 304, 304 2B, 316, 316L, 409, 409L, 430, and 430 BA references',
      'Custom cutting and processing available on request',
      'Full batch traceability and supply reliability',
    ],
  },
];

export const CATALOGUE_PRODUCTS = [
  ...CORE_OFFERINGS,
  {
    id: 'aluminium-drawn-products',
    slug: 'aluminium-drawn-products',
    title: 'Aluminium Drawn Products',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Drawn Stock',
    sourceTag: 'Website Product Category',
    form: 'Cold Drawn Aluminium Stock',
    image: PRODUCT_IMAGES['aluminium-drawn-products'],
    gallery: [PRODUCT_IMAGES['aluminium-drawn-products'], PRODUCT_IMAGES['round-bars']],
    shortDescription:
      'Precision cold-drawn aluminium tubes and profiles designed for tight dimensional tolerances and machining.',
    overview:
      'Cold-drawn aluminium alloy products engineered where enhanced dimensional consistency, internal profile accuracy, and machinability are required for industrial and aerospace assemblies.',
    grades: ['2014', '2017', '2024', '6061', '6063', '6082', '7075'],
    applications: ['Engineering', 'Aerospace', 'Manufacturing'],
    highlights: [
      'Consistent dimensional profile for precision turning and CNC operations',
      'Grade verification and material traceability documentation',
    ],
  },
  {
    id: 'aluminium-chequered-sheets',
    slug: 'aluminium-chequered-sheets',
    title: 'Aluminium Chequered Sheets',
    category: 'aluminium',
    categoryLabel: 'Aluminium — Patterned Flat Rolled',
    sourceTag: 'Website Product Category',
    form: 'Tread & Patterned Sheet',
    image: PRODUCT_IMAGES['aluminium-chequered-sheets'],
    gallery: [
      PRODUCT_IMAGES['aluminium-chequered-sheets'],
      PRODUCT_IMAGES['stainless-steel-chequered-sheets'],
    ],
    shortDescription:
      'Anti-slip patterned aluminium tread sheets for industrial walkways, ramps, marine decks, and fabrication.',
    overview:
      'Anti-slip patterned aluminium chequered sheets combining lightweight corrosion resistance with high surface traction for industrial platforms, transport flooring, and marine structures.',
    grades: ['AA1050', '1100', '3003', '5052', '5083', '5086', '5754', '6061'],
    applications: ['Marine', 'Infrastructure', 'Fabrication'],
    highlights: [
      'Durable raised pattern for industrial and marine tread surfaces',
      'Lightweight structural handling and corrosion resistance',
    ],
  },
  {
    id: 'stainless-steel-sheets',
    slug: 'stainless-steel-sheets',
    title: 'Stainless Steel Sheets',
    category: 'stainless-steel',
    categoryLabel: 'Stainless Steel — Flat Rolled',
    sourceTag: 'Website Product Category',
    form: 'Stainless Sheet',
    image: PRODUCT_IMAGES['stainless-steel-sheets'],
    gallery: [
      PRODUCT_IMAGES['stainless-steel-sheets'],
      PRODUCT_IMAGES['stainless-steel-sheets-plates'],
    ],
    shortDescription:
      'Precision stainless steel sheets in 2B, BA, and industrial finishes for fabrication and engineering.',
    overview:
      'High-grade stainless steel sheets stocked across 200, 300, and 400 series alloys for corrosion-critical manufacturing, architectural fabrication, and process equipment.',
    grades: ['202', '304', '304 2B', '316', '316L', '409', '409L', '430', '430 BA'],
    applications: ['Manufacturing', 'Fabrication', 'Engineering'],
    highlights: [
      'Multiple surface finishes including 2B and BA',
      'Subject to current stock and availability confirmation',
    ],
  },
  {
    id: 'stainless-steel-plates',
    slug: 'stainless-steel-plates',
    title: 'Stainless Steel Plates',
    category: 'stainless-steel',
    categoryLabel: 'Stainless Steel — Heavy Gauge',
    sourceTag: 'Website Product Category',
    form: 'Heavy Stainless Plate',
    image: PRODUCT_IMAGES['stainless-steel-plates'],
    gallery: [
      PRODUCT_IMAGES['stainless-steel-plates'],
      PRODUCT_IMAGES['stainless-steel-sheets-plates'],
    ],
    shortDescription:
      'Heavy-duty stainless steel plates for structural engineering, marine hardware, and industrial machinery.',
    overview:
      'Heavy-gauge stainless steel plates supplied for load-bearing structures, marine engineering, and industrial plant fabrication requiring high corrosion resistance.',
    grades: ['304', '316', '316L', '409', '409L'],
    applications: ['Marine', 'Infrastructure', 'Engineering', 'Manufacturing'],
    highlights: [
      'Reliable alloy traceability and dimensional verification',
      'Custom size cutting support available on enquiry',
    ],
  },
  {
    id: 'stainless-steel-coils',
    slug: 'stainless-steel-coils',
    title: 'Stainless Steel Coils',
    category: 'stainless-steel',
    categoryLabel: 'Stainless Steel — Coils',
    sourceTag: 'Website Product Category',
    form: 'Slit & Mill Coil',
    image: PRODUCT_IMAGES['stainless-steel-coils'],
    gallery: [PRODUCT_IMAGES['stainless-steel-coils'], PRODUCT_IMAGES['aluminium-coils']],
    shortDescription:
      'Continuous stainless steel coils for automated stamping, forming, and industrial production lines.',
    overview:
      'Stainless steel coils sourced from vetted mills for consistent thickness profile and clean surface finish across austenitic and ferritic grades.',
    grades: ['202', '304', '304 2B', '316', '316L', '409', '409L', '430', '430 BA'],
    applications: ['Manufacturing', 'Fabrication', 'Infrastructure'],
    highlights: [
      'Consistent coil gauge and surface finish',
      'Continuous supply coordination for OEM production',
    ],
  },
  {
    id: 'stainless-steel-chequered-sheets',
    slug: 'stainless-steel-chequered-sheets',
    title: 'Stainless Steel Chequered Sheets',
    category: 'stainless-steel',
    categoryLabel: 'Stainless Steel — Tread Plate',
    sourceTag: 'Website Product Category',
    form: 'Patterned Stainless Sheet',
    image: PRODUCT_IMAGES['stainless-steel-chequered-sheets'],
    gallery: [
      PRODUCT_IMAGES['stainless-steel-chequered-sheets'],
      PRODUCT_IMAGES['aluminium-chequered-sheets'],
    ],
    shortDescription:
      'Corrosion-resistant stainless steel chequered sheets for heavy-duty industrial and marine flooring.',
    overview:
      'Raised-pattern stainless steel tread sheets built for high-wear, corrosive, and hygienic industrial environments.',
    grades: ['304', '316', '316L'],
    applications: ['Marine', 'Infrastructure', 'Fabrication'],
    highlights: [
      'Anti-slip surface geometry with high corrosion resistance',
      'Available subject to stock and mill lead times',
    ],
  },
  // Brochure-Documented Additional Product Forms
  {
    id: 'flat-bars',
    slug: 'flat-bars',
    title: 'Flat Bars',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Extrusions & Bars',
    sourceTag: 'Brochure-Documented Form',
    form: 'Rectangular Flat Bar',
    image: PRODUCT_IMAGES['flat-bars'],
    gallery: [PRODUCT_IMAGES['flat-bars'], PRODUCT_IMAGES['aluminium-bars']],
    shortDescription:
      'Rectangular flat bar profiles for electrical busbars, fabrication brackets, and structural framing.',
    overview:
      'Catalogue-documented flat bar forms available across aluminium alloy series for industrial fabrication, structural bracing, and busbar applications.',
    grades: ['AA1050', '1100', '2014', '2024', '3003', '5052', '5083', '6061', '6063', '6082', '6101', '7075'],
    applications: ['Fabrication', 'Engineering', 'Infrastructure'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'hexagonal-bars',
    slug: 'hexagonal-bars',
    title: 'Hexagonal Bars',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Extrusions & Bars',
    sourceTag: 'Brochure-Documented Form',
    form: 'Six-Sided Hex Bar',
    image: PRODUCT_IMAGES['hexagonal-bars'],
    gallery: [PRODUCT_IMAGES['hexagonal-bars'], PRODUCT_IMAGES['aluminium-bars']],
    shortDescription:
      'Hexagonal aluminium bar stock suited for precision fasteners, hydraulic fittings, and CNC turning.',
    overview:
      'Catalogue-documented hexagonal bar profiles engineered for precision-turned nuts, connectors, valve bodies, and industrial fittings.',
    grades: ['2014', '2017', '2024', '6061', '6082', '7075'],
    applications: ['Manufacturing', 'Engineering', 'Aerospace'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'round-bars',
    slug: 'round-bars',
    title: 'Round Bars',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Extrusions & Bars',
    sourceTag: 'Brochure-Documented Form',
    form: 'Cylindrical Round Bar',
    image: PRODUCT_IMAGES['round-bars'],
    gallery: [PRODUCT_IMAGES['round-bars'], PRODUCT_IMAGES['seamless-round-stock']],
    shortDescription:
      'Solid cylindrical round bars for shafts, precision-machined aerospace components, and industrial tooling.',
    overview:
      'Catalogue-documented round bar stock offered across aerospace, marine, and structural aluminium alloy grades with cut-to-length capability.',
    grades: ['1100', '2014', '2017', '2024', '5052', '5083', '6061', '6063', '6082', '6351', '7050', '7075'],
    applications: ['Aerospace', 'Defence', 'Manufacturing', 'Engineering'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'square-bars',
    slug: 'square-bars',
    title: 'Square Bars',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Extrusions & Bars',
    sourceTag: 'Brochure-Documented Form',
    form: 'Solid Square Bar',
    image: PRODUCT_IMAGES['square-bars'],
    gallery: [PRODUCT_IMAGES['square-bars'], PRODUCT_IMAGES['aluminium-bars']],
    shortDescription:
      'Solid square bar profiles for structural supports, machined blocks, and heavy equipment frames.',
    overview:
      'Catalogue-documented square bar stock supplying rigid structural geometry and reliable machinability across standard and high-strength alloys.',
    grades: ['2014', '2024', '5083', '6061', '6063', '6082', '7075'],
    applications: ['Engineering', 'Fabrication', 'Manufacturing'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'round-tubes',
    slug: 'round-tubes',
    title: 'Round Tubes',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Hollow Extrusions',
    sourceTag: 'Brochure-Documented Form',
    form: 'Seamless & Extruded Round Tube',
    image: PRODUCT_IMAGES['round-tubes'],
    gallery: [PRODUCT_IMAGES['round-tubes'], PRODUCT_IMAGES['seamless-round-stock']],
    shortDescription:
      'Hollow cylindrical metal tubes for fluid transfer, structural trusses, and lightweight frames.',
    overview:
      'Catalogue-documented round tubular profiles engineered for strength-to-weight efficiency in industrial engineering, infrastructure, and fabrication.',
    grades: ['AA1050', '1100', '3003', '5052', '5083', '6061', '6063', '6082', '6351', '7075'],
    applications: ['Infrastructure', 'Engineering', 'Aerospace', 'Fabrication'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'square-tubes',
    slug: 'square-tubes',
    title: 'Square Tubes',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Hollow Extrusions',
    sourceTag: 'Brochure-Documented Form',
    form: 'Box Section Square Tube',
    image: PRODUCT_IMAGES['square-tubes'],
    gallery: [PRODUCT_IMAGES['square-tubes'], PRODUCT_IMAGES['aluminium-alloy-extrusions']],
    shortDescription:
      'Hollow square box sections for modular machine enclosures, architectural glazing, and structural frames.',
    overview:
      'Catalogue-documented hollow square tube sections providing clean right-angle geometry for industrial framing and architectural assemblies.',
    grades: ['6061', '6063', '6082', '6351'],
    applications: ['Infrastructure', 'Fabrication', 'Manufacturing'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'channels',
    slug: 'channels',
    title: 'Channels',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Structural Profiles',
    sourceTag: 'Brochure-Documented Form',
    form: 'U-Channel & C-Channel Profile',
    image: PRODUCT_IMAGES['channels'],
    gallery: [PRODUCT_IMAGES['channels'], PRODUCT_IMAGES['equal-angles']],
    shortDescription:
      'Extruded structural channels for heavy framing, guide rails, transport chassis, and infrastructure.',
    overview:
      'Catalogue-documented structural metal channels engineered for load distribution, mounting rails, and modular industrial systems.',
    grades: ['6061', '6063', '6082', '6351'],
    applications: ['Infrastructure', 'Fabrication', 'Engineering'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'equal-angles',
    slug: 'equal-angles',
    title: 'Equal Angles',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Structural Profiles',
    sourceTag: 'Brochure-Documented Form',
    form: '90° Equal-Leg Angle',
    image: PRODUCT_IMAGES['equal-angles'],
    gallery: [PRODUCT_IMAGES['equal-angles'], PRODUCT_IMAGES['channels']],
    shortDescription:
      'Symmetrical 90-degree L-angles for structural bracing, corner reinforcement, and fabrication assemblies.',
    overview:
      'Catalogue-documented equal-leg angles supplying dependable corrosion resistance and structural stiffness across fabrication and infrastructure sectors.',
    grades: ['5083', '6061', '6063', '6082', '6351'],
    applications: ['Fabrication', 'Infrastructure', 'Marine'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
  {
    id: 'unequal-angles',
    slug: 'unequal-angles',
    title: 'Unequal Angles',
    category: 'catalogue-forms',
    categoryLabel: 'Catalogue Form — Structural Profiles',
    sourceTag: 'Brochure-Documented Form',
    form: 'Asymmetric Unequal-Leg Angle',
    image: PRODUCT_IMAGES['unequal-angles'],
    gallery: [PRODUCT_IMAGES['unequal-angles'], PRODUCT_IMAGES['equal-angles']],
    shortDescription:
      'Asymmetric L-profiles tailored for directional load bearing, marine framing, and specialized brackets.',
    overview:
      'Catalogue-documented unequal-leg angles providing targeted structural support where asymmetric flange geometry is required.',
    grades: ['5083', '6061', '6063', '6082', '6351'],
    applications: ['Engineering', 'Marine', 'Infrastructure', 'Fabrication'],
    highlights: ['Brochure-documented product form subject to stock confirmation'],
  },
];

export function getProductBySlug(slug) {
  return CATALOGUE_PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  return CATALOGUE_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, limit);
}
