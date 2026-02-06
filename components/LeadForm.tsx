
import React, { useState } from 'react';
import { Send, Phone, User, Wallet, Target, CheckCircle, AlertCircle } from 'lucide-react';

const LeadForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    budget: '',
    purpose: 'investment'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center">
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-600" size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-4">जानकारी भेज दी गई है!</h3>
        <p className="text-slate-600 mb-8">
          हमारे एक्सपर्ट आपसे जल्द ही संपर्क करेंगे।
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl border border-slate-100 relative glow">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-black text-slate-900 mb-2">बेस्ट ऑफर पाने के लिए फॉर्म भरें</h3>
        <p className="text-slate-500 text-sm">साउथ नागपुर के सबसे तेज़ी से बढ़ते क्षेत्र में निवेश करें</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 ml-1">नाम</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              required
              type="text" 
              placeholder="आपका नाम"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 ml-1">मोबाइल नंबर</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              required
              type="tel" 
              placeholder="91XXXXXXXX"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              value={formData.mobile}
              onChange={e => setFormData({...formData, mobile: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 ml-1">बजट</label>
            <div className="relative">
              <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <select 
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm appearance-none"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
              >
                <option value="">बजट चुनें</option>
                <option value="5-10">5-10 लाख</option>
                <option value="10-20">10-20 लाख</option>
                <option value="20+">20 लाख+</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 ml-1">उद्देश्य</label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <select 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-sm appearance-none"
                value={formData.purpose}
                onChange={e => setFormData({...formData, purpose: e.target.value})}
              >
                <option value="investment">निवेश</option>
                <option value="use">स्वयं का घर</option>
              </select>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-black text-lg shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95 shimmer"
        >
          Call Back Request
          <Send size={18} />
        </button>
      </form>

      {/* FOMO Text inside form */}
      <div className="mt-6 flex items-start gap-2 bg-orange-50 p-4 rounded-xl border border-orange-100">
        <AlertCircle className="text-orange-600 shrink-0 mt-0.5" size={18} />
        <p className="text-[13px] text-orange-800 font-bold leading-tight">
          🚨 सिर्फ 15 प्लॉट शेष! कीमतों में बढ़ोतरी से पहले अपना प्लॉट सुरक्षित करें। 
          <span className="block text-[11px] font-normal mt-1 text-orange-600 italic">आज पूछने वाले कल पछताते हैं!</span>
        </p>
      </div>
    </div>
  );
};

export default LeadForm;
