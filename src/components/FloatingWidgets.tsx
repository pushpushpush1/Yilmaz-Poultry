import React from 'react';
import { ShoppingBag, MessageCircle, Sparkles } from 'lucide-react';

interface FloatingWidgetsProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenExpertChat: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenExpertChat,
}) => {
  return (
    <>
      {/* 1. FLOATING SHOPPING BAG WIDGET (Bottom-Left) */}
      <div className="fixed bottom-6 left-6 z-40 select-none animate-in fade-in slide-in-from-bottom-4 duration-300">
        <button
          onClick={onOpenCart}
          className="group relative flex items-center gap-3 px-4 py-3 bg-[#0F2D21] hover:bg-[#173E2E] text-white rounded-full shadow-2xl border border-white/15 transition-all duration-300 hover:shadow-emerald-950/40 hover:-translate-y-0.5 active:translate-y-0"
          aria-label="View Shopping Bag"
        >
          {/* Bag Icon & Count Bubble */}
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-emerald-400 text-[#0F2D21] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            )}
          </div>

          {/* Bag Summary Text */}
          <div className="text-left hidden sm:block pr-1">
            <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-300/90 leading-none">
              SHOPPING BAG
            </p>
            <p className="text-xs font-bold text-white tabular-nums mt-0.5 leading-tight">
              {cartCount > 0 ? (
                <span>
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} · Rs. {cartTotal.toLocaleString()}
                </span>
              ) : (
                <span className="text-white/80">Empty</span>
              )}
            </p>
          </div>
        </button>
      </div>

      {/* 2. FLOATING "CHAT WITH AN EXPERT" / WHATSAPP ACTION BADGE (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40 select-none animate-in fade-in slide-in-from-bottom-4 duration-300">
        <button
          onClick={onOpenExpertChat}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#0F2D21] hover:bg-[#173E2E] text-white rounded-full shadow-2xl border border-white/15 transition-all duration-300 hover:shadow-emerald-950/40 hover:-translate-y-0.5 active:translate-y-0"
          aria-label="Chat with a styling expert on WhatsApp"
        >
          {/* Live Online Pulse Dot */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
          </span>

          {/* WhatsApp / Chat Icon */}
          <MessageCircle className="w-5 h-5 text-emerald-300 transition-transform duration-200 group-hover:scale-110" />

          {/* Label */}
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Chat with an expert
            </span>
            <span className="hidden md:block text-[9px] font-medium text-emerald-300/80 uppercase tracking-widest -mt-0.5">
              Instant WhatsApp Stylist
            </span>
          </div>
        </button>
      </div>
    </>
  );
};
