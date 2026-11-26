export type FlockType = 
  | 'Commercial Broiler'
  | 'Commercial Layer'
  | 'Breeder Flock'
  | 'Backyard / Desi Aseel'
  | 'Turkey & Quail';

export type TherapeuticCategory = 
  | 'Respiratory Solutions'
  | 'Vitamins & Performance'
  | 'Digestive & Acidifiers'
  | 'Liver Tonics & Detox'
  | 'Electrolytes & Anti-Stress'
  | 'Biosecurity & Disinfectants'
  | 'Antibiotics & Anti-Infectives'
  | 'Dewormers & Parasiticides';

export type AdministrationRoute = 
  | 'Drinking Water (Oral Suspension)'
  | 'Water Soluble Powder'
  | 'Feed Premix & Pelleting'
  | 'Shed Thermal Fogging / Spray';

export interface ProductVariant {
  format: string; // e.g., '100ml', '500ml', '1000ml', '5 Litre'
  label: string;
  price: number;
  originalPrice?: number;
  badge?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: TherapeuticCategory;
  brand: string;
  rating: number;
  reviewsCount: number;
  drapReg: string;
  drapLic: string;
  lotNumber: string;
  batchCode: string;
  activeIngredients: string;
  indication: string;
  primaryActive: string;
  targetOrgan: string;
  speedOfAction: string;
  modeInWater: string;
  vaccineCompatibility: string;
  withdrawalPeriod: string;
  recommendedDilution: string;
  standardRate: number; // in PKR
  originalPrice?: number;
  inStock: boolean;
  categoryBadge: string;
  clinicalTag: string;
  fcrBenefit?: string;
  flockSuitability: FlockType[];
  administrationRoute: AdministrationRoute[];
  poultryConditions?: string[];
  variants: ProductVariant[];
  image: string;
  dispatchHub: string;
  isFastMoving?: boolean;
  isFeatured?: boolean;
  temperatureStorage: string; // e.g. '2°C - 8°C' or 'Below 25°C'
  description: string;
  bulletBenefits: string[];
  pharmacologicalDynamics: {
    title: string;
    description: string;
    metric?: string;
    metricLabel?: string;
  }[];
  waterIntakeProtocol: {
    ratio: string;
    instructions: string;
  };
}

export interface CartItem {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface OrderDetails {
  orderId: string;
  orderDate: string;
  farmName: string;
  contactPerson: string;
  phone: string;
  email: string;
  province: string;
  city: string;
  district?: string;
  tehsil?: string;
  landmark?: string;
  address: string;
  logisticsMethod: 'standard' | 'coldlock';
  logisticsFee: number;
  paymentMethod: 'cod' | 'jazzcash' | 'easypaisa' | 'raast' | 'card';
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  coldChainTrackingCode: string;
  estimatedDeliveryDate: string;
}
