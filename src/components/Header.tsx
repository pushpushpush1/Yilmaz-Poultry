import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingCart, 
  ChevronDown, 
  Calculator,
  MessageCircle,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types/pharmacy';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, productId?: string) => void;
  cartCount: number;
  cartTotal?: number;
  onOpenCart: () => void;
  products: Product[];
  onOpenConsultation: () => void;
  onOpenDosageCalculator: () => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  cartTotal = 0,
  onOpenCart,
  products,
  onOpenConsultation,
  onOpenDosageCalculator,
  selectedCategory = 'All Poultry Medicine',
  onSelectCategory
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Search by disease, symptom, brand, active ingredient or medicine name
  const filteredProducts = searchQuery.trim() === '' ? [] : products.filter(p => {
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.activeIngredients.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.primaryActive.toLowerCase().includes(q) ||
      p.indication.toLowerCase().includes(q) ||
      p.clinicalTag.toLowerCase().includes(q) ||
      p.targetOrgan.toLowerCase().includes(q)
    );
  }).slice(0, 6);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProduct = (productId: string) => {
    onNavigate('product-detail', productId);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const navCategories = [
    { label: 'ALL MEDICINES', value: 'All Poultry Medicine' },
    { label: 'ANTIBIOTICS', value: 'Antibiotics & Anti-Infectives' },
    { label: 'RESPIRATORY', value: 'Respiratory Solutions' },
    { label: 'SUPPLEMENTS & VITAMINS', value: 'Vitamins & Performance' },
    { label: 'BIOSECURITY', value: 'Biosecurity & Disinfectants' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      {/* 1. LAMA Retail Sleek Announcement Bar */}
      <div className="bg-[#0F2D21] text-white py-1.5 px-4 text-[11px] font-medium tracking-wider uppercase border-b border-[#173E2E]">
        <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-white/90">
              FREE COLD-CHAIN DELIVERY OVER RS. 5,000 ACROSS PAKISTAN
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Search Bar (LAMA Clean Aesthetic) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
        
        {/* Brand Logo - Official Alpha Care Enterprises Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="text-left focus:outline-hidden group"
          >
            <BrandLogo 
              variant="horizontal" 
              markClassName="w-10 h-10 group-hover:scale-105 transition-transform" 
            />
          </button>
        </div>

        {/* Clean Minimalist Search Bar (Search by Disease or Medicine Name) */}
        <div ref={searchRef} className="hidden md:flex flex-1 max-w-xl relative">
          <div className="flex items-center w-full border border-neutral-200 focus-within:border-[#0F2D21] focus-within:ring-1 focus-within:ring-[#0F2D21] rounded-lg overflow-hidden bg-neutral-50/60 transition-all">
            <div className="pl-3.5 text-neutral-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search by disease (CRD, Respiratory), ingredient, or GSY medicine..."
              className="w-full px-3 py-2 text-xs text-[#111815] placeholder-neutral-400 focus:outline-hidden bg-transparent"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="pr-3 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchOpen && searchQuery.trim() !== '' && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in-50">
              <div className="p-2.5 border-b border-neutral-100 bg-[#F4F7F5] flex items-center justify-between text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                <span>Matching Formulations ({filteredProducts.length})</span>
                <span className="text-[10px] text-emerald-800">DRAP Verified</span>
              </div>
              {filteredProducts.length === 0 ? (
                <div className="p-6 text-center text-xs text-neutral-500">
                  <p>No formulations found matching "{searchQuery}".</p>
                  <p className="text-[11px] text-neutral-400 mt-1">Try searching by condition like "CRD", "Brooding", "Ambrox", or "Vitamins".</p>
                </div>
              ) : (
                <div className="divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                  {filteredProducts.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectProduct(p.id)}
                      className="w-full text-left p-3 hover:bg-[#F4F7F5] flex items-center justify-between gap-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-contain rounded-md bg-white border border-neutral-200 p-0.5"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#111815] group-hover:text-[#0F2D21] transition-colors">{p.name}</p>
                          <p className="text-[11px] text-neutral-500">{p.indication || p.primaryActive}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#0F2D21]">Rs. {p.standardRate.toLocaleString()}</span>
                        <span className="block text-[10px] text-emerald-700 font-medium">In Stock</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: Flock Calculator, Consultation & LAMA Cart Drawer */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenDosageCalculator}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-[#0F2D21] border border-neutral-300 hover:border-[#0F2D21] hover:bg-[#F4F7F5] transition-colors"
            title="Flock Water Medication Calculator"
          >
            <Calculator className="w-3.5 h-3.5 text-[#0F2D21]" />
            <span>Dosage Solver</span>
          </button>

          <button
            onClick={onOpenConsultation}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-[#0F2D21] border border-neutral-300 hover:border-[#0F2D21] hover:bg-[#F4F7F5] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
            <span>Ask Vet</span>
          </button>

          {/* Minimalist Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0F2D21] hover:bg-[#173E2E] text-white transition-colors"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-400 text-[#0F2D21] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-xs font-bold">
              Rs. {cartTotal.toLocaleString()}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md text-neutral-700 hover:bg-neutral-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center w-full border border-neutral-200 rounded-lg overflow-hidden bg-neutral-50 px-3 py-1.5">
          <Search className="w-4 h-4 text-neutral-400 mr-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search CRD, Respiratory, GSY..."
            className="w-full text-xs text-[#111815] bg-transparent focus:outline-hidden"
          />
        </div>
      </div>

      {/* 3. LAMA Minimalist Uppercase Navigation Bar */}
      <div className="hidden md:block border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 text-[11px] font-bold tracking-wider uppercase transition-colors rounded-sm ${
                currentView === 'home'
                  ? 'text-[#0F2D21] border-b-2 border-[#0F2D21]'
                  : 'text-neutral-600 hover:text-[#0F2D21]'
              }`}
            >
              HOME
            </button>
            {navCategories.map((cat) => {
              const isActive = currentView === 'catalog' && selectedCategory === cat.value;
              return (
                <button
                  key={cat.label}
                  onClick={() => {
                    if (onSelectCategory) {
                      onSelectCategory(cat.value);
                    }
                    onNavigate('catalog');
                  }}
                  className={`px-3 py-2 text-[11px] font-bold tracking-wider uppercase transition-colors whitespace-nowrap rounded-sm ${
                    isActive
                      ? 'text-[#0F2D21] border-b-2 border-[#0F2D21]'
                      : 'text-neutral-600 hover:text-[#0F2D21]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 text-[11px] font-bold tracking-wider uppercase text-neutral-600 py-1">
            <button
              onClick={() => {
                if (currentView !== 'home') onNavigate('home');
                setTimeout(() => {
                  const el = document.getElementById('shop-by-condition');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-[#0F2D21] hover:text-[#173E2E] flex items-center gap-1 font-bold"
            >
              <span>SHOP BY CONDITION</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white p-4 space-y-3">
          <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">Therapeutic Categories</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-lg bg-neutral-50 text-left font-bold text-[#0F2D21]"
            >
              Home
            </button>
            {navCategories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => {
                  if (onSelectCategory) onSelectCategory(cat.value);
                  onNavigate('catalog');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-lg bg-neutral-50 text-left font-medium text-neutral-700 hover:text-[#0F2D21]"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2 text-xs">
            <button
              onClick={() => {
                onOpenDosageCalculator();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-lg bg-[#F4F7F5] text-[#0F2D21] font-semibold flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              <span>Flock Water Medication Calculator</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
