
import React from 'react';
import { Factory, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

interface SolutionsProps {
  onCtaClick: () => void;
}

const Solutions: React.FC<SolutionsProps> = ({ onCtaClick }) => {
  const benefits = [
    {
      icon: <Factory className="text-orange-500" size={40} />,
      title: "MIDC के पास विकास",
      desc: "Butibori MIDC का विस्तार हज़ारों नई नौकरियाँ ला रहा है। जहाँ जॉब्स हैं, वहाँ डिमांड पक्की है।"
    },
    {
      icon: <TrendingUp className="text-orange-500" size={40} />,
      title: "उच्च रिटर्न की संभावना",
      desc: "शुरुआती दौर में निवेश करने पर आने वाले 3-5 सालों में ज़मीन की कीमत दोगुनी होने की संभावना।"
    },
    {
      icon: <ShieldCheck className="text-orange-500" size={40} />,
      title: "NATP Approved - 100% सुरक्षित",
      desc: "पूरी तरह से कागजी कार्रवाई पूरी। क्लियर टाइल और सुरक्षित निवेश की हमारी गारंटी।"
    },
    {
      icon: <Zap className="text-orange-500" size={40} />,
      title: "0% कमीशन - सीधी डील",
      desc: "कोई बीच का आदमी नहीं। सीधे डेवलपर से डील करें और ब्रोकरेज का पैसा बचाएं।"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-orange-500 font-bold uppercase tracking-wider mb-4">Your Solution</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight text-slate-900">
            क्यों चुनें <span className="text-orange-500 font-black">टाकळघाट</span> – साउथ नागपुर?
          </h3>
          
          <div className="space-y-8">
             {benefits.map((benefit, index) => (
               <div key={index} className="flex gap-6 group">
                 <div className="shrink-0 bg-slate-50 p-3 rounded-xl border border-slate-200 group-hover:border-orange-500 transition-colors">
                   {benefit.icon}
                 </div>
                 <div>
                   <h4 className="text-xl font-bold mb-2 text-slate-900">{benefit.title}</h4>
                   <p className="text-slate-600 text-sm leading-relaxed">{benefit.desc}</p>
                 </div>
               </div>
             ))}
          </div>
          <button 
            onClick={onCtaClick}
            className="mt-10 bg-orange-600 text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition-all"
          >
            Explore Site Plans
          </button>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-orange-600/10 blur-3xl rounded-full"></div>
          <div className="relative bg-white border border-slate-100 p-4 rounded-[2rem] overflow-hidden shadow-2xl">
             <img 
               src="https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=800" 
               alt="Site Plan" 
               className="rounded-2xl mb-8 object-cover h-64 md:h-96 w-full"
             />
             <div className="space-y-4 px-4 pb-4">
               <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                 <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>
                 <span className="font-bold text-slate-700">Phase 1: Limited Plots Left</span>
               </div>
               <div className="p-6 bg-orange-600 rounded-2xl text-center text-white">
                 <p className="text-white/80 text-sm font-bold uppercase mb-1">Exclusive Offer</p>
                 <h4 className="text-2xl font-black">Book with just ₹51,000</h4>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
