import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { FASHION_PRODUCTS, FashionProduct } from '../data/fashionData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: FashionProduct) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const popularSearches = [
    'Linen Blazer',
    'Silk Slip Dress',
    'Camp Collar Shirt',
    'Penny Loafers',
    'Santal Extrait',
    'Wide-Leg Trouser',
    'Cotton Poplin'
  ];

  const results = query.trim() === '' 
    ? [] 
    : FASHION_PRODUCTS.filter(p => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q)
        );
      });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-start animate-in fade-in duration-200">
      <div 
        className="w-full bg-white border-b border-neutral-200 shadow-2xl py-6 px-4 sm:px-8 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto w-full">
          {/* Search Header Bar */}
          <div className="flex items-center justify-between border-b-2 border-[#0F2D21] pb-3">
            <div className="flex items-center gap-3 flex-1">
              <Search className="w-6 h-6 text-[#0F2D21]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH FOR STYLES, PIECES, FABRICS, OR COLLECTIONS..."
                className="w-full text-base sm:text-lg font-medium text-[#111815] placeholder-neutral-400 focus:outline-hidden tracking-wider uppercase bg-transparent"
              />
              {query && (
                <button 
                  onClick={() => setQuery('')}
                  className="p-1 text-neutral-400 hover:text-neutral-700"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <button
              onClick={onClose}
              className="ml-4 p-2 text-neutral-400 hover:text-[#0F2D21] transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Trending Searches */}
          {query.trim() === '' && (
            <div className="py-6">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400 mb-3">
                TRENDING SEARCHES
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3.5 py-1.5 bg-neutral-100 hover:bg-[#0F2D21] hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider text-neutral-700 rounded-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results List */}
          {query.trim() !== '' && (
            <div className="py-4 overflow-y-auto max-h-[60vh]">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400 mb-4">
                RESULTS FOR "{query}" ({results.length})
              </p>
              {results.length === 0 ? (
                <div className="text-center py-12 text-neutral-500">
                  <p className="text-base font-serif italic text-neutral-700">No matching pieces found</p>
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mt-1">
                    Try searching for "Linen", "Blazer", "Loafer", or "Woman"
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="group cursor-pointer p-3 border border-neutral-100 hover:border-[#0F2D21] bg-white transition-all flex items-center gap-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-20 object-cover rounded-xs bg-neutral-50"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0F2D21]">
                          {product.category}
                        </span>
                        <h4 className="text-xs font-bold text-neutral-900 truncate group-hover:text-[#0F2D21] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-neutral-500 truncate">{product.fabric}</p>
                        <p className="text-xs font-bold text-[#0F2D21] mt-1 tabular-nums">
                          Rs. {product.price.toLocaleString()}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:text-[#0F2D21] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 w-full" onClick={onClose} />
    </div>
  );
};
