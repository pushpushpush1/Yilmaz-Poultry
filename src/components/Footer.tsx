import React from 'react';
import { 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Snowflake, 
  Truck, 
  Calculator,
  FileText
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (view: string, category?: string) => void;
  onOpenConsultation: () => void;
  onOpenDosageCalculator?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenDosageCalculator,
}) => {
  return (
    <footer className="bg-[#0F2D21] text-white/80 pt-16 pb-10 border-t border-[#173E2E] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          
          {/* 1. Brand Info & Official Brand Identity */}
          <div className="space-y-4">
            <div>
              <BrandLogo 
                variant="horizontal" 
                theme="dark" 
                markClassName="w-10 h-10" 
                showUrl={true}
              />
            </div>
            <p className="text-white/70 text-xs leading-relaxed font-normal">
              Alpha Care Enterprises is Pakistan’s institutional poultry healthcare & veterinary pharmaceutical platform. We supply DRAP-registered antibiotics, vaccines, water-soluble vitamins, and biosecurity with verified cold-chain delivery.
            </p>
            <div className="pt-1 flex flex-col gap-2">
              {onOpenDosageCalculator && (
                <button
                  onClick={onOpenDosageCalculator}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/5 text-white/90 border border-white/10 hover:bg-white/10 transition-colors font-semibold text-xs text-left"
                >
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <span>Flock Dosage Solver Tool</span>
                </button>
              )}
            </div>
          </div>

          {/* 2. Quick Categories */}
          <div>
            <h4 className="font-editorial text-sm font-bold text-white uppercase tracking-wider mb-4">
              Therapeutic Formulary
            </h4>
            <ul className="space-y-2.5 text-white/70 text-xs">
              <li>
                <button 
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors text-left"
                >
                  Antibiotics & Anti-Infectives
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors text-left"
                >
                  Respiratory Solutions & Mucolytics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors text-left"
                >
                  Vitamins, Electrolytes & Performance
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('catalog', 'Digestive & Acidifiers')}
                  className="hover:text-white transition-colors text-left"
                >
                  Digestive Enzymes & Gut Stabilizers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('catalog', 'Liver Tonics & Detox')}
                  className="hover:text-white transition-colors text-left"
                >
                  Liver Tonics & Hepato-Renal Detox
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('catalog', 'Biosecurity & Disinfectants')}
                  className="hover:text-white transition-colors text-left"
                >
                  Biosecurity & Terminal Disinfectants
                </button>
              </li>
            </ul>
          </div>

          {/* 3. Shipping & Trust Policies */}
          <div>
            <h4 className="font-editorial text-sm font-bold text-white uppercase tracking-wider mb-4">
              Trust & Shipping Policies
            </h4>
            <ul className="space-y-2.5 text-white/70 text-xs">
              <li className="flex items-start gap-2">
                <Snowflake className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Cold-Chain Transit:</strong> EPS insulated packaging maintains 2°C–8°C for heat-sensitive drugs.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Farm Gate Delivery:</strong> Direct dispatch via TCS Cold & Leopard to farm sheds across Pakistan.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>DRAP Compliance:</strong> 100% verified batch assays with zero unauthorized generic dilutions.
                </span>
              </li>
              <li className="pt-1">
                <button 
                  onClick={() => onNavigate('checkout')}
                  className="text-emerald-300 hover:text-emerald-200 font-semibold underline text-left"
                >
                  Express Checkout & Instant Dispatch →
                </button>
              </li>
            </ul>
          </div>

          {/* 4. Distribution Hubs & Fulfillment */}
          <div>
            <h4 className="font-editorial text-sm font-bold text-white uppercase tracking-wider mb-4">
              Distribution Hubs
            </h4>
            <div className="space-y-3.5 text-white/70 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Central Fulfillment Hubs:</strong><br />
                  Lahore (Raiwind Road) & Karachi (Korangi Industrial Area), Pakistan.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>orders@alphacare.pk</span>
              </div>
              <div className="pt-2 text-[11px] text-emerald-300/90 font-medium">
                Deliveries to Punjab, Sindh, KPK, Balochistan & Azad Kashmir within 24–48 hours.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Payments & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <div>
            © 2026 Alpha Care Enterprises. www.alphacareenterprise.com · All Rights Reserved. Licensed DRAP Avian Dispensary.
          </div>
          <div className="flex items-center gap-2 flex-wrap text-white/80">
            <span className="text-[10px] bg-[#173E2E] px-2 py-0.5 rounded-sm border border-white/10">Cash on Delivery (COD)</span>
            <span className="text-[10px] bg-[#173E2E] px-2 py-0.5 rounded-sm border border-white/10">JazzCash</span>
            <span className="text-[10px] bg-[#173E2E] px-2 py-0.5 rounded-sm border border-white/10">Easypaisa</span>
            <span className="text-[10px] bg-[#173E2E] px-2 py-0.5 rounded-sm border border-white/10">1Link / Raast</span>
            <span className="text-[10px] bg-[#173E2E] px-2 py-0.5 rounded-sm border border-white/10">Visa / Mastercard</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
