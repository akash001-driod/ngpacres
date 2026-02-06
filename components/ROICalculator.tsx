
import React, { useState } from 'react';
import { TrendingUp, Wallet, Clock, ArrowUpRight } from 'lucide-react';

interface ROICalculatorProps {
  onCtaClick: () => void;
}

const ROICalculator: React.FC<ROICalculatorProps> = ({ onCtaClick }) => {
  const [budget, setBudget] = useState(10); // in Lakhs
  const [years, setYears] = useState(3);

  const annualRate = 0.18;
  const projectedValue = budget * Math.pow(1 + annualRate, years);
  const totalProfit = projectedValue - budget;
  const roiPercentage = ((projectedValue - budget) / budget) * 100;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-orange-600 font-bold uppercase tracking-wider mb-4">Wealth Planner</h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">अपने निवेश का भविष्य देखें</h3>
          <p className="text-slate-600 text-lg mb-10">
            बुटीबोरी और <span className="text-orange-600 font-bold">टाकळघाट</span> जैसे औद्योगिक क्षेत्रों में ज़मीन की कीमतें पिछले एक दशक से औसतन 15-22% प्रति वर्ष की दर से बढ़ी हैं।
          </p>

          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-slate-700 flex items-center gap-2">
                  <Wallet size={18} className="text-orange-600" /> निवेश राशि (₹ Lakhs)
                </label>
                <span className="text-2xl font-black text-orange-600">₹{budget} Lakh</span>
              </div>
              <input 
                type="range" min="5" max="100" step="1" 
                value={budget} 
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-slate-700 flex items-center gap-2">
                  <Clock size={18} className="text-orange-600" /> समय अवधि (Years)
                </label>
                <span className="text-2xl font-black text-orange-600">{years} Years</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" 
                value={years} 
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-orange-600/5 blur-3xl -z-10 rounded-full"></div>
          <div className="bg-white border border-orange-100 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <TrendingUp size={160} />
            </div>
            
            <h4 className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-8">Estimated Projected Value</h4>
            
            <div className="mb-10">
              <p className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter mb-2">
                ₹{projectedValue.toFixed(1)}L
              </p>
              <div className="inline-flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-full">
                <ArrowUpRight size={20} />
                +{roiPercentage.toFixed(0)}% ROI
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-slate-100">
              <div>
                <p className="text-slate-500 text-sm font-medium mb-1">Total Net Profit</p>
                <p className="text-2xl font-bold text-slate-900">₹{totalProfit.toFixed(1)} Lakh</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium mb-1">Monthly Yield Avg</p>
                <p className="text-2xl font-bold text-slate-900">₹{((totalProfit * 100000) / (years * 12)).toFixed(0)} /mo</p>
              </div>
            </div>

            <button 
              onClick={onCtaClick}
              className="mt-10 block w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-5 rounded-2xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-orange-200"
            >
              Get Detailed Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;
