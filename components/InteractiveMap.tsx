
import React, { useState } from 'react';
import { MapPin, Info, ArrowRight, ShieldCheck, Factory, Navigation } from 'lucide-react';

interface InteractiveMapProps {
  onCtaClick: () => void;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ onCtaClick }) => {
  const [activeSpot, setActiveSpot] = useState<number | null>(null);

  const spots = [
    {
      id: 1,
      title: "MIDC Butibori Phase 2",
      desc: "Nagpur's largest industrial zone, home to 500+ companies.",
      dist: "4km away",
      icon: <Factory size={20} />,
      pos: { top: '30%', left: '20%' }
    },
    {
      id: 2,
      title: "The Project Site (Takalghat)",
      desc: "NATP Approved plots with premium amenities. High growth belt.",
      dist: "Project Location",
      icon: <ShieldCheck size={20} />,
      pos: { top: '55%', left: '50%' },
      primary: true
    },
    {
      id: 3,
      title: "Samruddhi Expressway",
      desc: "Connects Nagpur to Mumbai. Major logistics hub upcoming nearby.",
      dist: "12km away",
      icon: <Navigation size={20} />,
      pos: { top: '20%', left: '75%' }
    },
    {
      id: 4,
      title: "Wardha Road Hub",
      desc: "Rapid residential expansion and metro connectivity zone.",
      dist: "8km away",
      icon: <MapPin size={20} />,
      pos: { top: '70%', left: '80%' }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-orange-600 font-bold uppercase tracking-wider mb-4">Site Visualization</h2>
        <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">ग्रोथ मैप: निवेश का सही केंद्र</h3>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">नक्शे पर देखें कि हमारा प्रोजेक्ट क्यों रणनीतिक रूप से महत्वपूर्ण है। बिंदुओं पर क्लिक करें।</p>
      </div>

      <div className="relative aspect-video w-full bg-white rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group">
        <div className="absolute inset-0 bg-slate-50"></div>
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/graph-paper.png")' }}></div>
        
        <div className="absolute h-4 w-full bg-slate-200 top-[40%] -rotate-6"></div>
        <div className="absolute w-4 h-full bg-slate-200 left-[60%] rotate-12"></div>

        {spots.map((spot) => (
          <div 
            key={spot.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20"
            style={{ top: spot.pos.top, left: spot.pos.left }}
          >
            <button 
              onClick={() => setActiveSpot(activeSpot === spot.id ? null : spot.id)}
              className={`relative flex items-center justify-center w-12 h-12 rounded-full shadow-2xl transition-all ${
                spot.primary 
                  ? 'bg-orange-600 text-white scale-125 hover:scale-150 animate-pulse' 
                  : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-600 border border-slate-200'
              }`}
            >
              {spot.icon}
              {activeSpot === spot.id && (
                <div className="absolute inset-0 rounded-full border-4 border-orange-500 animate-ping opacity-75"></div>
              )}
            </button>

            <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-6 w-64 p-5 bg-white rounded-2xl shadow-2xl border border-slate-100 transition-all duration-300 origin-bottom ${
              activeSpot === spot.id ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4 pointer-events-none'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <h4 className={`font-bold ${spot.primary ? 'text-orange-600' : 'text-slate-900'}`}>{spot.title}</h4>
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full font-bold uppercase">{spot.dist}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">{spot.desc}</p>
              <button 
                onClick={(e) => { e.stopPropagation(); onCtaClick(); }}
                className="text-orange-600 text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all"
              >
                Get More Details <ArrowRight size={12} />
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveMap;
