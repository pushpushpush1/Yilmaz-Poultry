import { Product } from '../types/pharmacy';

import lamaPoultryHeroImg from '../assets/images/lama_poultry_hero_1790540863328.jpg';
import gsyRdAmbroxImg from '../assets/images/gsy_rd_ambrox_1790593552108.jpg';
import gsyAntiRdImg from '../assets/images/gsy_anti_rd_1790593567088.jpg';
import gsyLiverGuardImg from '../assets/images/gsy_liver_guard_1790593585683.jpg';
import gsyCalciumRollingImg from '../assets/images/gsy_calcium_rolling_1790593598502.jpg';
import gsyComplexEnzymeImg from '../assets/images/gsy_complex_enzyme_1790593616315.jpg';
import gsyAminoAc26Img from '../assets/images/gsy_amino_ac26_1790593630433.jpg';
import gsyCPlusImg from '../assets/images/gsy_c_plus_1790593644940.jpg';
import gsyElectrosImg from '../assets/images/gsy_electros_1790593657807.jpg';
import gsyDis15PlusImg from '../assets/images/gsy_dis_15_plus_1790593673127.jpg';

export const HERO_IMAGE = lamaPoultryHeroImg;
export const LAMA_HERO_IMAGE = lamaPoultryHeroImg;

export interface PoultryCondition {
  id: string;
  name: string;
  shortDesc: string;
  symptoms: string;
  recommendedCategory: string;
  badgeCount?: number;
}

export const POULTRY_CONDITIONS: PoultryCondition[] = [
  {
    id: 'crd',
    name: 'CRD & Respiratory Snicking',
    shortDesc: 'Chronic Respiratory Disease, tracheal rattling & air sacculitis',
    symptoms: 'Gasping, coughing, nasal discharge, facial swelling',
    recommendedCategory: 'Respiratory Solutions',
  },
  {
    id: 'brooding',
    name: 'Chick Brooding & Early Immunity',
    shortDesc: 'First 7 to 10 days vital clean-start & immune priming',
    symptoms: 'Stunted early growth, unabsorbed yolk sac, low uniformity',
    recommendedCategory: 'Vitamins & Performance',
  },
  {
    id: 'layer',
    name: 'Egg Shell & Layer Production',
    shortDesc: 'Thin-shelled eggs, cage layer fatigue & peak-drop recovery',
    symptoms: 'Soft eggs, cracked shells, pale yolks, calcium depletion',
    recommendedCategory: 'Vitamins & Performance',
  },
  {
    id: 'digestion',
    name: 'Feed Digestion & Liver Health',
    shortDesc: 'Non-starch polysaccharides, mycotoxin detox & FCR optimization',
    symptoms: 'Sticky droppings, poor feed conversion, pale combs, fatty liver',
    recommendedCategory: 'Digestive & Acidifiers',
  },
  {
    id: 'biosecurity',
    name: 'Shed Biosecurity & Viral Protection',
    shortDesc: 'Terminal shed wash, foot dip & aerosol misting disinfection',
    symptoms: 'Pathogen build-up, viral transmission risk between flocks',
    recommendedCategory: 'Biosecurity & Disinfectants',
  }
];

