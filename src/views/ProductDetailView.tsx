import React, { useState } from 'react';
import { 
  ChevronRight, 
  Star, 
  ShoppingCart, 
  MessageCircle, 
  ShieldCheck, 
  Snowflake, 
  Check, 
  Calculator, 
  Droplets,
  AlertCircle
} from 'lucide-react';
import { Product } from '../types/pharmacy';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  onNavigate: (view: string, productId?: string) => void;
  onAddToCart: (product: Product, format: string, quantity: number) => void;
  onProceedToCheckout: () => void;
  onOpenConsultation: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  onNavigate,
  onAddToCart,
  onProceedToCheckout,
  onOpenConsultation,
}) => {
  const [selectedFormat, setSelectedFormat] = useState(
    product.variants[0]?.format || '1000ml'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'composition' | 'dosage' | 'calculator'>('benefits');
  const [justAdded, setJustAdded] = useState(false);

  // Flock dosage solver state
  const [birdCount, setBirdCount] = useState<number>(5000);
  const [treatmentDays, setTreatmentDays] = useState<number>(4);

  const activeVariant = product.variants.find(v => v.format === selectedFormat) || product.variants[0];
  const unitPrice = activeVariant ? activeVariant.price : product.standardRate;
  const originalPrice = activeVariant?.originalPrice || product.originalPrice;

  const handleAddToCart = () => {
    onAddToCart(product, selectedFormat, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleBuyNow = () => {
    onAddToCart(product, selectedFormat, quantity);
    onProceedToCheckout();
  };

  // Dosage solver calculation for this product
  const dailyWaterLiters = Math.round(birdCount * 0.2); // ~200ml/bird average
  let dailyProductAmount = 0;
  let unitLabel = 'ml';
  if (product.modeInWater.toLowerCase().includes('powder') || product.id.includes('c-plus') || product.id.includes('enzyme') || product.id.includes('electros')) {
    dailyProductAmount = Math.round(dailyWaterLiters * 0.5); // 0.5g/L
    unitLabel = 'grams';
  } else {
    dailyProductAmount = Math.round(dailyWaterLiters / 2);
    unitLabel = 'ml';
  }
  const totalCourseAmount = dailyProductAmount * treatmentDays;

  const relatedProducts = allProducts
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-white min-h-screen text-[#1C2823] pb-20">
      {/* Breadcrumbs */}
      <div className="bg-[#F4F7F5] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap">
            <button onClick={() => onNavigate('home')} className="hover:text-[#0F2D21] transition-colors">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button onClick={() => onNavigate('catalog')} className="hover:text-[#0F2D21] transition-colors">
              Medicine
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button onClick={() => onNavigate('catalog')} className="hover:text-[#0F2D21] transition-colors">
              Poultry
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-[#1C2823] truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main PDP Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-6 lg:p-10">
            
            {/* Gallery Left (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#F4F7F5] rounded-2xl p-8 border border-slate-200">
              <div className="relative w-full aspect-square max-w-[360px] flex items-center justify-center p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                />
                {product.originalPrice && (
                  <span className="absolute top-2 left-2 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-md tracking-wider">
                    SALE
                  </span>
                )}
              </div>

              {/* Verified Trust Badges */}
              <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F2D21] shrink-0" />
                  <span>DRAP Reg #{product.drapReg}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Snowflake className="w-4 h-4 text-[#0F2D21] shrink-0" />
                  <span>{product.temperatureStorage}</span>
                </div>
              </div>
            </div>

            {/* Purchase Details Right (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Category & Brand */}
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2D21] uppercase tracking-widest mb-2">
                  <span>{product.category}</span>
                  <span>·</span>
                  <span className="text-slate-400 font-semibold">{product.brand}</span>
                </div>

                {/* Product Title in Lora font */}
                <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D21] leading-tight mb-2">
                  {product.name}
                </h1>

                {/* Tagline / Subtitle */}
                <p className="text-xs text-slate-600 mb-3 font-normal">
                  {product.tagline}
                </p>

                {/* Star Ratings */}
                <div className="flex items-center gap-2 mb-5 text-xs">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-[#1C2823]">{product.rating}</span>
                  <span className="text-slate-500">({product.reviewsCount} farm reviews)</span>
                  <span className="text-[#0F2D21] bg-[#F4F7F5] border border-slate-200 px-2 py-0.5 rounded-md font-semibold text-[11px] ml-2">
                    Verified Authentic
                  </span>
                </div>

                {/* Price Block */}
                <div className="bg-[#F4F7F5] p-5 rounded-2xl border border-slate-200 mb-6 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#0F2D21]">
                    Rs. {unitPrice.toLocaleString()}
                  </span>
                  {originalPrice && originalPrice > unitPrice && (
                    <>
                      <span className="text-base text-slate-400 line-through">
                        Rs. {originalPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-md">
                        Save Rs. {(originalPrice - unitPrice).toLocaleString()}
                      </span>
                    </>
                  )}
                  <span className="text-xs text-slate-500 ml-auto font-medium">
                    Taxes Included · COD Available
                  </span>
                </div>

                {/* Pack Size Selector */}
                <div className="mb-6">
                  <div className="flex justify-between items-center text-xs font-bold text-[#1C2823] mb-2.5">
                    <span>Pack Format:</span>
                    <span className="text-[#0F2D21] font-semibold">{selectedFormat}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.map((v) => {
                      const isSelected = selectedFormat === v.format;
                      return (
                        <button
                          key={v.format}
                          onClick={() => setSelectedFormat(v.format)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                            isSelected
                              ? 'border-[#0F2D21] bg-[#0F2D21] text-white shadow-xs'
                              : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <span>{v.label || v.format}</span>
                          <span className={`text-[11px] ${isSelected ? 'text-emerald-300' : 'text-slate-400'}`}>
                            Rs. {v.price.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity and Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                  {/* Quantity Stepper */}
                  <div className="flex items-center justify-between border border-slate-200 rounded-xl overflow-hidden bg-[#F4F7F5] h-12 px-2 shrink-0">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-200 text-base font-bold"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-[#1C2823]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-200 text-base font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Button in Deep Navy Green (#0F2D21) */}
                  <button
                    onClick={handleAddToCart}
                    disabled={justAdded}
                    className={`flex-1 h-12 px-6 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs ${
                      justAdded
                        ? 'bg-[#173E2E] text-white'
                        : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  {/* Buy Now / Quick Checkout */}
                  <button
                    onClick={handleBuyNow}
                    className="h-12 px-6 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0F2D21] bg-[#F4F7F5] hover:bg-slate-200 border border-slate-200 transition-colors whitespace-nowrap"
                  >
                    Buy Now
                  </button>

                  {/* WhatsApp Order */}
                  <a
                    href={`https://wa.me/923001234567?text=Hello%20Alpha%20Care,%20I%20want%20to%20order%20${encodeURIComponent(product.name)}%20(${selectedFormat})`}
                    target="_blank"
                    rel="noreferrer"
                    className="h-12 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center gap-2 text-xs font-bold transition-colors shrink-0"
                    title="Order via WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-200" />
                    <span className="hidden xl:inline">WhatsApp Order</span>
                  </a>
                </div>

                {/* 4 Quick Clinical Specification Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-slate-100 text-xs">
                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Target Flock</span>
                    <span className="font-semibold text-[#1C2823] truncate block">Broiler / Layer / Breeder</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Dilution</span>
                    <span className="font-semibold text-[#1C2823] truncate block">1ml to 4L Water</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Withdrawal</span>
                    <span className="font-semibold text-[#0F2D21] truncate block">{product.withdrawalPeriod}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Delivery</span>
                    <span className="font-semibold text-[#1C2823] truncate block">24–48 Hours</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Clean Modern Tabs with Lora Font */}
          <div className="border-t border-slate-200">
            {/* Tab navigation */}
            <div className="flex border-b border-slate-200 bg-[#F4F7F5] px-6 gap-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'benefits'
                    ? 'border-[#0F2D21] text-[#0F2D21]'
                    : 'border-transparent text-slate-500 hover:text-[#1C2823]'
                }`}
              >
                Key Indications & Benefits
              </button>
              <button
                onClick={() => setActiveTab('composition')}
                className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'composition'
                    ? 'border-[#0F2D21] text-[#0F2D21]'
                    : 'border-transparent text-slate-500 hover:text-[#1C2823]'
                }`}
              >
                Active Composition & Salts
              </button>
              <button
                onClick={() => setActiveTab('dosage')}
                className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'dosage'
                    ? 'border-[#0F2D21] text-[#0F2D21]'
                    : 'border-transparent text-slate-500 hover:text-[#1C2823]'
                }`}
              >
                Administration & Water Protocol
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'calculator'
                    ? 'border-[#0F2D21] text-[#0F2D21]'
                    : 'border-transparent text-slate-500 hover:text-[#1C2823]'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Flock Dosage Solver</span>
              </button>
            </div>

            {/* Tab 1: Benefits */}
            {activeTab === 'benefits' && (
              <div className="p-6 lg:p-8 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                  {product.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2 max-w-4xl">
                  {product.bulletBenefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-700 bg-[#F4F7F5] p-3.5 rounded-xl border border-slate-200">
                      <Check className="w-4 h-4 text-[#0F2D21] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Composition */}
            {activeTab === 'composition' && (
              <div className="p-6 lg:p-8 space-y-4 max-w-3xl">
                <div className="bg-[#F4F7F5] p-5 rounded-2xl border border-slate-200">
                  <h4 className="font-editorial text-xs font-bold text-[#0F2D21] uppercase tracking-widest mb-2">
                    Active Pharmaceutical Ingredients:
                  </h4>
                  <p className="text-sm font-semibold text-[#0F2D21] mb-1">
                    {product.activeIngredients}
                  </p>
                  <p className="text-xs text-slate-500">
                    Standardized DRAP batch formulation #{product.batchCode}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
                  <div className="p-3 bg-[#F4F7F5] rounded-xl border border-slate-200">
                    <strong className="text-[#1C2823] block mb-1">Target Organ:</strong>
                    <span>{product.targetOrgan}</span>
                  </div>
                  <div className="p-3 bg-[#F4F7F5] rounded-xl border border-slate-200">
                    <strong className="text-[#1C2823] block mb-1">Speed of Action:</strong>
                    <span>{product.speedOfAction}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Dosage */}
            {activeTab === 'dosage' && (
              <div className="p-6 lg:p-8 space-y-4 max-w-3xl">
                <div className="bg-[#F4F7F5] p-5 rounded-2xl border border-[#0F2D21]/20">
                  <h4 className="font-editorial text-xs font-bold text-[#0F2D21] uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-[#0F2D21]" />
                    <span>Recommended Dilution Ratio</span>
                  </h4>
                  <p className="text-base font-bold text-[#0F2D21] mb-1">
                    {product.waterIntakeProtocol.ratio}
                  </p>
                  <p className="text-xs text-slate-600">
                    {product.waterIntakeProtocol.instructions}
                  </p>
                </div>
                <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Ensure water tanks are thoroughly flushed and clean before administering medication.</span>
                </div>
              </div>
            )}

            {/* Tab 4: Interactive Flock Dosage Calculator */}
            {activeTab === 'calculator' && (
              <div className="p-6 lg:p-8">
                <div className="max-w-2xl bg-[#F4F7F5] p-7 rounded-2xl border border-slate-200">
                  <h4 className="font-editorial text-lg font-bold text-[#0F2D21] mb-1 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#0F2D21]" />
                    <span>Flock Water Medication Solver for {product.name}</span>
                  </h4>
                  <p className="text-xs text-slate-500 mb-6">
                    Adjust flock count and course duration to calculate exact milliliter or gram quantities.
                  </p>

                  <div className="space-y-6">
                    {/* Bird Count Slider */}
                    <div>
                      <div className="flex justify-between items-center text-xs font-bold text-[#1C2823] mb-2">
                        <span>Flock Population:</span>
                        <span className="text-[#0F2D21] text-sm font-extrabold">{birdCount.toLocaleString()} Birds</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="30000"
                        step="500"
                        value={birdCount}
                        onChange={(e) => setBirdCount(Number(e.target.value))}
                        className="w-full accent-[#0F2D21] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                        <span>500 Birds</span>
                        <span>15,000 Birds</span>
                        <span>30,000 Birds</span>
                      </div>
                    </div>

                    {/* Course Days */}
                    <div>
                      <label className="block text-xs font-bold text-[#1C2823] mb-2">
                        Treatment Duration:
                      </label>
                      <div className="flex gap-2">
                        {[3, 4, 5, 7].map((days) => (
                          <button
                            key={days}
                            onClick={() => setTreatmentDays(days)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                              treatmentDays === days
                                ? 'bg-[#0F2D21] text-white border-[#0F2D21]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {days} Days
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Calculated Results Box */}
                    <div className="pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Est. Daily Water</span>
                        <span className="text-sm font-bold text-[#1C2823]">{dailyWaterLiters.toLocaleString()} Litres</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Daily Medicine</span>
                        <span className="text-sm font-bold text-[#0F2D21]">{dailyProductAmount.toLocaleString()} {unitLabel}</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Full {treatmentDays}-Day Course</span>
                        <span className="text-sm font-bold text-[#0F2D21]">{totalCourseAmount.toLocaleString()} {unitLabel}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <button
                        onClick={handleAddToCart}
                        className="py-3 px-6 rounded-xl bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-xs"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add Course to Cart</span>
                      </button>
                      <button
                        onClick={onOpenConsultation}
                        className="text-xs text-[#0F2D21] font-bold hover:underline"
                      >
                        Confirm with Vet on Call →
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Related Poultry Medicines */}
        <div className="mt-14">
          <h2 className="font-editorial text-2xl font-bold text-[#0F2D21] mb-6">
            Related Formulations & Therapeutics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate('product-detail', p.id)}
                className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#0F2D21]/30 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="w-full aspect-square max-h-40 flex items-center justify-center mb-3 bg-[#F4F7F5] rounded-xl p-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#0F2D21] uppercase tracking-wider block mb-1">
                    {p.categoryBadge}
                  </span>
                  <h3 className="font-editorial text-sm font-bold text-[#1C2823] line-clamp-2 group-hover:text-[#0F2D21] transition-colors mb-2">
                    {p.name}
                  </h3>
                  <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
                    <span className="text-base font-bold text-[#0F2D21]">
                      Rs. {p.standardRate.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {p.variants[0]?.format}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
