import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Snowflake, 
  ArrowRight, 
  MessageCircle, 
  Calculator, 
  Star, 
  Check, 
  ShoppingCart, 
  ChevronRight, 
  Eye, 
  Flame, 
  BadgePercent,
  CheckCircle2,
  Stethoscope,
  Info
} from 'lucide-react';
import { Product } from '../types/pharmacy';
import { 
  LAMA_HERO_IMAGE, 
  POULTRY_CONDITIONS, 
  LAMA_FEATURED_CATEGORIES, 
  PoultryCondition 
} from '../data/pharmacyData';

interface HomeViewProps {
  products: Product[];
  onNavigate: (view: string, productId?: string) => void;
  onAddToCart: (product: Product, format: string, quantity: number) => void;
  onBuyNow?: (product: Product, format?: string, quantity?: number) => void;
  onOpenConsultation: (type?: 'vet-call' | 'wholesale') => void;
  onOpenDosageCalculator: () => void;
  onQuickView?: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  onNavigate,
  onAddToCart,
  onBuyNow,
  onOpenConsultation,
  onOpenDosageCalculator,
  onQuickView,
}) => {
  // Selected condition for "Shop by Poultry Condition / Disease"
  const [selectedConditionId, setSelectedConditionId] = useState<string>('crd');
  
  // Track selected pack size on individual cards: { [productId]: format }
  const [cardSelectedFormat, setCardSelectedFormat] = useState<Record<string, string>>({});
  
  // Transient added feedback for product cards
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

  const activeCondition = POULTRY_CONDITIONS.find(c => c.id === selectedConditionId) || POULTRY_CONDITIONS[0];

  // Filter products matching condition
  const conditionFilteredProducts = products.filter(p => {
    if (selectedConditionId === 'all') return true;
    if (selectedConditionId === 'crd') {
      return p.id === 'gsy-rd-ambrox' || p.id === 'gsy-anti-rd';
    }
    if (selectedConditionId === 'brooding') {
      return p.id === 'gsy-amino-ac26' || p.id === 'gsy-complex-enzyme' || p.id === 'gsy-c-plus';
    }
    if (selectedConditionId === 'layer') {
      return p.id === 'gsy-calcium-rolling' || p.id === 'gsy-amino-ac26';
    }
    if (selectedConditionId === 'digestion' || selectedConditionId === 'worms') {
      return p.id === 'gsy-complex-enzyme' || p.id === 'gsy-liver-guard-plus';
    }
    if (selectedConditionId === 'biosecurity') {
      return p.id === 'gsy-dis-15-plus';
    }
    return true;
  });

  const handleCardAdd = (product: Product) => {
    const format = cardSelectedFormat[product.id] || product.variants[0]?.format || '1000ml';
    onAddToCart(product, format, 1);
    
    setAddedMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleCardBuyNow = (product: Product) => {
    const format = cardSelectedFormat[product.id] || product.variants[0]?.format || '1000ml';
    if (onBuyNow) {
      onBuyNow(product, format, 1);
    } else {
      onAddToCart(product, format, 1);
      onNavigate('checkout');
    }
  };

  const handleSelectFormat = (productId: string, format: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardSelectedFormat(prev => ({ ...prev, [productId]: format }));
  };

  // Real products list
  const bestSellers = products;

  return (
    <div className="bg-white min-h-screen text-[#111815] pb-20">
      
      {/* 1. LAMA RETAIL FULL-WIDTH HERO BANNER */}
      <section className="relative w-full min-h-[520px] md:min-h-[620px] flex items-center bg-[#0F2D21] overflow-hidden">
        {/* Full-width editorial background image */}
        <img 
          src={LAMA_HERO_IMAGE} 
          alt="Alpha Care Poultry Medicine" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.08]"
        />

        {/* Minimalist sleek gradient overlay for high contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2D21]/95 via-[#0F2D21]/75 to-transparent"></div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-white">
          <div className="max-w-2xl space-y-6">
            
            {/* LAMA-style Minimalist Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-[10px] font-bold uppercase tracking-[0.25em]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>PAKISTAN'S PREMIER VETERINARY DISPENSARY</span>
            </div>

            {/* Editorial Luxury Lora Headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.08]">
              Precision Healthcare for Modern Poultry Flocks.
            </h1>

            {/* Clean Editorial Sans Subtitle */}
            <p className="text-sm sm:text-base text-white/85 font-normal leading-relaxed max-w-lg">
              Authentic DRAP-certified antibiotics, water-soluble vitamins, respiratory solutions, and virucidal biosecurity delivered cold-chain to farm gates nationwide.
            </p>

            {/* High-Contrast LAMA Style Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => onNavigate('catalog')}
                className="px-6 py-3.5 bg-white text-[#0F2D21] hover:bg-neutral-100 text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center gap-2"
              >
                <span>EXPLORE MEDICINES</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('shop-by-condition');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest border border-white/30 transition-colors"
              >
                SHOP BY CONDITION
              </button>

              <button
                onClick={onOpenDosageCalculator}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-3.5 bg-[#173E2E]/80 hover:bg-[#173E2E] text-emerald-300 text-xs font-bold uppercase tracking-wider border border-white/15 transition-colors"
              >
                <Calculator className="w-4 h-4 text-emerald-300" />
                <span>DOSAGE SOLVER</span>
              </button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="pt-4 flex items-center gap-6 text-[11px] text-white/70 font-medium">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% DRAP Registered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>EPS Cold-Chain Transit</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>COD at Farm Gate</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. LAMA CATEGORY CARDS SHOWCASE (Antibiotics, Vaccines, Supplements, Biosecurity) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-neutral-200 pb-4">
          <div>
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] block mb-1">
              CURATED THERAPEUTICS
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111815] tracking-tight">
              Featured Categories
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0F2D21] hover:underline"
          >
            <span>VIEW ALL CATEGORIES</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Category Tiles with LAMA retail aesthetic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LAMA_FEATURED_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('catalog')}
              className="group cursor-pointer bg-white border border-neutral-200 hover:border-[#0F2D21] transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-6 bg-[#F4F7F5] aspect-4/3 flex items-center justify-center relative overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#0F2D21] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                  {cat.badge}
                </span>
              </div>
              <div className="p-5 bg-white border-t border-neutral-100 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#111815] group-hover:text-[#0F2D21] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-1">
                    {cat.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-[#0F2D21]">
                  <span className="text-[11px] text-neutral-400 font-medium">{cat.itemCount}</span>
                  <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    SHOP NOW →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY POULTRY CONDITION / DISEASE (Interactive Clinical Section) */}
      <section id="shop-by-condition" className="max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <div className="bg-[#F4F7F5] border border-neutral-200 p-6 sm:p-10">
          
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#0F2D21] mb-1">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>CLINICAL DIAGNOSTIC DIRECTORY</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111815] tracking-tight">
              Shop by Poultry Condition & Symptoms
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
              Select your flock's presenting field symptoms below to instantly access veterinary recommended treatments and dilution protocols.
            </p>
          </div>

          {/* Condition Selector Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {POULTRY_CONDITIONS.slice(0, 5).map((cond) => {
              const isSelected = selectedConditionId === cond.id;
              return (
                <button
                  key={cond.id}
                  onClick={() => setSelectedConditionId(cond.id)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all border ${
                    isSelected
                      ? 'bg-[#0F2D21] text-white border-[#0F2D21] shadow-xs'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {cond.name}
                </button>
              );
            })}
          </div>

          {/* Condition Details Card */}
          <div className="bg-white border border-neutral-200 p-5 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                <h3 className="text-sm font-bold text-[#111815]">{activeCondition.name}</h3>
                <span className="text-xs text-neutral-400">·</span>
                <span className="text-xs text-[#0F2D21] font-semibold">{activeCondition.recommendedCategory}</span>
              </div>
              <p className="text-xs text-neutral-600 mt-1">
                <strong>Key Symptoms:</strong> {activeCondition.symptoms}
              </p>
            </div>
            <button
              onClick={() => onOpenConsultation('vet-call')}
              className="px-4 py-2 bg-[#F4F7F5] hover:bg-neutral-200 text-[#0F2D21] text-xs font-bold uppercase tracking-wider border border-neutral-300 transition-colors whitespace-nowrap flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
              <span>Consult Vet on WhatsApp</span>
            </button>
          </div>

          {/* Filtered Recommended Medicines Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {conditionFilteredProducts.map((product) => {
              const selectedFormat = cardSelectedFormat[product.id] || product.variants[0]?.format || '1000ml';
              const activeVariant = product.variants.find(v => v.format === selectedFormat) || product.variants[0];
              const price = activeVariant.price;
              const originalPrice = activeVariant.originalPrice || product.originalPrice;
              const isAdded = addedMap[product.id];

              return (
                <div
                  key={product.id}
                  className="bg-white border border-neutral-200 hover:border-[#0F2D21] transition-all flex flex-col justify-between group"
                >
                  <div 
                    onClick={() => onNavigate('product-detail', product.id)}
                    className="p-5 cursor-pointer relative flex flex-col items-center"
                  >
                    {/* Top status line */}
                    <div className="w-full flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-[#0F2D21] bg-[#F4F7F5] border border-neutral-200 px-1.5 py-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-700" />
                        VET APPROVED
                      </span>
                      {product.inStock && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          In Stock
                        </span>
                      )}
                    </div>

                    {/* Image Container with smooth hover zoom */}
                    <div className="w-full aspect-square max-h-48 flex items-center justify-center p-2 mb-3 bg-[#F4F7F5] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block w-full truncate">
                      {product.brand} · {product.categoryBadge}
                    </span>
                    <h4 className="font-editorial text-sm font-bold text-[#111815] group-hover:text-[#0F2D21] transition-colors leading-tight line-clamp-1 w-full mt-0.5">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-neutral-500 line-clamp-2 w-full mt-1 leading-snug">
                      {product.tagline}
                    </p>

                    {/* Price */}
                    <div className="w-full mt-2.5 flex items-baseline gap-2">
                      <span className="text-base font-bold text-[#0F2D21]">
                        Rs. {price.toLocaleString()}
                      </span>
                      {originalPrice && (
                        <span className="text-xs text-neutral-400 line-through">
                          Rs. {originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Pack Size Selector & Action Buttons */}
                  <div className="p-4 pt-0 border-t border-neutral-100 space-y-2.5">
                    {/* Pack size chips */}
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
                      {product.variants.map((v) => (
                        <button
                          key={v.format}
                          onClick={(e) => handleSelectFormat(product.id, v.format, e)}
                          className={`px-2 py-1 text-[10px] font-bold uppercase transition-all whitespace-nowrap border ${
                            selectedFormat === v.format
                              ? 'border-[#0F2D21] bg-[#0F2D21] text-white'
                              : 'border-neutral-200 text-neutral-600 hover:border-neutral-400 bg-neutral-50'
                          }`}
                        >
                          {v.format}
                        </button>
                      ))}
                    </div>

                    {/* Dual Action: Add to Cart & Buy Now */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCardAdd(product)}
                        disabled={isAdded}
                        className={`flex-1 py-2 px-2 text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${
                          isAdded
                            ? 'bg-[#173E2E] text-white'
                            : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3 h-3" />
                            <span>ADD TO CART</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => handleCardBuyNow(product)}
                        className="py-2 px-2.5 text-[11px] font-bold uppercase tracking-wider bg-emerald-800 hover:bg-emerald-900 text-white transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                      >
                        <span>BUY NOW</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. ESSENTIAL FLOCK FORMULARY (ALL REAL PRODUCTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-neutral-200 pb-4">
          <div>
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] block mb-1">
              AUTHORIZED VETERINARY FORMULARY
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111815] tracking-tight">
              Essential Poultry Medicines & Supplements
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0F2D21] hover:underline"
          >
            <span>VIEW COMPLETE CATALOG ({products.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Responsive Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {bestSellers.map((product) => {
            const selectedFormat = cardSelectedFormat[product.id] || product.variants[0]?.format || '1000ml';
            const activeVariant = product.variants.find(v => v.format === selectedFormat) || product.variants[0];
            const price = activeVariant.price;
            const originalPrice = activeVariant.originalPrice || product.originalPrice;
            const isAdded = addedMap[product.id];

            return (
              <div
                key={product.id}
                className="bg-white border border-neutral-200 hover:border-[#0F2D21] transition-all flex flex-col justify-between group shadow-xs hover:shadow-md"
              >
                <div 
                  onClick={() => onNavigate('product-detail', product.id)}
                  className="p-5 cursor-pointer flex flex-col items-center"
                >
                  {/* Card Top Header */}
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-[#0F2D21] bg-[#F4F7F5] border border-neutral-200 px-1.5 py-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-700" />
                      VET APPROVED
                    </span>
                    {product.inStock && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        In Stock
                      </span>
                    )}
                  </div>

                  {/* Clean Product Visual Container with Hover Zoom */}
                  <div className="w-full aspect-square max-h-52 flex items-center justify-center p-3 mb-3 bg-[#F4F7F5] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Brand & Title */}
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block w-full truncate">
                    {product.brand} · {product.categoryBadge}
                  </span>
                  <h3 className="font-editorial text-base font-bold text-[#111815] group-hover:text-[#0F2D21] transition-colors leading-snug line-clamp-1 w-full mt-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-neutral-500 line-clamp-2 w-full mt-1 leading-snug">
                    {product.tagline}
                  </p>

                  {/* Star Rating */}
                  <div className="w-full flex items-center gap-1 text-xs text-amber-500 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                    <span className="text-[11px] font-bold text-[#111815] ml-1">{product.rating}</span>
                    <span className="text-[10px] text-neutral-400">({product.reviewsCount})</span>
                  </div>

                  {/* Real-time price based on chosen pack size */}
                  <div className="w-full mt-2.5 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-[#0F2D21]">
                      Rs. {price.toLocaleString()}
                    </span>
                    {originalPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        Rs. {originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Pack Size Selector & Action Buttons */}
                <div className="p-4 pt-0 border-t border-neutral-100 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] text-neutral-400 font-semibold uppercase">
                    <span>Select Pack Size:</span>
                    <span className="text-[#0F2D21] font-bold">{selectedFormat}</span>
                  </div>

                  {/* Pack size chips */}
                  <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.format}
                        onClick={(e) => handleSelectFormat(product.id, v.format, e)}
                        className={`px-2 py-1 text-[10px] font-bold uppercase transition-all whitespace-nowrap border ${
                          selectedFormat === v.format
                            ? 'border-[#0F2D21] bg-[#0F2D21] text-white'
                            : 'border-neutral-200 text-neutral-600 hover:border-neutral-400 bg-neutral-50'
                        }`}
                      >
                        {v.format}
                      </button>
                    ))}
                  </div>

                  {/* Action Buttons: Add to Cart, Buy Now & Quick View */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCardAdd(product)}
                      disabled={isAdded}
                      className={`flex-1 py-2 px-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
                        isAdded
                          ? 'bg-[#173E2E] text-white'
                          : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>ADDED</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>ADD TO CART</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleCardBuyNow(product)}
                      className="py-2 px-3 text-xs font-bold uppercase tracking-wider bg-emerald-800 hover:bg-emerald-900 text-white transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <span>BUY NOW</span>
                    </button>

                    {onQuickView && (
                      <button
                        onClick={() => onQuickView(product)}
                        className="p-2 border border-neutral-300 hover:border-[#0F2D21] text-neutral-600 hover:text-[#0F2D21] bg-white transition-colors"
                        title="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TRUST FACTORS & INSTITUTIONAL STANDARDS (Cold-Chain, Quality & Standards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <div className="border border-neutral-200 p-8 sm:p-12 bg-white">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] block mb-1">
              THE ALPHA CARE PROMISE
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111815] tracking-tight">
              Veterinary Cold-Chain & Quality Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F2D21] text-white flex items-center justify-center">
                <Snowflake className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="font-editorial text-base font-bold text-[#111815]">Cold-Chain Monitored</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                EPS insulated thermal boxes with frozen gel packs safeguard temperature-sensitive biologicals and antibiotics across extreme Pakistani summers.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F2D21] text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="font-editorial text-base font-bold text-[#111815]">100% DRAP Certified</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Direct procurement from licensed veterinary pharmaceutical manufacturers. Zero counterfeit active salts, guaranteed assay potency.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F2D21] text-white flex items-center justify-center">
                <Truck className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="font-editorial text-base font-bold text-[#111815]">Farm Gate COD</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Inspect and verify tamper-evident security parcel tape at your farm shed gate before paying cash across 100+ cities in Pakistan.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F2D21] text-white flex items-center justify-center">
                <Calculator className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="font-editorial text-base font-bold text-[#111815]">Precision Dosage Guide</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Use our automated flock water medication calculator to calculate exact grams or milliliters per 1,000 birds to eliminate over-dosage.
              </p>
              <button
                onClick={onOpenDosageCalculator}
                className="text-xs font-bold text-[#0F2D21] hover:underline flex items-center gap-1"
              >
                <span>Launch Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
