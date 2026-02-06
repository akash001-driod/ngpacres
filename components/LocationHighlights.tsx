
import React from 'react';
import { MapPin, Navigation, Landmark, Building2, Car, TrainFront } from 'lucide-react';

const LocationHighlights: React.FC = () => {
  const points = [
    { title: "MIDC Butibori", dist: "5 Mins", icon: <Building2 /> },
    { title: "टाकळघाट Hub", dist: "2 Mins", icon: <MapPin /> },
    { title: "Samruddhi Highway", dist: "10 Mins", icon: <Car /> },
    { title: "Nagpur Metro", dist: "15 Mins", icon: <TrainFront /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-orange-600 font-bold uppercase tracking-wider mb-4">Strategic Location</h2>
        <h2 className="text-slate-900 text-3xl md:text-5xl font-black mb-4 tracking-tight">कनेक्टिविटी का महा-संगम</h2>
        <p className="text-slate-600 text-lg max-w-3xl mx-auto">
          हमारा प्रोजेक्ट <span className="font-bold text-orange-600">टाकळघाट</span> नागपुर के सबसे बड़े इंफ्रास्ट्रक्चर प्रोजेक्ट्स के केंद्र में स्थित है।
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
        {points.map((point, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:border-orange-500 transition-all">
            <div className="text-orange-600 mb-4 p-3 bg-orange-50 rounded-full group-hover:scale-110 transition-transform">
              {point.icon}
            </div>
            <h4 className="font-bold text-slate-900">{point.title}</h4>
            <p className="text-orange-600 font-extrabold text-sm">{point.dist}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl flex flex-col md:flex-row gap-12 items-center border border-slate-50">
        <div className="flex-1">
          <h3 className="text-2xl font-black mb-6 flex items-center gap-2 text-slate-900 uppercase tracking-tight">
            <Navigation className="text-orange-600" /> Infrastructure Powerhouse
          </h3>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold">1</div>
              <div>
                <p className="font-bold text-slate-900 mb-1">Samruddhi & Nagpur-Goa Expressway</p>
                <p className="text-slate-600 text-sm">मुंबई और गोवा के साथ सीधा जुड़ाव, जो यहाँ के लॉजिस्टिक्स और लैंड वैल्यू को नई ऊँचाइयों पर ले जाएगा।</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold">2</div>
              <div>
                <p className="font-bold text-slate-900 mb-1">Metro Reach Phase 2</p>
                <p className="text-slate-600 text-sm">मेट्रो का विस्तार बुटीबोरी तक होने से शहर से कनेक्टिविटी और आसान हो जाएगी।</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold">3</div>
              <div>
                <p className="font-bold text-slate-900 mb-1">Butibori Industrial Corridor</p>
                <p className="text-slate-600 text-sm">JSW, Avaada और Pernod Ricard जैसे दिग्गजों का निवेश इस क्षेत्र को 'Asia का हब' बना रहा है।</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="flex-1 w-full h-80 md:h-[450px] bg-slate-200 rounded-3xl relative overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1545143333-6382b1d58d7f?auto=format&fit=crop&q=80&w=800" 
             alt="Nagpur Infrastructure" 
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
              <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl">
                <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Global Standard Infra</p>
                <p className="font-bold text-slate-900">Experience 10X Faster Appreciation in <span className="text-orange-600">टाकळघाट</span></p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LocationHighlights;
