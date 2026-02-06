
import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "राजेश कुलकर्णी",
      role: "IT Professional, Pune",
      image: "https://i.pravatar.cc/150?u=rajesh",
      quote: "मैंने 2022 में बुटीबोरी के पास एक प्लॉट लिया था। आज उस ज़मीन की कीमत 40% बढ़ चुकी है। पारदर्शी प्रक्रिया और क्लियर टाइटल ही इनकी सबसे बड़ी ताकत है।",
      investment: "15 Lakh Investment"
    },
    {
      name: "अमित शर्मा",
      role: "Businessman, Nagpur",
      image: "https://i.pravatar.cc/150?u=amit",
      quote: "रियल एस्टेट में भरोसा सबसे ज़रूरी है। तकलाघाट प्रोजेक्ट की लोकेशन और एमआईडीसी का विस्तार देखकर मैंने 2 प्लॉट और बुक किए हैं। शानदार रिटर्न की उम्मीद है।",
      investment: "Multi-plot Investor"
    },
    {
      name: "संजय पाटिल",
      role: "Ex-Serviceman",
      image: "https://i.pravatar.cc/150?u=sanjay",
      quote: "रिटायरमेंट के बाद सुरक्षित निवेश ढूंढ रहा था। NATP अप्रूवल और बिना किसी ब्रोकरेज की सीधी डील ने मेरा काम आसान कर दिया। बहुत संतोषजनक अनुभव।",
      investment: "Secure Future Assets"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-orange-600 font-bold uppercase tracking-wider mb-4">Investor Stories</h2>
        <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">हमारे साथ जुड़े निवेशकों की राय</h3>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">हज़ारों निवेशकों ने नागपुर के भविष्य पर भरोसा जताया है। आप भी बनें इस सफलता का हिस्सा।</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="flex items-center gap-1 text-orange-400 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            
            <div className="relative mb-6">
              <Quote className="absolute -top-4 -left-4 text-orange-100 -z-10" size={64} />
              <p className="text-slate-700 italic leading-relaxed text-lg">"{review.quote}"</p>
            </div>

            <div className="mt-auto pt-8 border-t border-slate-50 flex items-center gap-4">
              <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full border-2 border-orange-100" />
              <div>
                <h4 className="font-bold text-slate-900">{review.name}</h4>
                <p className="text-xs text-slate-500 font-medium mb-1">{review.role}</p>
                <div className="inline-block bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tight">
                  {review.investment}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
