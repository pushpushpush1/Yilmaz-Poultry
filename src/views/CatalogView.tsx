import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  ChevronRight, 
  Star, 
  ShoppingCart, 
  Eye, 
  Check, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Snowflake,
  MessageCircle,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Product } from '../types/pharmacy';
import { CATEGORIES_LIST } from '../data/pharmacyData';
import { QuickViewModal } from '../components/QuickViewModal';

interface CatalogViewProps {
  products: Product[];
  onNavigate: (view: string, productId?: string) => void;
  onAddToCart: (product: Product, format: string, quantity: number) => void;
  onBuyNow?: (product: Product, format?: string, quantity?: number) => void;
  onOpenConsultation: () => void;
  onOpenDosageCalculator: () => void;
  initialCategory?: string;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  onNavigate,
  onAddToCart,
  onBuyNow,
  onOpenConsultation,
  onOpenDosageCalculator,
  initialCategory = 'All Poultry Medicine'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [priceRange, setPriceRange] = useState<number>(15000);
  const [selectedForm, setSelectedForm] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'price-low' | 'price-high' | 'rating'>('popularity');
  const [addedItemMap, setAddedItemMap] = useState<Record<string, boolean>>({});
  const [cardSelectedFormat, setCardSelectedFormat] = useState<Record<string, string>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (selectedCategory !== 'All Poultry Medicine' && p.category !== selectedCategory) {
        return false;
      }
      // Price match
      if (p.standardRate > priceRange) {
        return false;
      }
      // Stock match
      if (inStockOnly && !p.inStock) {
        return false;
      }
      // Form match
      if (selectedForm !== 'all') {
        if (selectedForm === 'liquid' && !p.administrationRoute.some(r => r.includes('Oral Suspension'))) {
          return false;
        }
        if (selectedForm === 'powder' && !p.administrationRoute.some(r => r.includes('Powder'))) {
          return false;
        }
        if (selectedForm === 'biosecurity' && !p.category.includes('Biosecurity')) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.standardRate - b.standardRate;
      if (sortBy === 'price-high') return b.standardRate - a.standardRate;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.reviewsCount || 0) - (a.reviewsCount || 0);
    });
  }, [products, selectedCategory, priceRange, inStockOnly, selectedForm, sortBy]);

  // Handle direct cart addition
  const handleQuickAdd = (product: Product, format?: string) => {
    const selectedFormat = format || product.variants[0]?.format || '1000ml';
    onAddToCart(product, selectedFormat, 1);
    
    const key = `${product.id}-${selectedFormat}`;
    setAddedItemMap(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setAddedItemMap(prev => ({ ...prev, [key]: false }));
    }, 1500);
  };

  // Reset filters
  const handleResetFilters = () => {
    setSelectedCategory('All Poultry Medicine');
    setPriceRange(15000);
    setSelectedForm('all');
    setInStockOnly(false);
    setSortBy('popularity');
  };

  return (
    <div className="bg-white min-h-screen text-[#1C2823] pb-20">
      {/* Breadcrumb Navigation in Clean Sans */}
      <div className="bg-[#F4F7F5] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-[#0F2D21] transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500">Medicine</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-[#1C2823]">Poultry</span>
            {selectedCategory !== 'All Poultry Medicine' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold text-[#0F2D21]">{selectedCategory}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Category Hero / Title Block with Lora Font Heading */}
      <div className="bg-white border-b border-slate-200 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-[#0F2D21] uppercase tracking-widest block mb-1">
                Dispensary Formulary
              </span>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#0F2D21] tracking-tight">
                Poultry Medicine
              </h1>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed font-normal">
                Authentic veterinary antibiotics, water-soluble vitamins, respiratory mucolytics, and biosecurity solutions delivered to farm gates nationwide.
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenDosageCalculator}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#0F2D21] bg-[#F4F7F5] hover:bg-slate-200 border border-slate-200 transition-colors"
              >
                <span>Flock Dosage Solver</span>
              </button>
              <button
                onClick={onOpenConsultation}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0F2D21] hover:bg-[#173E2E] transition-colors flex items-center gap-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Doctor Consultation</span>
              </button>
            </div>
          </div>

          {/* 4 Value Pillars Banner in Subtle Secondary Surfaces (#F4F7F5) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-200 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-slate-200 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F2D21] shrink-0" />
              <div>
                <span className="font-bold text-[#1C2823] block">100% Genuine Medicines</span>
                <span className="text-[11px] text-slate-500">DRAP Registered Formulations</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-slate-200 flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#0F2D21] shrink-0" />
              <div>
                <span className="font-bold text-[#1C2823] block">Doorstep Farm Delivery</span>
                <span className="text-[11px] text-slate-500">Punjab, Sindh, KPK & Balochistan</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-slate-200 flex items-center gap-3">
              <RotateCcw className="w-5 h-5 text-[#0F2D21] shrink-0" />
              <div>
                <span className="font-bold text-[#1C2823] block">Cash on Delivery (COD)</span>
                <span className="text-[11px] text-slate-500">Inspect parcel at farm gate</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-slate-200 flex items-center gap-3">
              <Snowflake className="w-5 h-5 text-[#0F2D21] shrink-0" />
              <div>
                <span className="font-bold text-[#1C2823] block">Cold-Chain Packaging</span>
                <span className="text-[11px] text-slate-500">Insulated thermal transit box</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Storefront */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle Button */}
          <div className="lg:hidden flex items-center justify-between bg-[#F4F7F5] p-3.5 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-[#1C2823]">
              {filteredProducts.length} Formulations Found
            </span>
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0F2D21] text-white text-xs font-bold"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters & Categories</span>
            </button>
          </div>

          {/* Left Sidebar Filters */}
          <aside className={`lg:w-64 shrink-0 space-y-6 ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-editorial text-base font-semibold text-[#0F2D21] flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#0F2D21]" />
                  <span>Filter Formulations</span>
                </span>
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-[#0F2D21] font-semibold hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Categories Accordion */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Therapeutic Class
                </h3>
                <div className="space-y-1">
                  {CATEGORIES_LIST.map((cat) => {
                    const count = cat === 'All Poultry Medicine' 
                      ? products.length 
                      : products.filter(p => p.category === cat).length;
                    
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-[#F4F7F5] text-[#0F2D21] font-bold border border-slate-200'
                            : 'text-slate-600 hover:bg-[#F4F7F5] hover:text-[#0F2D21]'
                        }`}
                      >
                        <span className="truncate">{cat}</span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-[#0F2D21] text-white font-bold' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Filter Slider */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Max Price
                  </h3>
                  <span className="text-xs font-bold text-[#0F2D21]">
                    Rs. {priceRange.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="15000"
                  step="250"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#0F2D21] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>Rs. 500</span>
                  <span>Rs. 15,000+</span>
                </div>
              </div>

              {/* Formulation Type */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                  Formulation Type
                </h3>
                <div className="space-y-2 text-xs text-slate-600">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#0F2D21]">
                    <input
                      type="radio"
                      name="form"
                      checked={selectedForm === 'all'}
                      onChange={() => setSelectedForm('all')}
                      className="accent-[#0F2D21]"
                    />
                    <span>All Forms</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#0F2D21]">
                    <input
                      type="radio"
                      name="form"
                      checked={selectedForm === 'liquid'}
                      onChange={() => setSelectedForm('liquid')}
                      className="accent-[#0F2D21]"
                    />
                    <span>Oral Solutions (Liquids)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#0F2D21]">
                    <input
                      type="radio"
                      name="form"
                      checked={selectedForm === 'powder'}
                      onChange={() => setSelectedForm('powder')}
                      className="accent-[#0F2D21]"
                    />
                    <span>Water Soluble Powders</span>
                  </label>
                </div>
              </div>

              {/* In Stock Only Checkbox */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-[#0F2D21] rounded-sm"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>

              {/* WhatsApp Support Box */}
              <div className="p-4 rounded-xl bg-[#F4F7F5] border border-slate-200 text-center">
                <MessageCircle className="w-5 h-5 text-[#0F2D21] mx-auto mb-2" />
                <h4 className="font-editorial text-xs font-bold text-[#0F2D21] mb-1">
                  Need Help Choosing?
                </h4>
                <p className="text-[11px] text-slate-600 mb-3 leading-relaxed">
                  Our poultry veterinary consultants are available 24/7 on WhatsApp to verify medication and dosage for your flock.
                </p>
                <a
                  href="https://wa.me/923001234567?text=Hello%20Online%20Vet%20Pharmacy,%20I%20need%20advice%20for%20my%20poultry%20flock."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-lg bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold transition-colors shadow-xs"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>
          </aside>

          {/* Right Product Grid Area */}
          <main className="flex-1">
            {/* Toolbar: Count + Sort Selector */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-600 font-medium">
                Showing <strong className="text-[#1C2823]">{filteredProducts.length}</strong> poultry formulations
                {selectedCategory !== 'All Poultry Medicine' && (
                  <span> in <span className="text-[#0F2D21] font-bold">{selectedCategory}</span></span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 whitespace-nowrap">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs font-semibold text-[#1C2823] bg-[#F4F7F5] border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#0F2D21]"
                >
                  <option value="popularity">Popularity / Best Selling</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Zero State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F4F7F5] flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <Filter className="w-6 h-6 text-[#0F2D21]" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#0F2D21] mb-1">No medicines found</h3>
                <p className="text-xs text-slate-500 mb-4">
                  No products matched your selected filters or price ceiling.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#0F2D21] text-white text-xs font-bold hover:bg-[#173E2E] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              /* Product Cards Grid: Pure White card with hairline borders */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const selectedFormat = cardSelectedFormat[product.id] || product.variants[0]?.format || '1000ml';
                  const activeVariant = product.variants.find(v => v.format === selectedFormat) || product.variants[0];
                  const price = activeVariant.price;
                  const originalPrice = activeVariant.originalPrice || product.originalPrice;
                  const isAdded = addedItemMap[`${product.id}-${activeVariant.format}`];

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-[#0F2D21]/30 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                    >
                      {/* Top Card Area: Image + Tags */}
                      <div className="relative p-5 pb-3 bg-white flex flex-col items-center">
                        {/* Sale / Stock Tag */}
                        <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1">
                          {product.inStock && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              IN STOCK
                            </span>
                          )}
                          {product.isFeatured && (
                            <span className="bg-[#0F2D21] text-white text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider">
                              FEATURED
                            </span>
                          )}
                        </div>

                        {/* Quick View Button */}
                        <button
                          onClick={() => setQuickViewProduct(product)}
                          className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-[#F4F7F5] border border-slate-200 hover:bg-[#0F2D21] text-slate-600 hover:text-white transition-all opacity-90 group-hover:opacity-100"
                          title="Quick View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Product Image on soft secondary backdrop */}
                        <div 
                          onClick={() => onNavigate('product-detail', product.id)}
                          className="w-full aspect-square max-h-52 flex items-center justify-center p-3 cursor-pointer bg-[#F4F7F5] rounded-xl border border-slate-100 overflow-hidden"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                          />
                        </div>
                      </div>

                      {/* Card Content with Lora Title */}
                      <div className="p-5 pt-1 flex-1 flex flex-col justify-between border-t border-slate-100">
                        <div>
                          {/* Category and Brand */}
                          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-1.5">
                            <span className="text-[#0F2D21] uppercase tracking-wider truncate max-w-[150px]">
                              {product.categoryBadge || product.category}
                            </span>
                            <span>{product.brand}</span>
                          </div>

                          {/* Product Title in Lora font */}
                          <h3 
                            onClick={() => onNavigate('product-detail', product.id)}
                            className="font-editorial text-base font-bold text-[#1C2823] group-hover:text-[#0F2D21] transition-colors cursor-pointer line-clamp-2 leading-snug mb-1.5"
                          >
                            {product.name}
                          </h3>

                          {/* Short Relevant Description */}
                          <p className="text-xs text-slate-500 line-clamp-2 mb-2.5 font-normal leading-snug">
                            {product.tagline}
                          </p>

                          {/* Star Ratings */}
                          <div className="flex items-center gap-1.5 mb-3 text-xs">
                            <div className="flex text-amber-500">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-current" />
                              ))}
                            </div>
                            <span className="font-bold text-[#1C2823]">{product.rating}</span>
                            <span className="text-slate-400 text-[11px]">({product.reviewsCount})</span>
                          </div>

                          {/* Available Variants Chips */}
                          {product.variants.length > 1 && (
                            <div className="flex items-center gap-1.5 mb-3 overflow-x-auto scrollbar-none py-0.5">
                              {product.variants.map((v) => (
                                <button
                                  key={v.format}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCardSelectedFormat(prev => ({ ...prev, [product.id]: v.format }));
                                  }}
                                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md border transition-all whitespace-nowrap ${
                                    selectedFormat === v.format
                                      ? 'border-[#0F2D21] bg-[#0F2D21] text-white'
                                      : 'border-slate-200 text-slate-600 bg-white hover:border-slate-300'
                                  }`}
                                >
                                  {v.format}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Price & Actions */}
                        <div>
                          {/* Price Row */}
                          <div className="flex items-baseline gap-2 mb-3.5">
                            <span className="text-lg font-extrabold text-[#0F2D21]">
                              Rs. {price.toLocaleString()}
                            </span>
                            {originalPrice && (
                              <span className="text-xs text-slate-400 line-through">
                                Rs. {originalPrice.toLocaleString()}
                              </span>
                            )}
                            <span className="text-[11px] text-slate-500 ml-auto font-medium">
                              {selectedFormat}
                            </span>
                          </div>

                          {/* Action Buttons: Add to Cart, Buy Now & WhatsApp */}
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleQuickAdd(product, activeVariant.format)}
                              disabled={isAdded}
                              className={`flex-1 py-2 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                                isAdded
                                  ? 'bg-[#173E2E] text-white'
                                  : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white shadow-xs'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                  <span>Add to Cart</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => {
                                if (onBuyNow) {
                                  onBuyNow(product, activeVariant.format, 1);
                                } else {
                                  onAddToCart(product, activeVariant.format, 1);
                                  onNavigate('checkout');
                                }
                              }}
                              className="py-2 px-3 rounded-xl text-[11px] font-bold uppercase tracking-wider bg-emerald-800 hover:bg-emerald-900 text-white transition-all shadow-xs whitespace-nowrap"
                            >
                              Buy Now
                            </button>

                            <a
                              href={`https://wa.me/923001234567?text=Hello%20Alpha%20Care,%20I%20want%20to%20order%20${encodeURIComponent(product.name)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-xl bg-[#F4F7F5] hover:bg-slate-200 text-[#0F2D21] border border-slate-200 flex items-center justify-center transition-colors"
                              title="Order on WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Wholesale Banner */}
            <div className="mt-12 bg-[#F4F7F5] rounded-2xl border border-[#0F2D21]/20 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#0F2D21] mb-1">
                  Need Commercial Hatchery or Bulk Farm Rates?
                </h3>
                <p className="text-xs text-slate-600 max-w-xl font-normal leading-relaxed">
                  We supply commercial integration farms, feed mills, and layer operations across Pakistan with verified batch assay certificates and cold-chain distribution.
                </p>
              </div>
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#0F2D21] hover:bg-[#173E2E] whitespace-nowrap transition-colors shadow-xs"
              >
                Request Wholesale Quote
              </button>
            </div>
          </main>

        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={onAddToCart}
        onBuyNow={onBuyNow}
        onNavigateToDetail={(id) => {
          setQuickViewProduct(null);
          onNavigate('product-detail', id);
        }}
      />
    </div>
  );
};
