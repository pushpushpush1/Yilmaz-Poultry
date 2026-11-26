import React, { useState } from 'react';
import { X, Calculator, Droplets, ThermometerSun, ShieldCheck, Check, ShoppingCart, MessageCircle } from 'lucide-react';
import { Product } from '../types/pharmacy';

interface DosageCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product, format: string, quantity: number) => void;
}

export const DosageCalculatorModal: React.FC<DosageCalculatorModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || 'gsy-rd-ambrox');
  const [flockCount, setFlockCount] = useState<number>(5000);
  const [birdAgeDays, setBirdAgeDays] = useState<number>(21);
  const [temperatureCelsius, setTemperatureCelsius] = useState<number>(32);
  const [treatmentDays, setTreatmentDays] = useState<number>(4);
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!isOpen) return null;

  const currentProduct = products.find(p => p.id === selectedProductId) || products[0];

  const tempMultiplier = temperatureCelsius > 25 ? 1 + (temperatureCelsius - 25) * 0.04 : 1.0;
  const mlPerBird = Math.min(Math.max(birdAgeDays * 5.5, 30), 350) * tempMultiplier;
  const totalWaterLitresDay = Math.round((flockCount * mlPerBird) / 1000);

  let dilutionRatioLitres = 4.0;
  let unit = 'ml';
  if (selectedProductId.includes('rd-ambrox') || selectedProductId.includes('anti-rd')) {
    dilutionRatioLitres = 4.0;
    unit = 'ml';
  } else if (selectedProductId.includes('liver-guard') || selectedProductId.includes('calcium')) {
    dilutionRatioLitres = 2.0;
    unit = 'ml';
  } else if (selectedProductId.includes('complex-enzyme')) {
    dilutionRatioLitres = 4.0;
    unit = 'g';
  } else if (selectedProductId.includes('amino-ac26')) {
    dilutionRatioLitres = 2.5;
    unit = 'ml';
  } else if (selectedProductId.includes('c-plus')) {
    dilutionRatioLitres = 2.0;
    unit = 'g';
  } else if (selectedProductId.includes('electros')) {
    dilutionRatioLitres = 1.0;
    unit = 'g';
  } else if (selectedProductId.includes('dis-15')) {
    dilutionRatioLitres = 0.2; // 5ml/L for terminal shed wash
    unit = 'ml';
  }

  const dailyDrugNeeded = Math.round(totalWaterLitresDay / dilutionRatioLitres);
  const totalDrugCourse = dailyDrugNeeded * treatmentDays;

  const bestVariant = currentProduct.variants[currentProduct.variants.length > 2 ? 2 : 0] || currentProduct.variants[0];
  const estCost = bestVariant.price * Math.max(1, Math.ceil(totalDrugCourse / 1000));

  const handleAddCourseToCart = () => {
    const packsCount = Math.max(1, Math.ceil(totalDrugCourse / 1000));
    onAddToCart(currentProduct, bestVariant.format, packsCount);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2D21]/60 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-[#0F2D21] text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#173E2E] text-white flex items-center justify-center border border-white/10">
              <Calculator className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-editorial text-lg font-bold text-white">Flock Water Medication Solver</h3>
              <p className="text-[11px] text-white/70">Calculate exact water tank ratios and medicine requirements</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-[#173E2E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#1C2823]">
          
          {/* Select Product */}
          <div>
            <label className="block font-bold text-[#1C2823] mb-1.5">
              Select Veterinary Medicine / Formulation:
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white font-semibold focus:outline-hidden focus:border-[#0F2D21]"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.primaryActive})
                </option>
              ))}
            </select>
          </div>

          {/* Flock Count Slider */}
          <div className="bg-[#F4F7F5] p-5 rounded-xl border border-slate-200">
            <div className="flex justify-between items-center font-bold text-[#1C2823] mb-2">
              <span>Flock Bird Population:</span>
              <span className="text-[#0F2D21] text-sm font-extrabold">{flockCount.toLocaleString()} Birds</span>
            </div>
            <input
              type="range"
              min="500"
              max="30000"
              step="500"
              value={flockCount}
              onChange={(e) => setFlockCount(Number(e.target.value))}
              className="w-full accent-[#0F2D21] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>500 Birds</span>
              <span>15,000 Birds</span>
              <span>30,000 Birds</span>
            </div>
          </div>

          {/* Age & Temperature Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-[#1C2823] mb-1">
                Bird Age (Days):
              </label>
              <input
                type="number"
                min="1"
                max="70"
                value={birdAgeDays}
                onChange={(e) => setBirdAgeDays(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-[#1C2823] font-bold bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#1C2823] mb-1">
                Shed Temp (°C):
              </label>
              <input
                type="number"
                min="18"
                max="48"
                value={temperatureCelsius}
                onChange={(e) => setTemperatureCelsius(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-[#1C2823] font-bold bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#1C2823] mb-1">
                Course Duration:
              </label>
              <select
                value={treatmentDays}
                onChange={(e) => setTreatmentDays(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-[#1C2823] font-bold bg-white"
              >
                <option value="3">3 Days Course</option>
                <option value="4">4 Days Course</option>
                <option value="5">5 Days Course</option>
                <option value="7">7 Days Course</option>
              </select>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="bg-[#F4F7F5] p-5 rounded-xl border border-[#0F2D21]/20">
            <h4 className="font-editorial text-xs font-bold text-[#0F2D21] uppercase tracking-widest mb-3">
              Flock Medication Calculation Summary
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Daily Water</span>
                <span className="text-sm font-bold text-[#1C2823]">{totalWaterLitresDay.toLocaleString()} L</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Daily Medicine</span>
                <span className="text-sm font-bold text-[#0F2D21]">{dailyDrugNeeded.toLocaleString()} {unit}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Total {treatmentDays}-Day Course</span>
                <span className="text-sm font-bold text-[#0F2D21]">{totalDrugCourse.toLocaleString()} {unit}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Estimated Cost</span>
                <span className="text-sm font-bold text-[#0F2D21]">Rs. {estCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-[#F4F7F5] flex items-center justify-between gap-3">
          <a
            href={`https://wa.me/923001234567?text=Hello%20Doctor,%20I%20calculated%20${encodeURIComponent(currentProduct.name)}%20for%20my%20flock%20of%20${flockCount}%20birds.`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold text-[#0F2D21] hover:underline"
          >
            <MessageCircle className="w-4 h-4 text-[#0F2D21]" />
            <span>Verify with Vet on WhatsApp</span>
          </a>

          <button
            onClick={handleAddCourseToCart}
            disabled={addedSuccess}
            className={`py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              addedSuccess
                ? 'bg-[#173E2E] text-white'
                : 'bg-[#0F2D21] hover:bg-[#173E2E] text-white shadow-xs'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add Course to Cart</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
