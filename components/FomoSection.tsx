
import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle, ArrowRight, Zap } from 'lucide-react';

interface FomoSectionProps {
  onCtaClick: () => void;
}

const FomoSection: React.FC<FomoSectionProps> = ({ onCtaClick }) => {
  const [timer, setTimer] = useState(14 * 60 + 52); // Initial countdown

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 relative">
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl"></div>
      
      <div className="bg-orange-600 text-white p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Clock size={200} />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm font-bold mb-6">
              <AlertCircle size={16} /> सीमित अवसर (Limited Units)
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              आज पूछने वाले <br /> <span className="text-yellow-300">कल पछताते हैं!</span>
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-md">
              MIDC बेल्ट के पास बहुत ही कम इन्वेंट्री बची है। डेवलपमेंट की रफ़्तार के साथ कीमतें कभी भी बदल सकती हैं।
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <Zap className="text-yellow-300" size={20} />
                <span className="font-bold">सिर्फ 8 प्लॉट उपलब्ध!</span>
              </li>
              <li className="flex items-center gap-3">
                <Zap className="text-yellow-300" size={20} />
                <span className="font-bold">शुरुआती निवेशकों को स्पेशल रेट!</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 text-slate-900 text-center shadow-xl">
            <h4 className="text-xl font-bold mb-4 uppercase tracking-wider text-slate-500 text-xs font-black">Offer Expires In</h4>
            <div className="text-6xl md:text-7xl font-black text-orange-600 mb-6 font-mono tracking-tighter leading-none">
              {formatTime(timer)}
            </div>
            <p className="text-slate-600 mb-8 font-medium text-sm">
              Book your free site visit today before prices increase!
            </p>
            <button 
              onClick={onCtaClick}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-black text-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3 group"
            >
              Claim My Price Lock
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-4 text-[10px] text-slate-400 font-bold">
              *Price lock valid for next 24 hours post inquiry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FomoSection;
