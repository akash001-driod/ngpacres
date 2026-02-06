
import React from 'react';
import { ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 md:pt-0 overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1920")' }}
      >
        <div className="absolute inset-0 bg-slate-900/70 md:bg-gradient-to-r md:from-slate-900 md:to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-6 animate-pulse">
            <Zap size={14} /> 
            Limited Time Opportunity
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            आज नहीं लिया तो <span className="text-orange-500">कल महंगा पड़ेगा!</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-lg leading-relaxed">
            MIDC व <span className="text-orange-500 font-bold">टाकळघाट</span> के पास साउथ नागपुर में स्मार्ट निवेश करें। MIDC विस्तार के साथ कीमतें बढ़ने की संभावना!
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
              <p className="text-orange-400 text-sm font-bold uppercase">Price Starts At</p>
              <p className="text-3xl font-extrabold text-white">₹750 <span className="text-sm font-normal">/sqft</span></p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
              <p className="text-orange-400 text-sm font-bold uppercase">Approval Status</p>
              <p className="text-3xl font-extrabold text-white">NATP</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onCtaClick}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-2xl transition-all hover:scale-105 active:scale-95 group"
            >
              Request Price List 
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <div className="flex items-center gap-3 text-white/80 px-4 py-3">
              <CheckCircle2 className="text-green-500" />
              <span className="text-sm font-medium">100% Secure Documentation</span>
            </div>
          </div>
        </div>

        {/* Floating Feature for Desktop */}
        <div className="hidden md:block relative animate-in zoom-in duration-1000 delay-300">
           <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase">Selling Fast</div>
             </div>
             <h3 className="text-2xl font-bold text-white mb-6">Why टाकळघाट?</h3>
             <ul className="space-y-4">
               {[
                 'Near Butibori Industrial Estate',
                 'Upcoming MIDC expansion belt',
                 'Near Samruddhi Expressway',
                 '0% Commission, Direct Deal'
               ].map((item, i) => (
                 <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 size={20} className="text-orange-500 mt-1 shrink-0" />
                    <span>{item}</span>
                 </li>
               ))}
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
