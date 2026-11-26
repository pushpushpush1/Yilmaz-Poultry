import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { FashionProduct } from '../data/fashionData';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: FashionProduct[];
  onRemoveFromWishlist: (id: string) => void;
  onMoveToCart: (product: FashionProduct, size: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-xl font-bold tracking-tight text-[#0F2D21]">
                My Saved Items
              </h2>
              <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mt-0.5">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'ITEM' : 'ITEMS'} IN WISHLIST
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistItems.length === 0 ? (
              <div className="py-20 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#0F2D21]/5 flex items-center justify-center text-[#0F2D21] mb-4">
                  <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-neutral-900">Your wishlist is empty</h3>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto mt-1 leading-relaxed">
                  Save pieces you love while browsing by tapping the heart icon on any product.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 bg-[#0F2D21] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#173E2E] transition-colors"
                >
                  START BROWSING
                </button>
              </div>
            ) : (
              wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 border border-neutral-100 rounded-sm hover:border-neutral-200 transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-24 object-cover bg-neutral-100 rounded-xs"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F2D21]">
                          {item.category}
                        </span>
                        <button
                          onClick={() => onRemoveFromWishlist(item.id)}
                          className="text-neutral-400 hover:text-rose-600 transition-colors"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 line-clamp-1 mt-0.5">
                        {item.name}
                      </h4>
                      <p className="text-xs font-bold text-[#0F2D21] mt-1 tabular-nums">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const defaultSize = item.sizes[0]?.size || 'M';
                        onMoveToCart(item, defaultSize);
                      }}
                      className="w-full py-1.5 px-3 bg-[#0F2D21] hover:bg-[#173E2E] text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 rounded-xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistItems.length > 0 && (
            <div className="p-6 border-t border-neutral-100 bg-neutral-50/50">
              <button
                onClick={onClose}
                className="w-full py-3 text-center text-xs font-bold uppercase tracking-widest text-[#0F2D21] hover:underline"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
