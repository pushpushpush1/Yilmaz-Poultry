import React, { useState } from 'react';
import { X, MessageCircle, PhoneCall, Building2, Send, Check } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: 'vet-call' | 'wholesale';
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  type = 'vet-call',
}) => {
  const [activeTab, setActiveTab] = useState<'vet' | 'wholesale'>(type === 'wholesale' ? 'wholesale' : 'vet');
  const [farmName, setFarmName] = useState('');
  const [phone, setPhone] = useState('');
  const [flockType, setFlockType] = useState('Commercial Broiler');
  const [birdCount, setBirdCount] = useState('10,000');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Alpha Care! I need ${activeTab === 'vet' ? 'veterinary advice' : 'a wholesale rate quote'} for my flock (${birdCount} ${flockType}s). Contact: ${phone || 'Poultry Farmer'}`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2D21]/60 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header in Deep Navy Green */}
        <div className="px-6 py-5 bg-[#0F2D21] text-white flex items-center justify-between border-b border-[#173E2E]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#173E2E] flex items-center justify-center text-white border border-white/10">
              {activeTab === 'vet' ? <PhoneCall className="w-4 h-4 text-emerald-300" /> : <Building2 className="w-4 h-4 text-emerald-300" />}
            </div>
            <div>
              <h3 className="font-editorial text-lg font-bold text-white">
                {activeTab === 'vet' ? 'Veterinary Doctor On-Call' : 'Commercial Wholesale Desk'}
              </h3>
              <p className="text-[11px] text-white/70">
                Alpha Care · Avian Healthcare & Farm Support Desk
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-[#173E2E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-slate-200 bg-[#F4F7F5]">
          <button
            onClick={() => setActiveTab('vet')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 uppercase tracking-wider transition-colors ${
              activeTab === 'vet'
                ? 'border-[#0F2D21] text-[#0F2D21] bg-white'
                : 'border-transparent text-slate-500 hover:text-[#1C2823]'
            }`}
          >
            Flock Health Advice
          </button>
          <button
            onClick={() => setActiveTab('wholesale')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 uppercase tracking-wider transition-colors ${
              activeTab === 'wholesale'
                ? 'border-[#0F2D21] text-[#0F2D21] bg-white'
                : 'border-transparent text-slate-500 hover:text-[#1C2823]'
            }`}
          >
            Bulk & Hatchery Quotation
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-7 space-y-4 text-xs text-[#1C2823]">
          {submitted ? (
            <div className="py-8 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#F4F7F5] text-[#0F2D21] flex items-center justify-center mx-auto mb-2 border border-slate-200">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-editorial text-lg font-bold text-[#0F2D21]">Request Sent Successfully</h4>
              <p className="text-xs text-slate-600">
                Our veterinary team will contact you within 15–30 minutes via WhatsApp or phone call.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1C2823] mb-1">Your Name / Farm Name *</label>
                  <input
                    type="text"
                    required
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    placeholder="e.g. Al-Noor Poultry Farm"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1C2823] mb-1">WhatsApp / Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1C2823] mb-1">Flock Classification</label>
                  <select
                    value={flockType}
                    onChange={(e) => setFlockType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                  >
                    <option value="Commercial Broiler">Commercial Broiler</option>
                    <option value="Commercial Layer">Commercial Layer</option>
                    <option value="Breeder Flock">Breeder Flock</option>
                    <option value="Backyard / Desi Aseel">Backyard / Desi Aseel</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#1C2823] mb-1">Flock Size (Birds)</label>
                  <input
                    type="text"
                    value={birdCount}
                    onChange={(e) => setBirdCount(e.target.value)}
                    placeholder="e.g. 10,000"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#1C2823] mb-1">
                  {activeTab === 'vet' ? 'Flock Symptoms or Medication Query' : 'Required Medicines & Volume'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={activeTab === 'vet' ? 'Describe respiratory sound, mortality rate, or feed refusal...' : 'List medicines and number of bottles/jars needed...'}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[#1C2823] bg-white focus:outline-hidden focus:border-[#0F2D21]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#0F2D21] hover:bg-[#173E2E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Inquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="py-3 px-5 rounded-xl bg-[#F4F7F5] hover:bg-slate-200 text-[#0F2D21] border border-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp</span>
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
