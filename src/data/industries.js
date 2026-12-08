import { INDUSTRY_IMAGES } from './imageRegistry';

export const INDUSTRIES = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    code: 'IND-01',
    image: INDUSTRY_IMAGES.manufacturing,
    tagline: 'Continuous mill-to-floor supply for production lines',
    description:
      'Supporting Indian and international manufacturing units with consistent-gauge aluminium flat rolled stock, extruded bars, and stainless steel materials tailored to production schedules.',
    metalConnections: [
      { label: 'Aluminium Sheets', slug: 'aluminium-sheets' },
      { label: 'Aluminium Coils', slug: 'aluminium-coils' },
      { label: 'Stainless Steel Sheets & Plates', slug: 'stainless-steel-sheets-plates' },
    ],
    gradesHighlight: ['1100', '3003', '5052', '6061', '304', '316L'],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    code: 'IND-02',
    image: INDUSTRY_IMAGES.engineering,
    tagline: 'Precision alloys for machined assemblies and equipment',
    description:
      'Providing high-machinability aluminium plates, round bars, hex bars, and custom cut-to-size blocks for mechanical engineering, tooling, and industrial equipment builders.',
    metalConnections: [
      { label: 'Aluminium Plates', slug: 'aluminium-plates' },
      { label: 'Aluminium Bars', slug: 'aluminium-bars' },
      { label: 'Aluminium Drawn Products', slug: 'aluminium-drawn-products' },
    ],
    gradesHighlight: ['2014', '2024', '6061', '6082', '7075'],
  },
  {
    id: 'aerospace',
    name: 'Aerospace',
    code: 'IND-03',
    image: INDUSTRY_IMAGES.aerospace,
    tagline: 'Traceable aerospace alloys with AS9120B-aligned quality discipline',
    description:
      'With a strong local presence in the Aerospace segment of India, Metalco ensures close liaison with OEMs and subcontractors, supplying cut-to-size and machined materials with lot traceability.',
    metalConnections: [
      { label: 'Aluminium Plates', slug: 'aluminium-plates' },
      { label: 'Aluminium Sheets', slug: 'aluminium-sheets' },
      { label: 'Aluminium Extrusions', slug: 'aluminium-alloy-extrusions' },
    ],
    gradesHighlight: ['2014', '2024', '6061', '7050', '7075'],
  },
  {
    id: 'defence',
    name: 'Defence',
    code: 'IND-04',
    image: INDUSTRY_IMAGES.defence,
    tagline: 'High-strength alloy supply for defence programmes & subcontractors',
    description:
      'Holding supply chain partnerships supporting defence programmes and subcontractors with heavy-gauge plates, precision-cut blocks, and documented material traceability.',
    metalConnections: [
      { label: 'Aluminium Plates', slug: 'aluminium-plates' },
      { label: 'Aluminium Bars', slug: 'aluminium-bars' },
      { label: 'Stainless Steel Plates', slug: 'stainless-steel-plates' },
    ],
    gradesHighlight: ['2024', '5083', '6061', '7050', '7075'],
  },
  {
    id: 'marine',
    name: 'Marine',
    code: 'IND-05',
    image: INDUSTRY_IMAGES.marine,
    tagline: 'Corrosion-resistant marine-grade alloys for coastal & naval service',
    description:
      'Supplying saltwater-resistant 5xxx series aluminium plates, chequered tread sheets, and austenitic stainless steel grades for marine and deep-sea structural applications.',
    metalConnections: [
      { label: 'Aluminium Chequered Sheets', slug: 'aluminium-chequered-sheets' },
      { label: 'Aluminium Plates', slug: 'aluminium-plates' },
      { label: 'Stainless Steel Sheets & Plates', slug: 'stainless-steel-sheets-plates' },
    ],
    gradesHighlight: ['5052', '5083', '5086', '5754', '316L'],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    code: 'IND-06',
    image: INDUSTRY_IMAGES.infrastructure,
    tagline: 'Structural extrusions and flat rolled stock for modern builds',
    description:
      'Delivering architectural and structural aluminium extrusions, channels, angles, tubes, and coils engineered for durability across transport, cladding, and industrial infrastructure.',
    metalConnections: [
      { label: 'Aluminium Extrusions', slug: 'aluminium-alloy-extrusions' },
      { label: 'Aluminium Coils', slug: 'aluminium-coils' },
      { label: 'Channels', slug: 'channels' },
    ],
    gradesHighlight: ['6061', '6063', '6082', '6351', '304'],
  },
  {
    id: 'fabrication',
    name: 'Fabrication',
    code: 'IND-07',
    image: INDUSTRY_IMAGES.fabrication,
    tagline: 'Versatile profiles, sheets, and cut-to-size stock ready for welding',
    description:
      'Equipping industrial fabricators with ready-to-process sheets, flat bars, tubes, angles, and stainless steel stock to reduce scrap and accelerate shop-floor turnaround.',
    metalConnections: [
      { label: 'Aluminium Sheets', slug: 'aluminium-sheets' },
      { label: 'Flat Bars', slug: 'flat-bars' },
      { label: 'Equal Angles', slug: 'equal-angles' },
    ],
    gradesHighlight: ['1100', '3003', '5052', '6061', '6063', '304 2B'],
  },
];
