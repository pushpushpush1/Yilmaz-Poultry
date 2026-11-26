import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingCart, MessageCircle, Truck } from 'lucide-react';
import { CartItem } from '../types/pharmacy';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, format: string, newQty: number) => void;
  onRemoveItem: (productId: string, format: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [voucherCode, setVoucherCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.selectedVariant.price * item.quantity,
    0
  );

  const freeDeliveryThreshold = 5000;
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));
  const amountNeeded = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryFee = subtotal >= freeDeliveryThreshold ? 0 : 250;
  const discountAmount = discountApplied ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal - discountAmount + (subtotal > 0 ? deliveryFee : 0);

  const whatsappCartMessage = encodeURIComponent(
    `Hello Alpha Care! I would like to order:\n` +
    cartItems.map(i => `• ${i.quantity}x ${i.product.name} (${i.selectedVariant.format}) - Rs. ${(i.selectedVariant.price * i.quantity).toLocaleString()}`).join('\n') +
    `\nTotal: Rs. ${grandTotal.toLocaleString()}`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#0F2D21]/60 backdrop-blur-xs transition-opacity animate-in fade-in" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2.5">
              <ShoppingCart className="w-5 h-5 text-[#0F2D21]" />
              <h2 className="font-editorial text-lg font-bold text-[#0F2D21]">Pharmacy Cart</h2>
              <span className="text-xs bg-[#F4F7F5] border border-slate-200 text-[#0F2D21] font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F2D21] hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="px-6 py-3 bg-[#F4F7F5] border-b border-slate-200">
            <div className="flex items-center justify-between text-xs text-[#1C2823] mb-1.5">
              <span className="flex items-center gap-1.5 font-medium">
                <Truck className="w-3.5 h-3.5 text-[#0F2D21]" />
                {amountNeeded === 0 ? (
                  <span className="font-bold text-[#0F2D21]">Qualified for Free Delivery across Pakistan!</span>
                ) : (
                  <span>Add <strong className="text-[#0F2D21]">Rs. {amountNeeded.toLocaleString()}</strong> for Free Delivery</span>
                )}
              </span>
              <span className="text-[11px] font-bold text-slate-500">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#0F2D21] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#F4F7F5] flex items-center justify-center mx-auto mb-4 text-[#0F2D21]">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#0F2D21] mb-1">Your cart is empty</h3>
                <p className="text-xs text-slate-500 mb-6">
                  Explore our range of antibiotics, vitamins, and poultry health medicines.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-[#0F2D21] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#173E2E] transition-colors"
                >
                  Browse Poultry Medicines
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div 
                  key={`${item.product.id}-${item.selectedVariant.format}`}
                  className="flex gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-[#0F2D21]/30 transition-colors"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-contain rounded-lg bg-[#F4F7F5] p-1 border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-editorial text-xs font-bold text-[#1C2823] truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mb-2">
                      Pack: <strong className="text-slate-700">{item.selectedVariant.format}</strong>
                    </p>
                    
                    <div className="flex items-center justify-between">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-[#F4F7F5]">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedVariant.format, item.quantity - 1)}
                          className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-bold text-[#1C2823] bg-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedVariant.format, item.quantity + 1)}
                          className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line Price */}
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-[#0F2D21]">
                          Rs. {(item.selectedVariant.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.selectedVariant.format)}
                    className="text-slate-300 hover:text-rose-500 p-1 self-start transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-200 bg-[#F4F7F5] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-[#1C2823]">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery (Across Pakistan):</span>
                  <span className="font-semibold text-[#1C2823]">
                    {deliveryFee === 0 ? <span className="text-[#0F2D21] font-bold">FREE</span> : `Rs. ${deliveryFee}`}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#0F2D21]">
                    <span>Discount Applied:</span>
                    <span>-Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-[#1C2823] pt-2 border-t border-slate-200">
                  <span>Total Amount:</span>
                  <span className="text-[#0F2D21] text-base font-extrabold">Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={onProceedToCheckout}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/923001234567?text=${whatsappCartMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-[#0F2D21] border border-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#0F2D21]" />
                  <span>Order Directly via WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F2D21]" />
                <span>Cash on Delivery (COD) · DRAP Quality Guaranteed</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
