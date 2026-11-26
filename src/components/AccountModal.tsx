import React, { useState } from 'react';
import { X, User, Package, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWishlist: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  onOpenWishlist,
}) => {
  const [phone, setPhone] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) {
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white shadow-2xl rounded-xs overflow-hidden border border-neutral-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0F2D21] text-white flex items-center justify-between">
          <BrandLogo variant="horizontal" theme="dark" markClassName="w-8 h-8" />
          <button
            onClick={onClose}
            className="p-1 text-white/70 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isLoggedIn ? (
            <div className="space-y-5">
              <div className="text-center pb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F2D21] block mb-1">
                  SEAMLESS ONE-CLICK LOGIN
                </span>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Enter your mobile number to view active Cash on Delivery orders, track dispatches, and access curated member previews.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Mobile Number (Pakistan)
                  </label>
                  <div className="flex items-center border border-neutral-300 focus-within:border-[#0F2D21] rounded-xs px-3 py-2.5 bg-neutral-50/50">
                    <span className="text-xs font-bold text-neutral-500 mr-2">+92</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="300 1234567"
                      required
                      className="w-full text-xs text-neutral-900 bg-transparent focus:outline-hidden font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-widest transition-colors rounded-xs shadow-md"
                >
                  CONTINUE TO ACCOUNT
                </button>
              </form>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0F2D21]" />
                  <span>Complimentary Privé Perks</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Instant COD Verification</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="p-4 bg-[#0F2D21]/5 border border-[#0F2D21]/20 rounded-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#0F2D21] uppercase tracking-wider">Alpha Care Farm Member</p>
                  <p className="text-xs text-neutral-600 font-medium">+92 {phone}</p>
                </div>
                <span className="px-2.5 py-1 bg-[#0F2D21] text-white text-[10px] font-bold tracking-widest uppercase rounded-xs">
                  Active
                </span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    onClose();
                  }}
                  className="w-full p-3.5 border border-neutral-200 hover:border-[#0F2D21] rounded-xs text-left flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-800 hover:text-[#0F2D21] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Package className="w-4 h-4 text-[#0F2D21]" />
                    <span>Recent Orders & Tracking</span>
                  </div>
                  <span className="text-[11px] text-emerald-700 font-bold">1 In Transit</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenWishlist();
                  }}
                  className="w-full p-3.5 border border-neutral-200 hover:border-[#0F2D21] rounded-xs text-left flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-800 hover:text-[#0F2D21] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4 text-[#0F2D21]" />
                    <span>View Saved Wishlist</span>
                  </div>
                  <span className="text-neutral-400">›</span>
                </button>
              </div>

              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full text-center text-xs text-neutral-400 hover:text-neutral-700 pt-2"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
