import React from 'react';
import { CheckCircle2, Snowflake, X, Truck, MessageCircle } from 'lucide-react';
import { OrderDetails } from '../types/pharmacy';
import { BrandLogo } from './BrandLogo';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderDetails | null;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  const whatsappTrackingMessage = encodeURIComponent(
    `Hello Alpha Care! I just placed order #${order.orderId} for Rs. ${order.total.toLocaleString()} to ${order.city}. Tracking: ${order.coldChainTrackingCode}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2D21]/60 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Header in Deep Navy Green */}
        <div className="bg-[#0F2D21] text-white p-7 relative border-b border-[#173E2E]">
          <div className="flex items-center justify-between mb-4">
            <BrandLogo variant="horizontal" theme="dark" markClassName="w-8 h-8" />
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#173E2E] border border-white/20 flex items-center justify-center text-emerald-300 shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest block">
                Order Received & Verified
              </span>
              <h3 className="font-editorial text-2xl font-bold text-white">Order #{order.orderId}</h3>
              <p className="text-xs text-white/75 mt-0.5">
                Payment: <strong>{order.paymentMethod.toUpperCase()}</strong> · Delivery: {order.estimatedDeliveryDate}
              </p>
            </div>
          </div>
        </div>

        {/* Tracking strip */}
        <div className="bg-[#F4F7F5] px-6 py-3.5 border-b border-slate-200 flex items-center justify-between text-xs text-[#1C2823]">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#0F2D21]" />
            <span>Tracking Consignment: <strong className="font-mono text-[#0F2D21]">{order.coldChainTrackingCode}</strong></span>
          </div>
          <span className="text-[#0F2D21] font-bold bg-white border border-slate-200 px-2.5 py-0.5 rounded-md text-[11px]">
            Confirmed
          </span>
        </div>

        {/* Summary Details */}
        <div className="p-7 space-y-5 text-xs text-[#1C2823]">
          <div className="bg-[#F4F7F5] p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Farm / Recipient:</span>
              <span className="font-bold text-[#1C2823]">{order.contactPerson} ({order.farmName})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Phone (WhatsApp):</span>
              <span className="font-bold text-[#1C2823]">{order.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Delivery Address:</span>
              <span className="font-medium text-slate-700 text-right truncate max-w-[280px]">
                {order.address}, {order.city}
              </span>
            </div>
          </div>

          {/* Items */}
          <div>
            <h4 className="font-editorial text-xs font-bold text-[#0F2D21] uppercase tracking-wider mb-2.5">
              Ordered Medicines ({order.items.length})
            </h4>
            <div className="divide-y divide-slate-100 max-h-40 overflow-y-auto pr-1">
              {order.items.map((item) => (
                <div key={`${item.product.id}-${item.selectedVariant.format}`} className="py-2.5 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-editorial font-bold text-[#1C2823]">{item.product.name}</span>
                    <span className="text-slate-400 block text-[11px]">{item.quantity} × {item.selectedVariant.format}</span>
                  </div>
                  <span className="font-bold text-[#0F2D21]">
                    Rs. {(item.selectedVariant.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm">
            <span className="font-bold text-[#1C2823]">Total Payable at Delivery:</span>
            <span className="text-xl font-extrabold text-[#0F2D21]">
              Rs. {order.total.toLocaleString()}
            </span>
          </div>

          {/* Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href={`https://wa.me/923001234567?text=${whatsappTrackingMessage}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3.5 px-4 rounded-xl bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Track on WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="py-3.5 px-6 rounded-xl bg-[#F4F7F5] hover:bg-slate-200 text-[#0F2D21] text-xs font-bold uppercase tracking-wider transition-colors border border-slate-200"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
