import React, { useState } from 'react';
import { X, Check, ShoppingCart, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { Product } from '../types/pharmacy';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, format: string, quantity: number) => void;
  onBuyNow?: (product: Product, format?: string, quantity?: number) => void;
  onNavigateToDetail: (productId: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  onNavigateToDetail
}) => {
  if (!isOpen || !product) return null;

  const [selectedFormat, setSelectedFormat] = useState(
    product.variants[0]?.format || '1000ml'
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = product.variants.find(v => v.format === selectedFormat) || product.variants[0];
  const unitPrice = activeVariant ? activeVariant.price : product.standardRate;
  const originalPrice = activeVariant?.originalPrice || product.originalPrice;

  const handleAdd = () => {
    onAddToCart(product, selectedFormat, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 900);
  };

  const handleBuyNowClick = () => {
    if (onBuyNow) {
      onBuyNow(product, selectedFormat, quantity);
    } else {
      onAddToCart(product, selectedFormat, quantity);
      onNavigateToDetail(product.id);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2D21]/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 relative flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#F4F7F5] hover:bg-slate-200 text-slate-500 hover:text-[#0F2D21] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Box */}
        <div className="md:w-1/2 bg-[#F4F7F5] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200">
          <div className="relative w-full aspect-square max-w-[280px] flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain filter drop-shadow-xs"
            />
            {product.originalPrice && (
              <span className="absolute top-0 left-0 bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
                SALE
              </span>
            )}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#0F2D21]" />
            <span>DRAP Reg #{product.drapReg} · 100% Genuine</span>
          </div>
        </div>

        {/* Product Details & Purchase */}
        <div className="md:w-1/2 p-7 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F2D21] uppercase tracking-widest mb-1.5">
              <span>{product.category}</span>
              <span>·</span>
              <span className="text-slate-400 font-semibold">{product.brand}</span>
            </div>

            <h2 className="font-editorial text-2xl font-bold text-[#0F2D21] leading-snug mb-2">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-4 text-xs text-slate-600">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#1C2823]">{product.rating}</span>
              <span>({product.reviewsCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-2xl font-extrabold text-[#0F2D21]">
                Rs. {unitPrice.toLocaleString()}
              </span>
              {originalPrice && originalPrice > unitPrice && (
                <span className="text-sm text-slate-400 line-through">
                  Rs. {originalPrice.toLocaleString()}
                </span>
              )}
              <span className="text-xs text-[#0F2D21] bg-[#F4F7F5] border border-slate-200 px-2 py-0.5 rounded-md font-medium">
                In Stock
              </span>
            </div>

            {/* Short Description */}
            <p className="text-xs text-slate-600 mb-5 line-clamp-3 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Pack Size Selection */}
            {product.variants.length > 1 && (
              <div className="mb-5">
                <label className="block text-xs font-bold text-[#1C2823] mb-2">
                  Select Pack Size:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.format}
                      onClick={() => setSelectedFormat(v.format)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                        selectedFormat === v.format
                          ? 'border-[#0F2D21] bg-[#0F2D21] text-white shadow-xs'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                      }`}
                    >
                      {v.format}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper */}
            <div className="flex items-center gap-4 mb-6">
              <label className="text-xs font-bold text-[#1C2823]">Quantity:</label>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-[#F4F7F5]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1 text-xs font-bold text-[#1C2823] bg-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-sm font-bold"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-slate-500">
                Total: <strong className="text-[#0F2D21] font-bold">Rs. {(unitPrice * quantity).toLocaleString()}</strong>
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={justAdded}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                  justAdded
                    ? 'bg-[#173E2E] text-white'
                    : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white shadow-xs'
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

              <button
                onClick={handleBuyNowClick}
                className="py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-800 hover:bg-emerald-900 text-white transition-all shadow-xs whitespace-nowrap"
              >
                Buy Now
              </button>

              <a
                href={`https://wa.me/923001234567?text=Hello%20Alpha%20Care,%20I%20want%20to%20order%20${encodeURIComponent(product.name)}%20(${selectedFormat})`}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-3.5 rounded-xl bg-[#F4F7F5] hover:bg-slate-200 text-[#0F2D21] border border-slate-200 flex items-center justify-center transition-colors"
                title="Order via WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={() => {
                onClose();
                onNavigateToDetail(product.id);
              }}
              className="w-full text-center py-2 text-xs font-bold text-[#0F2D21] hover:underline"
            >
              View Full Product & Dosage Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
