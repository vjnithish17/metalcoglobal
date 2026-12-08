// Centralized Image Registry for Metalco Extrusions Global LLP
// Every product category, catalogue form, industry, and facility visual is mapped here
// to prevent mismatched subjects, broken imports, or unintended image reuse.

import aluminiumSheetsImg from '../assets/images/products/aluminium-sheets/sheets.jpg';
import aluminiumPlatesImg from '../assets/images/products/aluminium-plates/plates.jpg';
import aluminiumCoilsImg from '../assets/images/products/aluminium-coils/coils.jpg';
import aluminiumBarsImg from '../assets/images/products/aluminium-bars/bars.jpg';
import aluminiumExtrusionsImg from '../assets/images/products/aluminium-extrusions/extrusions.jpg';
import aluminiumDrawnImg from '../assets/images/products/aluminium-drawn-products/drawn-profile.jpg';
import aluminiumChequeredImg from '../assets/images/products/aluminium-chequered-sheets/chequered.jpg';

import stainlessSheetsPlatesImg from '../assets/images/products/stainless-steel-sheets/stainless-sheets-plates.jpg';
import stainlessSheetsImg from '../assets/images/products/stainless-steel-sheets/stainless-sheets.jpg';
import stainlessChequeredImg from '../assets/images/products/stainless-steel-sheets/stainless-chequered.jpg';
import stainlessPlatesImg from '../assets/images/products/stainless-steel-plates/stainless-plates.jpg';
import stainlessCoilsImg from '../assets/images/products/stainless-steel-coils/stainless-coils.jpg';
import stainlessRoundStockImg from '../assets/images/products/stainless-steel-bars/seamless-round-stock.jpg';

import roundTubesImg from '../assets/images/products/stainless-steel-tubes/round-tubes.jpg';
import squareTubesImg from '../assets/images/products/stainless-steel-tubes/square-tubes.jpg';
import channelsImg from '../assets/images/products/stainless-steel-angles/channels.jpg';
import equalAnglesImg from '../assets/images/products/stainless-steel-angles/equal-angles.jpg';

import flatBarsImg from '../assets/images/products/catalogue-forms/flat-bars.jpg';
import hexBarsImg from '../assets/images/products/catalogue-forms/hex-bars.jpg';
import roundBarsImg from '../assets/images/products/catalogue-forms/round-bars.jpg';
import squareBarsImg from '../assets/images/products/catalogue-forms/square-bars.jpg';
import unequalAnglesImg from '../assets/images/products/catalogue-forms/unequal-angles.jpg';

import indManufacturingImg from '../assets/images/industries/manufacturing.jpg';
import indEngineeringImg from '../assets/images/industries/engineering.jpg';
import indAerospaceImg from '../assets/images/industries/aerospace.jpg';
import indDefenceImg from '../assets/images/industries/defence.jpg';
import indMarineImg from '../assets/images/industries/marine.jpg';
import indInfrastructureImg from '../assets/images/industries/infrastructure.jpg';
import indFabricationImg from '../assets/images/industries/fabrication.jpg';

import warehouseImg from '../assets/images/facility/warehouse.jpg';
import bandsawImg from '../assets/images/facility/bandsaw.jpg';
import heroFallbackImg from '../assets/images/facility/hero-fallback.jpg';
import aboutShowcaseImg from '../assets/images/facility/about-showcase.jpg';
import millSheetsImg from '../assets/images/facility/mill-sheets.jpg';

export const PRODUCT_IMAGES = {
  'aluminium-sheets': aluminiumSheetsImg,
  'aluminium-plates': aluminiumPlatesImg,
  'aluminium-coils': aluminiumCoilsImg,
  'aluminium-bars': aluminiumBarsImg,
  'aluminium-alloy-extrusions': aluminiumExtrusionsImg,
  'aluminium-drawn-products': aluminiumDrawnImg,
  'aluminium-chequered-sheets': aluminiumChequeredImg,
  'stainless-steel-sheets-plates': stainlessSheetsPlatesImg,
  'stainless-steel-sheets': stainlessSheetsImg,
  'stainless-steel-plates': stainlessPlatesImg,
  'stainless-steel-coils': stainlessCoilsImg,
  'stainless-steel-chequered-sheets': stainlessChequeredImg,
  'flat-bars': flatBarsImg,
  'hexagonal-bars': hexBarsImg,
  'round-bars': roundBarsImg,
  'square-bars': squareBarsImg,
  'round-tubes': roundTubesImg,
  'square-tubes': squareTubesImg,
  channels: channelsImg,
  'equal-angles': equalAnglesImg,
  'unequal-angles': unequalAnglesImg,
  'seamless-round-stock': stainlessRoundStockImg,
};

export const INDUSTRY_IMAGES = {
  manufacturing: indManufacturingImg,
  engineering: indEngineeringImg,
  aerospace: indAerospaceImg,
  defence: indDefenceImg,
  marine: indMarineImg,
  infrastructure: indInfrastructureImg,
  fabrication: indFabricationImg,
};

export const FACILITY_IMAGES = {
  warehouse: warehouseImg,
  bandsaw: bandsawImg,
  heroFallback: heroFallbackImg,
  aboutShowcase: aboutShowcaseImg,
  millSheets: millSheetsImg,
  extrusionPress: indManufacturingImg,
  cncMachining: indEngineeringImg,
};
