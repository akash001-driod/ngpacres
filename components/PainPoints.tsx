
import React from 'react';
import { AlertCircle, TrendingDown, XCircle, ShieldAlert, BadgeAlert } from 'lucide-react';

interface PainPointsProps {
  onCtaClick: () => void;
}

const PainPoints: React.FC<PainPointsProps> = ({ onCtaClick }) => {
  const pains = [
    {
      icon: <TrendingDown className="text-red-500" size={32} />,
      title: "शहर की जमीन महंगी",
      desc: "शहर के अंदर जमीन के भाव अब आसमान छू रहे हैं, जहाँ रिटर्न की गुंजाइश कम है।"
    },
    {
      icon: <XCircle className="text-red-500" size={32} />,
      title: "ग्रोथ की लिमिट खत्म",
      desc: "शहर का विस्तार अब रुक चुका है, नए प्रोजेक्ट्स में वो पुरानी रफ़्तार नहीं रही।"
    },
    {
      icon: <ShieldAlert className="text-red-500" size={32} />,
      title: "लीगल रिस्क का डर",
      desc: "बिना NATP अप्रूवल वाले प्रोजेक्ट्स में पैसा फंसने और लीगल झंझटों का बड़ा खतरा।"
    },
    {
      icon: <BadgeAlert className="text-red-500" size={32} />,
      title: "छुपे हुए चार्जेस",
      desc: "ब्रोकर कमीशन और हिडन चार्जेस आपकी कमाई का एक बड़ा हिस्सा खा जाते हैं।"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-red-600 font-bold uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
          <AlertCircle size={20} /> Investor Reality
        </h2>
        <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
          आम निवेशक की समस्या क्या है?
        </h3>
        <p className="text-slate-600 text-lg">
          ज्यादातर लोग वहां पैसा लगाते हैं जहाँ ग्रोथ पहले ही हो चुकी है। समझदार निवेशक भीड़ का नहीं, Future का हिस्सा बनते हैं।
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {pains.map((pain, index) => (
          <div key={index} className="bg-red-50/50 p-8 rounded-2xl border border-red-100 hover:shadow-xl transition-all duration-300">
            <div className="mb-6">{pain.icon}</div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">{pain.title}</h4>
            <p className="text-slate-600 leading-relaxed text-sm">{pain.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-slate-900 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-white text-center md:text-left">
          <p className="text-orange-500 font-bold uppercase tracking-wide text-sm mb-2">The Real Strategy</p>
          <h4 className="text-2xl md:text-3xl font-bold">इसीलिए समझदार निवेशक शहर नहीं, शहर के <span className="text-orange-500">Future</span> में निवेश करते हैं</h4>
        </div>
        <button 
          onClick={onCtaClick}
          className="whitespace-nowrap bg-orange-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition-all"
        >
          Check Future Returns
        </button>
      </div>
    </div>
  );
};

export default PainPoints;
