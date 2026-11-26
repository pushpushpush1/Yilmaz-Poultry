import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Snowflake, 
  CreditCard, 
  Banknote, 
  ArrowRight,
  ChevronLeft
} from 'lucide-react';
import { CartItem, OrderDetails } from '../types/pharmacy';
import { PAKISTAN_CITIES } from '../data/pharmacyData';
import { BrandLogo } from '../components/BrandLogo';

interface CheckoutViewProps {
  cartItems: CartItem[];
  onNavigate: (view: string) => void;
  onOpenCart: () => void;
  onOrderPlaced: (order: OrderDetails) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  onNavigate,
  onOpenCart,
  onOrderPlaced,
}) => {
  const [fullName, setFullName] = useState('Chaudhry Rashid Ali');
  const [phone, setPhone] = useState('0300-1234567');
  const [email, setEmail] = useState('rashid.poultryfarm@gmail.com');
  const [farmName, setFarmName] = useState('Rashid Broiler Farm Shed 3');

  const [city, setCity] = useState('Faisalabad');
  const [province, setProvince] = useState('Punjab');
  const [address, setAddress] = useState('Near Bypass Toll Plaza, Jaranwala Road');
  const [landmark, setLandmark] = useState('Opposite National CNG Pump');

  const [coldPackRequired, setColdPackRequired] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'jazzcash' | 'easypaisa' | 'raast' | 'card'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);

  const [voucherCode, setVoucherCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.selectedVariant.price * item.quantity,
    0
  );

  const discountAmount = discountApplied ? Math.round(subtotal * 0.05) : 0;
  const standardShipping = subtotal >= 5000 ? 0 : 250;
  const coldPackFee = coldPackRequired ? 350 : 0;
  const totalPayable = subtotal - discountAmount + standardShipping + coldPackFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const randomId = 'AC-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder: OrderDetails = {
        orderId: randomId,
        orderDate: new Date().toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        farmName,
        contactPerson: fullName,
        phone,
        email,
        city,
        province,
        landmark,
        address,
        logisticsMethod: coldPackRequired ? 'coldlock' : 'standard',
        logisticsFee: standardShipping + coldPackFee,
        paymentMethod,
        items: cartItems,
        subtotal,
        discount: discountAmount,
        total: totalPayable,
        coldChainTrackingCode: 'TCS-EXP-' + Math.floor(10000 + Math.random() * 90000) + '-PK',
        estimatedDeliveryDate: 'Within 24 to 48 Hours',
      };
      onOrderPlaced(newOrder);
    }, 1200);
  };

  return (
    <div className="bg-white min-h-screen text-[#1C2823] pb-20">
      {/* Top Header */}
      <div className="bg-[#F4F7F5] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <button
            onClick={() => onNavigate('catalog')}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0F2D21] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Continue Shopping</span>
          </button>
          
          <button 
            onClick={() => onNavigate('home')}
            className="hover:opacity-90 transition-opacity focus:outline-hidden"
          >
            <BrandLogo variant="horizontal" markClassName="w-8 h-8" />
          </button>

          <div className="flex items-center gap-2 text-xs text-[#0F2D21] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#0F2D21]" />
            <span className="hidden sm:inline">DRAP Certified Store</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F4F7F5] flex items-center justify-center mx-auto mb-4 text-[#0F2D21]">
              <Truck className="w-8 h-8" />
            </div>
            <h2 className="font-editorial text-xl font-bold text-[#0F2D21] mb-2">Your checkout cart is empty</h2>
            <p className="text-xs text-slate-500 mb-6">
              Please add poultry medicines from our catalog before checking out.
            </p>
            <button
              onClick={() => onNavigate('catalog')}
              className="w-full py-3.5 rounded-xl bg-[#0F2D21] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#173E2E] transition-colors shadow-xs"
            >
              Browse Poultry Catalog
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Form Details (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* 1. Contact & Customer Details */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs">
                <h2 className="font-editorial text-lg font-bold text-[#0F2D21] mb-5 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0F2D21] text-white flex items-center justify-center text-xs font-sans font-bold">1</span>
                  <span>Contact & Farm Information</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">Full Name / Farm Owner *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] focus:ring-1 focus:ring-[#0F2D21]"
                      placeholder="e.g. Tariq Khan"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">WhatsApp / Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] focus:ring-1 focus:ring-[#0F2D21]"
                      placeholder="0300-1234567"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">Farm / Shed Name</label>
                    <input
                      type="text"
                      value={farmName}
                      onChange={(e) => setFarmName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] focus:ring-1 focus:ring-[#0F2D21]"
                      placeholder="e.g. Al-Madina Broiler Shed 2"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] focus:ring-1 focus:ring-[#0F2D21]"
                      placeholder="optional@example.com"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Delivery Address */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs">
                <h2 className="font-editorial text-lg font-bold text-[#0F2D21] mb-5 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0F2D21] text-white flex items-center justify-center text-xs font-sans font-bold">2</span>
                  <span>Delivery Destination</span>
                </h2>

                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-[#1C2823] mb-1">City / Distribution Hub *</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] font-medium"
                      >
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#1C2823] mb-1">Province *</label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21] font-medium"
                      >
                        <option value="Punjab">Punjab</option>
                        <option value="Sindh">Sindh</option>
                        <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa (KPK)</option>
                        <option value="Balochistan">Balochistan</option>
                        <option value="Islamabad Capital Territory">Islamabad</option>
                        <option value="Azad Kashmir">Azad Kashmir</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">Farm / Street Address *</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                      placeholder="e.g. Chak 67-GB, Near Toll Plaza, Faisalabad Bypass Link"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#1C2823] mb-1">Nearby Landmark / Courier Instruction</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                      placeholder="e.g. Opposite Shell CNG pump, call upon reaching bypass bridge"
                    />
                  </div>
                </div>

                {/* Cold-Chain Packing Toggle */}
                <div className="mt-5 p-4 rounded-xl bg-[#F4F7F5] border border-slate-200 flex items-start gap-3.5">
                  <Snowflake className="w-5 h-5 text-[#0F2D21] shrink-0 mt-0.5" />
                  <div className="flex-1 text-xs">
                    <label className="flex items-center gap-2 font-bold text-[#0F2D21] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={coldPackRequired}
                        onChange={(e) => setColdPackRequired(e.target.checked)}
                        className="accent-[#0F2D21] rounded-sm"
                      />
                      <span>Thermal Cold-Chain Insulated Box (+Rs. 350)</span>
                    </label>
                    <p className="text-slate-600 mt-1 leading-relaxed">
                      Includes vacuum-sealed EPS thermal insulation and ice-gel canisters for biologics and vitamins during long summer transits.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs">
                <h2 className="font-editorial text-lg font-bold text-[#0F2D21] mb-5 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0F2D21] text-white flex items-center justify-center text-xs font-sans font-bold">3</span>
                  <span>Payment Method</span>
                </h2>

                <div className="space-y-3">
                  {/* COD */}
                  <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#0F2D21] bg-[#F4F7F5] ring-1 ring-[#0F2D21]'
                      : 'border-slate-200 hover:bg-[#F4F7F5]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#0F2D21]"
                      />
                      <div>
                        <span className="text-xs font-bold text-[#1C2823] block">Cash on Delivery (COD)</span>
                        <span className="text-[11px] text-slate-500">Pay cash upon inspecting parcel at your farm or doorstep</span>
                      </div>
                    </div>
                    <Banknote className="w-5 h-5 text-[#0F2D21]" />
                  </label>

                  {/* JazzCash / Easypaisa */}
                  <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                    paymentMethod === 'jazzcash'
                      ? 'border-[#0F2D21] bg-[#F4F7F5] ring-1 ring-[#0F2D21]'
                      : 'border-slate-200 hover:bg-[#F4F7F5]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'jazzcash'}
                        onChange={() => setPaymentMethod('jazzcash')}
                        className="accent-[#0F2D21]"
                      />
                      <div>
                        <span className="text-xs font-bold text-[#1C2823] block">JazzCash / Easypaisa</span>
                        <span className="text-[11px] text-slate-500">Instant mobile account payment with zero transaction fee</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#0F2D21] bg-white border border-slate-200 px-2 py-0.5 rounded-md">Mobile Wallets</span>
                  </label>

                  {/* Raast / 1Link */}
                  <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                    paymentMethod === 'raast'
                      ? 'border-[#0F2D21] bg-[#F4F7F5] ring-1 ring-[#0F2D21]'
                      : 'border-slate-200 hover:bg-[#F4F7F5]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'raast'}
                        onChange={() => setPaymentMethod('raast')}
                        className="accent-[#0F2D21]"
                      />
                      <div>
                        <span className="text-xs font-bold text-[#1C2823] block">Direct Bank Transfer / Raast (1Link)</span>
                        <span className="text-[11px] text-slate-500">Meezan Bank, HBL, Bank Alfalah online transfer</span>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-slate-600" />
                  </label>
                </div>
              </div>

            </div>

            {/* Right Column: Order Summary (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs sticky top-28 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-editorial text-base font-bold text-[#0F2D21]">Order Summary</h3>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="text-xs font-semibold text-[#0F2D21] hover:underline"
                  >
                    Edit Cart
                  </button>
                </div>

                {/* Items preview */}
                <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto pr-1 space-y-2.5">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}-${item.selectedVariant.format}`} className="pt-2 flex items-center gap-3.5 text-xs">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-contain rounded-lg bg-[#F4F7F5] p-1 border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-editorial font-bold text-[#1C2823] truncate">{item.product.name}</p>
                        <p className="text-[11px] text-slate-500">{item.quantity} × {item.selectedVariant.format}</p>
                      </div>
                      <span className="font-bold text-[#0F2D21]">
                        Rs. {(item.selectedVariant.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Promo Code Input */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={voucherCode}
                      onChange={(e) => setVoucherCode(e.target.value)}
                      placeholder="Promo code (e.g. VET5)"
                      className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 uppercase font-semibold text-[#1C2823] bg-white focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (voucherCode.trim()) setDiscountApplied(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#F4F7F5] hover:bg-slate-200 text-xs font-bold text-[#0F2D21] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Financial Totals */}
                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-[#1C2823]">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Standard Express Shipping:</span>
                    <span className="font-semibold text-[#1C2823]">
                      {standardShipping === 0 ? <span className="text-[#0F2D21] font-bold">FREE</span> : `Rs. ${standardShipping}`}
                    </span>
                  </div>
                  {coldPackRequired && (
                    <div className="flex justify-between text-slate-600">
                      <span>Cold-Chain Insulated Box:</span>
                      <span className="font-semibold text-[#1C2823]">Rs. {coldPackFee}</span>
                    </div>
                  )}
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#0F2D21]">
                      <span>Voucher Discount:</span>
                      <span>-Rs. {discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-[#1C2823] pt-3 border-t border-slate-200">
                    <span>Grand Total:</span>
                    <span className="text-xl font-extrabold text-[#0F2D21]">
                      Rs. {totalPayable.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Submit Order Button in Deep Navy Green */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 px-4 rounded-xl bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  {isProcessing ? (
                    <span>Registering Order...</span>
                  ) : (
                    <>
                      <span>Place Order · Rs. {totalPayable.toLocaleString()}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Trust footer */}
                <div className="pt-2 text-center text-[11px] text-slate-400 space-y-1">
                  <p>Guaranteed 100% genuine sealed medicines direct from licensed pharmacy.</p>
                  <p>Dispatched with verified DRAP batch records & cold-chain insulation.</p>
                </div>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
};
