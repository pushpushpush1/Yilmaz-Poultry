export interface FashionVariant {
  size: string;
  inStock: boolean;
}

export interface FashionProduct {
  id: string;
  name: string;
  category: 'WOMAN' | 'MAN' | 'SHOES' | 'ACCESSORIES' | 'FRAGRANCE & LIVING' | 'E-GIFT CARD' | 'CLEARANCE';
  subcategory: string;
  price: number;
  originalPrice?: number;
  color: string;
  colorHex: string;
  sizes: FashionVariant[];
  image: string;
  description: string;
  fabric: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  careDetails: string[];
}

import lamaFashionHeroImg from '../assets/images/lama_luxury_fashion_hero_1790541751150.jpg';
import lamaWomanImg from '../assets/images/lama_woman_collection_1790541763658.jpg';
import lamaManImg from '../assets/images/lama_man_collection_1790541776934.jpg';

export const LAMA_HERO_IMAGE = lamaFashionHeroImg;
export const LAMA_WOMAN_IMAGE = lamaWomanImg;
export const LAMA_MAN_IMAGE = lamaManImg;

export const FASHION_CATEGORIES = [
  'WOMAN',
  'MAN',
  'SHOES',
  'ACCESSORIES',
  'FRAGRANCE & LIVING',
  'E-GIFT CARD',
  'CLEARANCE'
] as const;

export type FashionCategoryType = typeof FASHION_CATEGORIES[number];

