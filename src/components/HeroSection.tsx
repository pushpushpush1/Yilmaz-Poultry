import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { LAMA_HERO_IMAGE } from '../data/fashionData';

interface HeroSectionProps {
  onSelectCategory: (category: string) => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onExploreClick,
}) => {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F2D21]">
      {/* FULL-WIDTH HERO BANNER AREA DIRECTLY BELOW HEADER */}
      <div className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex items-center">
        
        {/* Full-width editorial background image */}
        <img
          src={LAMA_HERO_IMAGE}
          alt="LAMA High-End Luxury Fashion Collection"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.78] contrast-[1.05]"
        />

        {/* Minimalist Scrim Overlay for Typographic Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2D21]/90 via-[#0F2D21]/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-white w-full">
          <div className="max-w-2xl space-y-6">
            
            {/* Elegant Kicker */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>THE SUMMER '26 CAPSULE EDIT</span>
            </div>

            {/* Editorial Luxury Lora Headline */}
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.08] select-none text-balance"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              Quiet Luxury, <br className="hidden sm:inline" />
              Effortlessly Tailored.
            </h1>

            {/* Clean Editorial Sans Subtitle */}
            <p 
              className="text-sm sm:text-base text-white/90 font-light leading-relaxed max-w-lg select-none"
              style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
            >
              Structured flax linens, fluid mulberry silk, and architectural silhouettes designed for contemporary living. Inspired by modern luxury retail aesthetics.
            </p>

            {/* High-End LAMA Style Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3">
              <button
                onClick={onExploreClick}
                className="px-7 py-3.5 bg-white text-[#0F2D21] hover:bg-neutral-100 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-200 shadow-xl flex items-center gap-2 group"
                style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
              >
                <span>EXPLORE EDIT</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onSelectCategory('WOMAN')}
                className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white text-xs font-bold uppercase tracking-[0.16em] border border-white/40 hover:border-white transition-all duration-200"
                style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
              >
                SHOP WOMAN
              </button>

              <button
                onClick={() => onSelectCategory('MAN')}
                className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white text-xs font-bold uppercase tracking-[0.16em] border border-white/40 hover:border-white transition-all duration-200"
                style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
              >
                SHOP MAN
              </button>
            </div>

            {/* Trust Micro-Badges */}
            <div className="pt-6 flex flex-wrap items-center gap-6 sm:gap-8 text-[11px] text-white/80 font-medium tracking-wide uppercase">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Complimentary Delivery &gt; Rs. 2,500</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Cash on Delivery (COD)</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>14-Day Doorstep Exchanges</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* LUXURY EDITORIAL VALUE STRIP */}
      <div className="bg-[#0A2017] border-t border-white/10 py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-center sm:text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
          <div className="w-full sm:w-auto text-center sm:text-left">
            <span className="text-emerald-400 mr-2">✦</span>
            <span>EXPRESS 48-HOUR DISPATCH NATIONWIDE</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-white/80">
            <span>PREMIUM BESPOKE PACKAGING</span>
            <span>·</span>
            <span>100% QUALITY GUARANTEED</span>
            <span>·</span>
            <span>DEDICATED STYLIST CONCIERGE</span>
          </div>
        </div>
      </div>
    </section>
  );
};