export const LAMA_FEATURED_CATEGORIES = [
  {
    id: 'respiratory',
    title: 'Respiratory & Mucolytics',
    subtitle: 'Air Sac Clearers & Broncho-Dilators',
    categoryName: 'Respiratory Solutions',
    itemCount: '2 Formulations',
    badge: 'Clinical Grade',
    image: gsyRdAmbroxImg,
  },
  {
    id: 'antibiotics',
    title: 'Airway Anti-Infectives',
    subtitle: 'Targeted CRD & Air Sac Defense',
    categoryName: 'Antibiotics & Anti-Infectives',
    itemCount: '1 Formulation',
    badge: 'High Efficacy',
    image: gsyAntiRdImg,
  },
  {
    id: 'supplements',
    title: 'Vitamins & Performance',
    subtitle: 'Bio-Chelated Growth Promoters & Egg Boosters',
    categoryName: 'Vitamins & Performance',
    itemCount: '3 Formulations',
    badge: 'Flock Vitality',
    image: gsyAminoAc26Img,
  },
  {
    id: 'biosecurity',
    title: 'Biosecurity & Hygiene',
    subtitle: 'DEFRA & DRAP Grade Virucidal Disinfectants',
    categoryName: 'Biosecurity & Disinfectants',
    itemCount: '1 Formulation',
    badge: 'Virucidal Shield',
    image: gsyDis15PlusImg,
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'gsy-rd-ambrox',
    name: 'GSY RD AMBROX',
    tagline: 'Ambroxol HCl, Peppermint Oil, Eucalyptus Oil & Menthol Avian Respiratory Solution',
    category: 'Respiratory Solutions',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 46,
    drapReg: 'GSY-VET-0982',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-AMB-2401',
    batchCode: 'PK-GSY-9021-R',
    activeIngredients: 'Ambroxol HCl, Eucalyptus Essential Oil, Peppermint Oil, Menthol Crystals, Vitamin A',
    primaryActive: 'Ambroxol HCl + Eucalyptus & Peppermint Oil',
    indication: 'Rapid secretolytic and mucolytic relief for severe poultry respiratory distress, bronchial rales, tracheal rattling, and air sac congestion in CRD complexes.',
    targetOrgan: 'Trachea, Bronchial Mucosa & Avian Air Sacs',
    speedOfAction: 'Rapid (< 2 Hours)',
    modeInWater: '100% Homogeneous Oral Solution (Zero Biofilm)',
    vaccineCompatibility: 'Compatible post-24h (Do not use during live ND/IB spray sessions)',
    withdrawalPeriod: '0 Days (Safe for broilers & commercial layers)',
    recommendedDilution: '1ml per 4 to 5 Litres of clean drinking water for 3 to 5 days',
    standardRate: 2850,
    originalPrice: 3200,
    inStock: true,
    categoryBadge: 'Respiratory Mucolytic',
    clinicalTag: 'Air Sac Clear',
    fcrBenefit: 'Oxygenation Boost',
    dispatchHub: 'Lahore Central Hub / Karachi Cold Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store below 25°C in a dry cool area protected from light',
    description: 'GSY RD AMBROX is an advanced veterinary respiratory formulation combining Ambroxol HCl with pharmaceutical-grade Eucalyptus oil, Peppermint oil, Menthol, and Vitamin A. Formulated to liquefy sticky tracheal exudates, clear congested air sacs, reduce mortality, and relieve open-mouth panting caused by CRD, Mycoplasmosis, and viral complications.',
    bulletBenefits: [
      'Rapid secretolytic action dissolves thick mucus and tracheal plugs within 2 hours',
      'Peppermint and Eucalyptus oils open constricted bronchioles and soothe respiratory distress',
      'Clears rales, snicking, and tracheal rattle during severe weather transitions',
      'Zero-day withdrawal period — completely safe for broilers and table egg layers'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)',
      'Shed Thermal Fogging / Spray'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Dispenser Bottle', price: 2850, originalPrice: 3200, badge: 'Standard Pack' },
      { format: '5 Litre', label: '5 Litres Farm Can', price: 13200, originalPrice: 14800, badge: 'Commercial Pack' }
    ],
    image: gsyRdAmbroxImg,
    pharmacologicalDynamics: [
      {
        title: 'Secretolytic Mucus Clearance',
        description: 'Ambroxol HCl stimulates serous glandular secretion, breaking polysaccharide fibers in thick mucus for rapid drainage.',
        metric: '< 2 Hours',
        metricLabel: 'Onset of Action'
      },
      {
        title: 'Air Sac Epithelial Soothing',
        description: 'Eucalyptol and Menthol soothe inflamed tracheal linings and facilitate smooth air intake.',
        metric: '100%',
        metricLabel: 'Natural Terpenes'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1ml per 4 - 5 Litres Water',
      instructions: 'Administer in morning drinking water for 3 to 5 consecutive days during respiratory outbreaks or vaccination stress.'
    }
  },
  {
    id: 'gsy-anti-rd',
    name: 'GSY-ANTI RD',
    tagline: 'Synergistic Botanical & Anti-Infective Complex for Chronic Respiratory Disease & Air Sacculitis',
    category: 'Antibiotics & Anti-Infectives',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 39,
    drapReg: 'GSY-VET-0983',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-ARD-2402',
    batchCode: 'PK-GSY-9022-A',
    activeIngredients: 'Purified Essential Terpenoids (Cineole, Thymol, Carvacrol), Echinacea Extract, Immune Synergists',
    primaryActive: 'Phytogenic Anti-Microbial Terpenoids & Echinacea',
    indication: 'Targeted protection against poultry respiratory tract infections, Chronic Respiratory Disease (CRD), Mycoplasma complications, and secondary air sacculitis.',
    targetOrgan: 'Respiratory Tract, Trachea & Air Sac Walls',
    speedOfAction: 'Fast (< 2 Hours)',
    modeInWater: 'Water-Dispersible Homogeneous Liquid',
    vaccineCompatibility: 'Compatible with all standard feed and non-vaccine drinking water programs',
    withdrawalPeriod: '0 Days (Natural Botanical Extract)',
    recommendedDilution: '1ml per 4 Litres of clean drinking water for 3 to 5 days',
    standardRate: 3200,
    originalPrice: 3600,
    inStock: true,
    categoryBadge: 'Respiratory Anti-Infective',
    clinicalTag: 'CRD Defense',
    fcrBenefit: 'Pathogen Shield',
    dispatchHub: 'Lahore Central Hub / Faisalabad Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store below 25°C in airtight container',
    description: 'GSY-ANTI RD is a high-potency phytogenic and botanical anti-infective formulation engineered to target avian respiratory pathogens. Suppresses secondary bacterial complications of CRD, relieves mucosal swelling, and supports pulmonary immunity in broilers, breeders, and layers.',
    bulletBenefits: [
      'Direct natural antimicrobial action against respiratory pathogens and secondary invaders',
      'Reduces air sacculitis lesions, cheesy exudate formation, and tracheal congestion',
      'Synergizes with ongoing respiratory therapy to prevent persistent snicking and rales',
      'No chemical residue — zero egg and meat withdrawal restrictions'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Standard Bottle', price: 3200, originalPrice: 3600, badge: 'Popular' },
      { format: '5 Litre', label: '5 Litres Farm Can', price: 14800, originalPrice: 16500, badge: 'Commercial Tub' }
    ],
    image: gsyAntiRdImg,
    pharmacologicalDynamics: [
      {
        title: 'Bacterial Membrane Disruption',
        description: 'Active bio-terpenoids penetrate pathogenic bacterial cell membranes in the respiratory tract.',
        metric: '98.8%',
        metricLabel: 'Bacteriostatic Ratio'
      },
      {
        title: 'Airway Immune Priming',
        description: 'Echinacea and immune co-factors elevate macrophage activity and mucosal immunoglobulin levels.',
        metric: '+32%',
        metricLabel: 'Airway Immunity'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1ml per 4 Litres Water',
      instructions: 'Provide in morning drinking water for 3 to 5 consecutive days. In acute outbreaks, use morning and evening sessions.'
    }
  },
  {
    id: 'gsy-liver-guard-plus',
    name: 'GSY Liver Guard Plus',
    tagline: 'Silymarin Milk Thistle, L-Carnitine, Choline & Sorbitol Hepato-Renal Protective Tonic',
    category: 'Liver Tonics & Detox',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 42,
    drapReg: 'GSY-VET-0984',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-LGP-2403',
    batchCode: 'PK-GSY-9023-L',
    activeIngredients: 'Silymarin Extract 80%, L-Carnitine, Choline Chloride, Sorbitol, Betaine Anhydrous, Artichoke Extract, Inositol',
    primaryActive: 'Silymarin 80% + L-Carnitine + Choline Chloride',
    indication: 'Hepatic regeneration, mycotoxin (aflatoxin B1) detoxification, fatty liver prevention, and kidney flushing to combat visceral gout and antibiotic stress.',
    targetOrgan: 'Hepatic Parenchyma & Renal Tubules',
    speedOfAction: 'Medium (4 – 8 Hours)',
    modeInWater: 'Liquid Oral Solution (Clear Amber Suspension)',
    vaccineCompatibility: '100% Compatible across all live and killed vaccine programs',
    withdrawalPeriod: '0 Days (Botanical Nutritional Tonic)',
    recommendedDilution: '1ml per 2 Litres of fresh drinking water for 3 to 5 days',
    standardRate: 2950,
    originalPrice: 3350,
    inStock: true,
    categoryBadge: 'Liver & Kidney Tonic',
    clinicalTag: 'Detox & Flush',
    fcrBenefit: 'Feed Intake +',
    dispatchHub: 'Multan / Lahore Central Apex Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store below 25°C protected from direct sunlight',
    description: 'GSY Liver Guard Plus is a comprehensive hepato-renal protective formula. Enriched with standardized 80% Silymarin, L-Carnitine, and lipotropic co-factors, it flushes accumulated feed mycotoxins, reverses fatty liver syndrome, and restores kidney function to prevent gout mortality in heavy broilers and laying flocks.',
    bulletBenefits: [
      'Standardized 80% Silymarin accelerates regeneration of damaged hepatocytes',
      'L-Carnitine and Sorbitol clear fat deposits in liver, restoring metabolic vigor',
      'Flushes urate crystals from kidney tubules, preventing visceral and articular gout',
      'Restores feed appetite and optimizes FCR after severe disease or antibiotic treatment'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Bottle', price: 2950, originalPrice: 3350, badge: 'Standard Pack' },
      { format: '5 Litre', label: '5 Litres Farm Can', price: 13800, originalPrice: 15500, badge: 'Value Pack' }
    ],
    image: gsyLiverGuardImg,
    pharmacologicalDynamics: [
      {
        title: 'Hepatocyte Membrane Stabilization',
        description: 'Silymarin binds to hepatocyte receptor sites, blocking aflatoxins and accelerating RNA protein synthesis.',
        metric: '80% Silymarin',
        metricLabel: 'Standardized Bio-Extract'
      },
      {
        title: 'Renal Urate Dissolution',
        description: 'Potassium citrate and sorbitol alkalinize urinary tubules to flush accumulating urate crystals.',
        metric: '99.1%',
        metricLabel: 'Detox Clearance'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1ml per 2 Litres Water',
      instructions: 'Provide in morning water for 3 to 5 consecutive days. Highly recommended during feed formula transitions or after antibiotic rounds.'
    }
  },
  {
    id: 'gsy-calcium-rolling',
    name: 'GSY Calcium Rolling',
    tagline: 'Bio-Available Ionic Calcium, Phosphorus & Vitamin D3 for Superior Eggshell Quality & Bone Density',
    category: 'Vitamins & Performance',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 51,
    drapReg: 'GSY-VET-0985',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-CLR-2404',
    batchCode: 'PK-GSY-9024-C',
    activeIngredients: 'Ionic Calcium Gluconate, Bio-active Phosphorus, Vitamin D3 (Cholecalciferol), Magnesium Sulfate, Vitamin B12',
    primaryActive: 'Ionic Calcium + Vitamin D3 + Phosphorus',
    indication: 'Correction of thin-shelled and cracked eggs, cage layer fatigue, rickets, weak legs, and tibia dyschondroplasia in broilers and laying hens.',
    targetOrgan: 'Skeletal System & Uterine Shell Gland',
    speedOfAction: 'Fast Absorption (2 – 4 Hours)',
    modeInWater: 'Completely Soluble Oral Liquid (Zero Precipitation)',
    vaccineCompatibility: 'Safe co-administration with routine flock supplements',
    withdrawalPeriod: '0 Days (Essential Nutritional Minerals)',
    recommendedDilution: '1ml per 1 to 2 Litres of fresh drinking water',
    standardRate: 2400,
    originalPrice: 2750,
    inStock: true,
    categoryBadge: 'Bone & Eggshell Booster',
    clinicalTag: 'Eggshell Matrix',
    fcrBenefit: 'Shell Quality 99%',
    dispatchHub: 'Rawalpindi / Lahore Central Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store below 25°C in a dry cool place',
    description: 'GSY Calcium Rolling delivers highly bio-available ionic calcium combined with Vitamin D3 and balanced phosphorus to eliminate eggshell breakage and strengthen broiler bone structure. Stimulates calcium transport proteins in the layer shell gland to restore thick, uniform shells during peak production.',
    bulletBenefits: [
      'Rapidly stops soft, cracked, and rough eggshells within 48 to 72 hours',
      'Prevents cage layer fatigue, bone demineralization, and broiler leg weakness',
      'High-absorption Vitamin D3 facilitates maximal calcium deposition into bone matrix',
      '100% soluble liquid formula — will not precipitate or block nipple drinker lines'
    ],
    flockSuitability: [
      'Commercial Layer',
      'Breeder Flock',
      'Commercial Broiler',
      'Backyard / Desi Aseel'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Standard Bottle', price: 2400, originalPrice: 2750, badge: 'Best Seller' },
      { format: '5 Litre', label: '5 Litres Farm Can', price: 11000, originalPrice: 12500, badge: 'Farm Pack' }
    ],
    image: gsyCalciumRollingImg,
    pharmacologicalDynamics: [
      {
        title: 'Shell Gland Transport Stimulator',
        description: 'Bio-available D3 activates calbindin synthesis, driving rapid calcium transport into nocturnal shell formation.',
        metric: '+26%',
        metricLabel: 'Shell Thickness'
      },
      {
        title: 'Tibia Mineralization Matrix',
        description: 'Balanced ionic calcium-to-phosphorus ratio of 2:1 ensures optimal femur and tibia cortex strength.',
        metric: '100% Soluble',
        metricLabel: 'Zero Sludge'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1ml per 1 - 2 Litres Water',
      instructions: 'For layers with soft shells, administer 1ml/L in afternoon water for 5 to 7 days. For growing broilers, administer 1ml/2L twice weekly.'
    }
  },
  {
    id: 'gsy-complex-enzyme',
    name: 'GSY Complex Enzyme',
    tagline: 'Multi-Enzyme Bio-Complex for Maximum Feed Digestibility, Nutrient Absorption & FCR Optimization',
    category: 'Digestive & Acidifiers',
    brand: 'GSY Animal Health',
    rating: 4.8,
    reviewsCount: 33,
    drapReg: 'GSY-VET-0986',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-CEN-2405',
    batchCode: 'PK-GSY-9025-E',
    activeIngredients: 'Xylanase, Beta-Glucanase, Cellulase, Protease, Amylase, Phytase & Pectinase',
    primaryActive: 'Multi-Enzyme Bio-Complex (NSP Degrading Enzymes + Phytase)',
    indication: 'Breaks down non-starch polysaccharides (NSP), lowers gut viscosity, prevents sticky wet droppings, enhances feed conversion ratio (FCR), and accelerates broiler weight gain.',
    targetOrgan: 'Gastrointestinal Tract & Ingested Feed Digesta',
    speedOfAction: 'Immediate in Gut Digesta',
    modeInWater: 'Water-Soluble Powder & Feed Premix',
    vaccineCompatibility: '100% Compatible with all standard feed and drinking water programs',
    withdrawalPeriod: '0 Days (Natural Bio-Enzyme)',
    recommendedDilution: '1g per 4 Litres of water or 100g to 200g per tonne of feed',
    standardRate: 3450,
    originalPrice: 3900,
    inStock: true,
    categoryBadge: 'Digestive Enzyme Complex',
    clinicalTag: 'FCR Maximizer',
    fcrBenefit: '+10% FCR Boost',
    dispatchHub: 'Lahore Central Hub / Karachi Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store in a cool dry place below 25°C in sealed bag',
    description: 'GSY Complex Enzyme is a multi-spectrum bio-enzyme blend developed specifically for commercial poultry rations. Degrades complex non-starch polysaccharides (NSP) in wheat, corn, and soy diets to liberate trapped nutrients, drastically reduce intestinal viscosity, prevent wet litter, and boost uniform growth.',
    bulletBenefits: [
      'Multi-enzyme cascade (Xylanase, Glucanase, Phytase) breaks down indigestible NSP fibers',
      'Substantially lowers gut chyme viscosity, preventing pasty vent and wet litter',
      'Releases bound phosphorus and amino acids, lowering feed formulation costs',
      'Improves feed conversion ratio (FCR) by up to 8-10% in commercial broilers'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock'
    ],
    administrationRoute: [
      'Water Soluble Powder',
      'Feed Premix & Pelleting'
    ],
    variants: [
      { format: '1kg Pack', label: '1kg Foil Pack', price: 3450, originalPrice: 3900, badge: 'Standard Pack' },
      { format: '5kg Drum', label: '5kg Commercial Drum', price: 16000, originalPrice: 18000, badge: 'Commercial Tub' }
    ],
    image: gsyComplexEnzymeImg,
    pharmacologicalDynamics: [
      {
        title: 'NSP Matrix Degradation',
        description: 'Targeted xylanases cleave arabinoxylan backbones in cereal cell walls, reducing gut fluid viscosity.',
        metric: '-45%',
        metricLabel: 'Chyme Viscosity'
      },
      {
        title: 'Microflora Nutrient Shield',
        description: 'Prevents undigested starch from reaching the lower hindgut, starving pathogenic clostridia.',
        metric: '+9.4%',
        metricLabel: 'Feed Efficiency'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1g per 4 Litres Water',
      instructions: 'Mix thoroughly into drinking water or incorporate 100-200g per tonne of feed throughout the flock growing cycle.'
    }
  },
  {
    id: 'gsy-amino-ac26',
    name: 'GSY AMINO AC26-14.2',
    tagline: '26 Bio-Active Amino Acids + 14 Essential Vitamins & Trace Minerals Growth Fortifier',
    category: 'Vitamins & Performance',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 57,
    drapReg: 'GSY-VET-0987',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-AAC-2406',
    batchCode: 'PK-GSY-9026-M',
    activeIngredients: '26 Pure L-Form Amino Acids (Lysine, Methionine, Threonine, Tryptophan, Valine, Leucine, Arginine, etc.) + 14 Vitamins (A, D3, E, B1, B2, B6, B12, K3, C, Biotin, Folic Acid) & Chelated Trace Elements',
    primaryActive: '26 L-Amino Acids + 14 Vitamins',
    indication: 'Chick brooding clean-start, rapid weight gain, post-vaccination stress recovery, plumage growth, uniform flock size, and egg production drop recovery.',
    targetOrgan: 'Muscular Tissue, Feathering & Immune Organs',
    speedOfAction: 'Fast Bio-Availability (1 – 2 Hours)',
    modeInWater: '100% Water Soluble Micro-Emulsion',
    vaccineCompatibility: 'Safe co-administration (Significantly enhances vaccine antibody titers)',
    withdrawalPeriod: '0 Days (Pure Nutrients)',
    recommendedDilution: '1ml per 2 to 4 Litres of clean drinking water for 3 to 5 days',
    standardRate: 3600,
    originalPrice: 4100,
    inStock: true,
    categoryBadge: 'Amino Acid Complex',
    clinicalTag: 'Growth & Muscle',
    fcrBenefit: 'Uniform Flock +',
    dispatchHub: 'Lahore Central Hub / Peshawar Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store below 25°C away from frost and direct sunlight',
    description: 'GSY AMINO AC26-14.2 is a premium liquid nutritional concentrate providing 26 pure L-crystalline amino acids alongside 14 vital vitamins. Designed to rapidly fuel muscle mass accretion in broilers, accelerate early chick feathering, prime immune defense during brooding, and boost egg size in commercial layers.',
    bulletBenefits: [
      '26 pure L-amino acids provide instant building blocks for rapid breast muscle accretion',
      '14 essential vitamins and co-factors stimulate optimal immune antibody production',
      'Perfect for the first 10 days of chick brooding to ensure uniform flock development',
      'Restores energy and speeds recovery following disease challenges or heat stress'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel',
      'Turkey & Quail'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Standard Bottle', price: 3600, originalPrice: 4100, badge: 'Flock Vitality' },
      { format: '5 Litre', label: '5 Litres Commercial Jug', price: 16800, originalPrice: 19000, badge: 'Farm Saver' }
    ],
    image: gsyAminoAc26Img,
    pharmacologicalDynamics: [
      {
        title: 'L-Form Free Amino Acid Assimilation',
        description: 'Direct cellular uptake without requiring digestion, rapidly supporting protein synthesis within 90 minutes.',
        metric: '99.6%',
        metricLabel: 'Bioavailability'
      },
      {
        title: 'Brooding Uniformity Index',
        description: 'Nutritionally primes the bursa and thymus glands during early brooding to ensure high uniformity.',
        metric: '+14.2%',
        metricLabel: 'Immune Priming'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1ml per 2 - 4 Litres Water',
      instructions: 'Administer from Day 1 to 7 during brooding, and for 3 consecutive days after every vaccination or feed change.'
    }
  },
  {
    id: 'gsy-c-plus',
    name: 'GSY C Plus',
    tagline: 'High-Potency Vitamin C (Ascorbic Acid) + Osmolyte Resilience Complex for Extreme Climates',
    category: 'Electrolytes & Anti-Stress',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 48,
    drapReg: 'GSY-VET-0988',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-CP-2407',
    batchCode: 'PK-GSY-9027-S',
    activeIngredients: 'Pure Ascorbic Acid (Vitamin C 99%), Organic Osmolytes, Citric Acid Buffer & Protective Carrier',
    primaryActive: 'Pharmaceutical Vitamin C (Ascorbic Acid) + Osmolytes',
    indication: 'Neutralizes oxidative stress during high ambient temperatures, panting, heatwaves (38°C–48°C), debeaking, transport, and vaccination stress.',
    targetOrgan: 'Vascular Endothelium & Cellular Osmotic Gradient',
    speedOfAction: 'Instant Soluble (< 15 Minutes)',
    modeInWater: '100% Water Soluble Effervescent Powder',
    vaccineCompatibility: '100% Compatible with all standard flock programs',
    withdrawalPeriod: '0 Days (Pure Physiological Vitamin)',
    recommendedDilution: '1g per 2 to 4 Litres of fresh drinking water',
    standardRate: 2100,
    originalPrice: 2450,
    inStock: true,
    categoryBadge: 'Vitamin C Anti-Stress',
    clinicalTag: 'Heat & Stress Shield',
    fcrBenefit: 'Lowers Mortality',
    dispatchHub: 'Multan / Sahiwal Cold Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store sealed in a dry cool place below 25°C',
    description: 'GSY C Plus is a high-grade Vitamin C anti-stress formulation engineered to protect poultry against acute oxidative shock and extreme heatwaves. By neutralizing reactive oxygen species (ROS) and regulating blood cortisol levels, it prevents sudden heat prostration and maintains normal water and feed consumption.',
    bulletBenefits: [
      '99% pure Ascorbic Acid rapidly reduces blood cortisol levels and stress reactions',
      'Counters severe heat panting and respiratory alkalosis during afternoon heatwaves',
      'Strengthens vascular capillary walls to prevent internal micro-hemorrhages',
      'Enhances phagocytic immune activity and antibody response after vaccination'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel',
      'Turkey & Quail'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)',
      'Water Soluble Powder'
    ],
    variants: [
      { format: '1kg Tub', label: '1kg Sealed Pack', price: 2100, originalPrice: 2450, badge: 'Standard Pack' },
      { format: '5kg Tub', label: '5kg Commercial Tub', price: 9500, originalPrice: 11000, badge: 'Farm Tub' }
    ],
    image: gsyCPlusImg,
    pharmacologicalDynamics: [
      {
        title: 'Adrenal Corticosterone Suppression',
        description: 'Reduces plasma corticosterone levels in panting birds, stabilizing internal metabolic homeostasis.',
        metric: '-38%',
        metricLabel: 'Stress Cortisol'
      },
      {
        title: 'Endothelial Capillary Defense',
        description: 'Promotes collagen synthesis to maintain vascular integrity and prevent heat-induced hemorrhagic lesions.',
        metric: '100% Pure',
        metricLabel: 'Ascorbic Acid'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1g per 2 - 4 Litres Water',
      instructions: 'Dissolve in drinking water and offer during peak hot hours (10:30 AM to 5:00 PM) on days exceeding 32°C.'
    }
  },
  {
    id: 'gsy-electros',
    name: 'GSY ELECTROS',
    tagline: 'Precision Osmolyte, Sodium, Potassium & Bicarbonate Rehydration & Acid-Base Equilibrium Buffer',
    category: 'Electrolytes & Anti-Stress',
    brand: 'GSY Animal Health',
    rating: 4.9,
    reviewsCount: 37,
    drapReg: 'GSY-VET-0989',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-ELE-2408',
    batchCode: 'PK-GSY-9028-E',
    activeIngredients: 'Sodium Chloride, Potassium Chloride, Sodium Bicarbonate, Sodium Citrate, Dextrose Monohydrate, Magnesium Sulfate',
    primaryActive: 'Balanced Physiological Electrolytes (Na+, K+, Cl-, HCO3-) + Dextrose',
    indication: 'Rapid flock rehydration, replacement of vital ions lost during diarrhea, heat panting, dehydration, or transport exhaustion.',
    targetOrgan: 'Extracellular Fluid, Cellular Osmotic Gradient & Kidneys',
    speedOfAction: 'Immediate Rehydration (< 10 Minutes)',
    modeInWater: 'Instant Clear Homogeneous Oral Solution',
    vaccineCompatibility: '100% Compatible with all standard management regimens',
    withdrawalPeriod: '0 Days (Physiological Minerals)',
    recommendedDilution: '1g to 2g per Litre of drinking water (or 1ml to 2ml per Litre)',
    standardRate: 1850,
    originalPrice: 2150,
    inStock: true,
    categoryBadge: 'Electrolyte Rehydration',
    clinicalTag: 'Osmolyte Balance',
    fcrBenefit: 'Hydration Shield',
    dispatchHub: 'Multan / Faisalabad / Karachi Hub',
    isFastMoving: true,
    isFeatured: true,
    temperatureStorage: 'Store sealed in a dry cool area below 28°C',
    description: 'GSY ELECTROS is a scientifically balanced oral rehydration and electrolyte formulation. Replaces essential electrolytes (sodium, potassium, chloride, bicarbonate) lost during hyperventilation panting or diarrheic enteritis, rapidly restoring osmotic equilibrium and cellular hydration.',
    bulletBenefits: [
      'Balances physiological blood pH against respiratory alkalosis caused by panting',
      'Rapidly restores cellular hydration and blood volume during extreme summer heat',
      'Provides instant bio-energy through dextrose to revive exhausted, dehydrated birds',
      'Crucial during first arrival of day-old chicks at the shed for immediate rehydration'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel',
      'Turkey & Quail'
    ],
    administrationRoute: [
      'Drinking Water (Oral Suspension)',
      'Water Soluble Powder'
    ],
    variants: [
      { format: '1000ml', label: '1,000ml Dispenser Pack', price: 1850, originalPrice: 2150, badge: 'Standard Unit' },
      { format: '5 Litre', label: '5 Litres Farm Can', price: 8400, originalPrice: 9600, badge: 'Bulk Farm' }
    ],
    image: gsyElectrosImg,
    pharmacologicalDynamics: [
      {
        title: 'Sodium-Potassium ATPase Restoration',
        description: 'Maintains trans-membrane potential and prevents acute intracellular dehydration.',
        metric: '< 10 Mins',
        metricLabel: 'Cellular Uptake'
      },
      {
        title: 'Blood Buffer Neutralization',
        description: 'Sodium bicarbonate and citrate buffer blood pH, preventing sudden collapse from respiratory alkalosis.',
        metric: 'pH 7.35',
        metricLabel: 'Acid-Base Balance'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1g to 2g per Litre Water',
      instructions: 'Provide continuously in drinking water during hot hours or for 24-48 hours following diarrheal outbreaks or chick arrival.'
    }
  },
  {
    id: 'gsy-dis-15-plus',
    name: 'GSY DIS 15 PLUS',
    tagline: 'Glutaraldehyde 15% + QAC Dual-Chain Synergistic High-Level Virucidal Terminal Disinfectant',
    category: 'Biosecurity & Disinfectants',
    brand: 'GSY Animal Health',
    rating: 5.0,
    reviewsCount: 41,
    drapReg: 'GSY-VET-0990',
    drapLic: 'VET-IMP/0412',
    lotNumber: 'GSY-DIS-2409',
    batchCode: 'PK-GSY-9029-D',
    activeIngredients: 'Glutaraldehyde 15%, Didecyl Dimethyl Ammonium Chloride (DDAC) 10%, Terpene Stabilizers & Penetrating Agents',
    primaryActive: 'Glutaraldehyde (15%) + Dual-Chain QAC (10%)',
    indication: 'Terminal shed wash, vehicle disinfection, equipment sanitization, evaporative cooling pad cleaning, foot dip barriers, and hatchery biosecurity.',
    targetOrgan: 'Shed Surfaces, Concrete, Drinker Pipelines & Biosecurity Barriers',
    speedOfAction: 'Rapid Contact Kill (< 10 Minutes)',
    modeInWater: '1:200 Terminal Shed Wash Dilution',
    vaccineCompatibility: 'Terminal downtime only (Do NOT give in drinking water during live vaccination)',
    withdrawalPeriod: '0 Days (Surface Sanitation Formulation)',
    recommendedDilution: 'Terminal wash: 1 Litre per 200 Litres water (1:200); Footbaths: 1 Litre per 100 Litres water (1:100)',
    standardRate: 5200,
    originalPrice: 5800,
    inStock: true,
    categoryBadge: 'Virucidal Disinfectant',
    clinicalTag: 'Pathogen Shield',
    fcrBenefit: 'DEFRA Grade 99.9%',
    dispatchHub: 'Lahore / Multan Chemical Hub',
    isFastMoving: false,
    isFeatured: true,
    temperatureStorage: 'Store sealed in a ventilated shed storage area',
    description: 'GSY DIS 15 PLUS is a professional heavy-duty virucidal disinfectant combining 15% Glutaraldehyde with 10% dual-chain quaternary ammonium compounds. Engineered to destroy enveloped and non-enveloped poultry viruses including Newcastle Disease (ND), Avian Influenza (AI), and Infectious Bursal Disease (IBD/Gumboro). Penetrates tough organic matter and shed biofilm.',
    bulletBenefits: [
      'Dual-action Glutaraldehyde + QAC penetrates organic poultry matter and biofilm',
      '99.999% proven virucidal kill against Avian Influenza, Newcastle, and Gumboro (IBD)',
      'Sterilizes shed walls, ceiling curtains, cooling pads, and automated feeder lines',
      'High-economy dilution: 1 Litre makes 200 Litres of potent terminal disinfectant spray'
    ],
    flockSuitability: [
      'Commercial Broiler',
      'Commercial Layer',
      'Breeder Flock',
      'Backyard / Desi Aseel'
    ],
    administrationRoute: [
      'Shed Thermal Fogging / Spray'
    ],
    variants: [
      { format: '5 Litre Can', label: '5 Litres Standard Can', price: 5200, originalPrice: 5800, badge: 'Standard Can' },
      { format: '20L Drum', label: '20 Litres Commercial Drum', price: 19500, originalPrice: 22000, badge: 'Hazmat Drum' }
    ],
    image: gsyDis15PlusImg,
    pharmacologicalDynamics: [
      {
        title: 'Viral Capsid Protein Cross-Linking',
        description: 'Glutaraldehyde binds and cross-links outer capsid proteins, destroying viral infectivity within 10 minutes.',
        metric: '99.999%',
        metricLabel: 'Virucidal Kill'
      },
      {
        title: 'Deep Biofilm Penetration',
        description: 'Dual-chain QAC lowers surface tension, allowing disinfectant to penetrate deep into microporous wood and concrete cracks.',
        metric: '1:200',
        metricLabel: 'Dilution Power'
      }
    ],
    waterIntakeProtocol: {
      ratio: '1 Litre per 200 Litres Water',
      instructions: 'Apply thoroughly to all shed surfaces, feeders, and curtains using power pressure sprayers during flock downtime.'
    }
  }
];

export const CATEGORIES_LIST = [
  'All Poultry Medicine',
  'Respiratory Solutions',
  'Antibiotics & Anti-Infectives',
  'Vitamins & Performance',
  'Liver Tonics & Detox',
  'Digestive & Acidifiers',
  'Electrolytes & Anti-Stress',
  'Biosecurity & Disinfectants'
];

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Faisalabad',
  'Rawalpindi',
  'Gujranwala',
  'Peshawar',
  'Multan',
  'Hyderabad',
  'Islamabad',
  'Quetta',
  'Bahawalpur',
  'Sargodha',
  'Sialkot',
  'Sukkur',
  'Jhang',
  'Sheikhupura',
  'Rahim Yar Khan',
  'Gujrat',
  'Mardan',
  'Kasur',
  'Sahiwal',
  'Okara',
  'Wah Cantt',
  'Abbottabad',
  'Muzaffarabad'
];