export const FASHION_PRODUCTS: FashionProduct[] = [
  // WOMAN
  {
    id: 'w-linen-blazer',
    name: 'Structured Double-Breasted Linen Blazer',
    category: 'WOMAN',
    subcategory: 'Tailoring & Blazers',
    price: 8950,
    originalPrice: 10500,
    color: 'Forest Olive',
    colorHex: '#1E3329',
    sizes: [
      { size: 'XS', inStock: true },
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: false },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Cut from premium European flax linen with a refined shoulder drape, horn button fastening, and partial silk-touch lining for effortless summer layering.',
    fabric: '100% Belgian Flax Linen',
    isNewArrival: true,
    isBestSeller: true,
    careDetails: ['Dry clean only', 'Low iron with pressing cloth', 'Do not tumble dry']
  },
  {
    id: 'w-silk-dress',
    name: 'Bias-Cut Mulberry Silk Slip Dress',
    category: 'WOMAN',
    subcategory: 'Dresses',
    price: 12450,
    color: 'Deep Navy Green',
    colorHex: '#0F2D21',
    sizes: [
      { size: 'XS', inStock: true },
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Cut on the bias for a fluid, body-skimming contour. Features delicate adjustable French rouleau straps and a soft cowl neckline.',
    fabric: '100% Grade 6A Mulberry Silk (19 Momme)',
    isNewArrival: true,
    careDetails: ['Hand wash cold with silk detergent', 'Line dry in shade', 'Cool iron reverse']
  },
  {
    id: 'w-pleated-trouser',
    name: 'Wide-Leg Pleated Tailored Trouser',
    category: 'WOMAN',
    subcategory: 'Trousers',
    price: 5450,
    originalPrice: 6200,
    color: 'Chalk Ivory',
    colorHex: '#F2EFEB',
    sizes: [
      { size: '26', inStock: true },
      { size: '28', inStock: true },
      { size: '30', inStock: true },
      { size: '32', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'High-waisted silhouette with inverted front pleats, hidden zip fly, and deep slant pockets. Tailored drape that falls gracefully over flats or heels.',
    fabric: '68% Tencel Lyocell, 32% Cotton',
    isBestSeller: true,
    careDetails: ['Gentle cycle 30°C', 'Steam iron', 'Do not bleach']
  },
  {
    id: 'w-poplin-shirt',
    name: 'Oversized Crisp Cotton Poplin Shirt',
    category: 'WOMAN',
    subcategory: 'Shirts & Tops',
    price: 4250,
    color: 'Pure White',
    colorHex: '#FFFFFF',
    sizes: [
      { size: 'XS', inStock: true },
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Architectural boyfriend fit with elongated cuffs, mother-of-pearl buttons, and a curved hem. Crafted from high-density Egyptian cotton.',
    fabric: '100% Egyptian Giza Cotton',
    isNewArrival: true,
    careDetails: ['Machine wash warm', 'Warm iron while damp', 'Hang to dry']
  },

  // MAN
  {
    id: 'm-linen-shirt',
    name: 'Camp-Collar Relaxed Linen Shirt',
    category: 'MAN',
    subcategory: 'Casual Shirts',
    price: 4950,
    color: 'Deep Navy Green',
    colorHex: '#0F2D21',
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: true },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Woven with airy open-weave linen yarn. Styled with a Cuban retro collar, clean French placket, and subtle chest pocket.',
    fabric: '100% Breathable European Linen',
    isNewArrival: true,
    isBestSeller: true,
    careDetails: ['Machine wash cold', 'Hang dry in shade', 'Warm iron']
  },
  {
    id: 'm-pleated-chino',
    name: 'Tailored Single-Pleat Chino Trousers',
    category: 'MAN',
    subcategory: 'Trousers',
    price: 6250,
    originalPrice: 7500,
    color: 'Stone Sand',
    colorHex: '#D8D0C5',
    sizes: [
      { size: '30', inStock: true },
      { size: '32', inStock: true },
      { size: '34', inStock: true },
      { size: '36', inStock: false },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Contemporary relaxed tapered fit featuring side waist adjusters, front pleats, and horn buttons. Ideal for warm weather smart-casual styling.',
    fabric: '98% Pima Cotton, 2% Elastane',
    isBestSeller: true,
    careDetails: ['Machine wash 30°C', 'Do not tumble dry', 'Iron inside out']
  },
  {
    id: 'm-harrington-jacket',
    name: 'Minimalist Lightweight Harrington Jacket',
    category: 'MAN',
    subcategory: 'Outerwear',
    price: 9850,
    color: 'Charcoal Navy',
    colorHex: '#1B262C',
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: true },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Clean-lined transitional blouson with two-way matte gunmetal zip, button-stand collar, and internal storm welt pocket.',
    fabric: '100% Water-Repellent Cotton Gabardine',
    isNewArrival: true,
    careDetails: ['Professional dry clean only', 'Cool iron']
  },
  {
    id: 'm-supima-tee',
    name: 'Heavyweight Supima Cotton Crewneck Tee',
    category: 'MAN',
    subcategory: 'T-Shirts & Polos',
    price: 2850,
    color: 'Sage Moss',
    colorHex: '#4A5B4C',
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: true },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Constructed from 240 GSM organic long-staple Supima cotton for an opaque, structured drape that retains its shape wash after wash.',
    fabric: '100% Supima Organic Cotton (240 GSM)',
    isBestSeller: true,
    careDetails: ['Machine wash warm', 'Tumble dry low', 'Iron medium']
  },

  // SHOES
  {
    id: 's-leather-loafer',
    name: 'Hand-Burnished Calfskin Penny Loafers',
    category: 'SHOES',
    subcategory: 'Loafers & Flats',
    price: 11500,
    color: 'Burnished Espresso',
    colorHex: '#2B1E17',
    sizes: [
      { size: '40', inStock: true },
      { size: '41', inStock: true },
      { size: '42', inStock: true },
      { size: '43', inStock: true },
      { size: '44', inStock: false },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Blake-stitched construction with supple full-grain Italian calf leather, memory-foam cushioned insole, and stacked leather heel.',
    fabric: '100% Full Grain Calf Leather, Leather Sole',
    isNewArrival: true,
    isBestSeller: true,
    careDetails: ['Wipe clean with soft damp cloth', 'Condition with leather balm quarterly', 'Use cedar shoe trees']
  },
  {
    id: 's-minimalist-sneaker',
    name: 'Monochrome Suede & Leather Court Sneaker',
    category: 'SHOES',
    subcategory: 'Sneakers',
    price: 9450,
    originalPrice: 11000,
    color: 'Chalk White / Forest Accent',
    colorHex: '#ECEBE4',
    sizes: [
      { size: '40', inStock: true },
      { size: '41', inStock: true },
      { size: '42', inStock: true },
      { size: '43', inStock: true },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Clean-profile cupsole sneaker crafted with supple nappa leather and suede overlays. Featuring gold foil debossed monogram on the heel tab.',
    fabric: 'Calf Nappa Leather & Margom Rubber Sole',
    isBestSeller: true,
    careDetails: ['Specialist leather clean', 'Waterproof spray prior to first wear']
  },

  // ACCESSORIES
  {
    id: 'a-leather-tote',
    name: 'Architectural Minimalist Leather Tote',
    category: 'ACCESSORIES',
    subcategory: 'Bags & Totes',
    price: 9850,
    color: 'Navy Green / Deep Olive',
    colorHex: '#0F2D21',
    sizes: [
      { size: 'One Size', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Seamless unlined full-grain pebbled leather shopper with magnetic top closure, interior zip pouch, and reinforced tubular handles that comfortably fit over the shoulder.',
    fabric: '100% Semi-Aniline Cowhide Leather',
    isNewArrival: true,
    careDetails: ['Store in included dust bag', 'Avoid contact with harsh liquids']
  },
  {
    id: 'a-silk-scarf',
    name: 'Geometric Monogram Silk Twill Carré',
    category: 'ACCESSORIES',
    subcategory: 'Scarves',
    price: 3250,
    color: 'Emerald & Champagne',
    colorHex: '#143C2E',
    sizes: [
      { size: '70x70 cm', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Hand-rolled edges with an archival geometric motif rendered in muted tones. Wear around the neck, hair, or tied to your handbag handle.',
    fabric: '100% Silk Twill (16mm)',
    isBestSeller: true,
    careDetails: ['Dry clean or gentle hand wash', 'Iron with silk setting']
  },

  // FRAGRANCE & LIVING
  {
    id: 'f-santal-extrait',
    name: 'Santal & Smoked Cardamom Extrait de Parfum (50ml)',
    category: 'FRAGRANCE & LIVING',
    subcategory: 'Extrait de Parfum',
    price: 7450,
    color: 'Amber Glass',
    colorHex: '#6D4C3D',
    sizes: [
      { size: '50ml', inStock: true },
      { size: '100ml', inStock: true },
    ],
    image: LAMA_HERO_IMAGE,
    description: 'A hypnotic woody spicy blend opening with crushed cardamom and pink pepper, descending into creamy Australian sandalwood, cedarwood, and smoky amber resin.',
    fabric: '30% Fragrance Concentration (Extrait)',
    isNewArrival: true,
    isBestSeller: true,
    careDetails: ['Store away from direct sunlight', 'Flammable until dry']
  },
  {
    id: 'f-fig-candle',
    name: 'Amber Resin & Wild Fig Scented Soy Candle',
    category: 'FRAGRANCE & LIVING',
    subcategory: 'Home Fragrance',
    price: 3200,
    color: 'Matte Forest Ceramic',
    colorHex: '#0F2D21',
    sizes: [
      { size: '280g (60 hrs)', inStock: true },
    ],
    image: LAMA_HERO_IMAGE,
    description: 'Hand-poured in a textured ceramic vessel featuring notes of sun-warmed fig leaves, black amber, and fresh cut cedar. Lead-free cotton wick.',
    fabric: '100% Natural Soy & Botanical Wax',
    isBestSeller: true,
    careDetails: ['Trim wick to 5mm before lighting', 'Burn 2-3 hours per cycle']
  },

  // E-GIFT CARD
  {
    id: 'g-card',
    name: 'LAMA Digital Luxury E-Gift Card',
    category: 'E-GIFT CARD',
    subcategory: 'Gift Vouchers',
    price: 5000,
    color: 'Navy Green & Gold',
    colorHex: '#0F2D21',
    sizes: [
      { size: 'Rs. 2,500', inStock: true },
      { size: 'Rs. 5,000', inStock: true },
      { size: 'Rs. 10,000', inStock: true },
      { size: 'Rs. 25,000', inStock: true },
    ],
    image: LAMA_HERO_IMAGE,
    description: 'The definitive gift of modern luxury. Delivered instantly via email or SMS with a personalized bespoke message and digital redemption code valid across all collections.',
    fabric: 'Instant Digital Delivery',
    careDetails: ['No expiration date', 'Redeemable online & in flagship stores']
  },

  // CLEARANCE
  {
    id: 'c-wool-knit',
    name: 'Fine Gauge Merino Wool V-Neck Pullover',
    category: 'CLEARANCE',
    subcategory: 'Knitwear',
    price: 3900,
    originalPrice: 6500,
    color: 'Deep Forest Green',
    colorHex: '#143C2E',
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: false },
      { size: 'L', inStock: true },
    ],
    image: LAMA_MAN_IMAGE,
    description: 'Spun from ultra-fine 19.5 micron Australian Merino wool for seasonless temperature regulation and cloud-soft hand feel.',
    fabric: '100% Extra-fine Merino Wool',
    careDetails: ['Hand wash cold inside out', 'Dry flat', 'Do not wring']
  },
  {
    id: 'c-pleated-skirt',
    name: 'Permanent Pleat Poplin Midi Skirt',
    category: 'CLEARANCE',
    subcategory: 'Skirts',
    price: 3480,
    originalPrice: 5800,
    color: 'Muted Taupe',
    colorHex: '#A3998E',
    sizes: [
      { size: 'XS', inStock: true },
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
    ],
    image: LAMA_WOMAN_IMAGE,
    description: 'Sharp knife pleats engineered into crisp cotton poplin with a flat tailored waistband and invisible side zip.',
    fabric: '100% Cotton Poplin',
    careDetails: ['Machine wash gentle', 'Hang dry to preserve pleats']
  }
];
