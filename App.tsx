
import React, { useState, useEffect } from 'react';
import { 
  PhoneCall,
  X,
  TrendingUp,
  Building2,
  Cpu,
  Zap,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Solutions from './components/Solutions';
import LocationHighlights from './components/LocationHighlights';
import FomoSection from './components/FomoSection';
import LeadForm from './components/LeadForm';
import TrustBadges from './components/TrustBadges';
import Navbar from './components/Navbar';
import Testimonials from './components/Testimonials';
import ROICalculator from './components/ROICalculator';
import LiveAssistant from './components/LiveAssistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar scrolled={scrolled} onCtaClick={openModal} />
      
      <main>
        {/* Attention: Hero Section */}
        <section id="home">
          <Hero onCtaClick={openModal} />
        </section>

        <TrustBadges />

        {/* Interest: Pain Points & Investor Reality */}
        <section id="problem" className="py-16 md:py-24 bg-white">
          <PainPoints onCtaClick={openModal} />
        </section>

        {/* ROI Feature: Strategic Tools */}
        <section id="roi-tool" className="py-16 md:py-24 bg-slate-50 border-y border-slate-200">
          <ROICalculator onCtaClick={openModal} />
        </section>

        {/* Mega Projects Section */}
        <section id="mega-projects" className="py-16 md:py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl -z-10"></div>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-orange-500 font-bold uppercase tracking-wider mb-4">Industrial Boom</h2>
              <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                MIDC बुटीबोरी में <span className="text-orange-500">₹1.95 लाख करोड़</span> का महा-निवेश
              </h3>
              <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
                बड़ी कंपनियों के आगमन से यहाँ ज़मीन की डिमांड और कीमतों में भारी उछाल तय है। यह निवेश का सबसे सही समय है।
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:border-orange-500/50 transition-all">
                <Cpu className="text-orange-500 mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">Avaada Electro</h4>
                <p className="text-orange-400 font-bold mb-3 text-lg">₹1.36 lakh crore</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  विशाल सोलर प्रोजेक्ट और मैन्युफैकिंग यूनिट। इससे हज़ारों स्किल्ड वर्कफोर्स की ज़रूरत होगी।
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:border-orange-500/50 transition-all">
                <Zap className="text-orange-500 mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">JSW Group</h4>
                <p className="text-orange-400 font-bold mb-3 text-lg">EV & Battery Plant</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  इलेक्ट्रिक व्हीकल सेगमेंट में बड़ा निवेश। यह क्षेत्र नागपुर का नया 'ऑटो हब' बनने की दिशा में है।
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:border-orange-500/50 transition-all">
                <Building2 className="text-orange-500 mb-6" size={40} />
                <h4 className="text-xl font-bold mb-4">Pernod Ricard</h4>
                <p className="text-orange-400 font-bold mb-3 text-lg">Asia's largest distillery</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  बड़े पैमाने पर इंडस्ट्रियल विस्तार। इस विकास से आसपास के रिहायशी और कमर्शियल ज़मीन के रेट्स बढ़ेंगे।
                </p>
              </div>
            </div>

            <div className="mt-12 bg-orange-600 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <TrendingUp size={32} />
                <p className="font-bold text-lg md:text-xl">हज़ारों नई नौकरियों से आवास की डिमांड बढ़ेगी - आज ही निवेश करें!</p>
              </div>
              <button onClick={openModal} className="bg-white text-orange-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors whitespace-nowrap">
                Check Growth Potential
              </button>
            </div>
          </div>
        </section>

        {/* Desire: The Solution & Opportunity */}
        <section id="solution" className="py-16 md:py-24 bg-white">
          <Solutions onCtaClick={openModal} />
        </section>

        {/* Details: Why This Location */}
        <section id="location" className="py-16 md:py-24 bg-white">
          <LocationHighlights />
        </section>

        {/* Proof: Social Proof */}
        <section id="testimonials" className="py-16 md:py-24 bg-slate-50">
          <Testimonials />
        </section>

        {/* FOMO: Scarcity & Urgency */}
        <section id="fomo" className="py-16 md:py-24 bg-orange-50 overflow-hidden">
          <FomoSection onCtaClick={openModal} />
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-6 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">South Nagpur Invest</h3>
            <p className="text-sm leading-relaxed">
              Nagpur's fastest growing industrial corridor. We specialize in NATP approved, safe, and high-ROI land investments in <span className="text-white">टाकळघाट</span>.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#mega-projects" className="hover:text-orange-500 transition-colors">Mega Projects</a></li>
              <li><button onClick={openModal} className="hover:text-orange-500 transition-colors">Book Consultation</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="flex items-center gap-2 mb-2">
              <PhoneCall size={16} />
              <span className="text-sm">+91 91234 56789</span>
            </div>
            <p className="text-xs italic text-slate-500 mt-4">
              *Disclaimer: Property prices are subject to change. Investment in real estate involves market risks. ROI projections are estimates based on historical growth patterns and current development plans in <span className="font-bold">टाकळघाट</span>.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-slate-800 mt-12 pt-8 text-center text-xs">
          © 2024 South Nagpur Real Estate. All rights reserved.
        </div>
      </footer>

      {/* Sticky Bottom CTA Button - Mobile & Desktop */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 md:hidden">
        <button 
          onClick={openModal}
          className="w-full bg-orange-600 text-white py-5 rounded-xl font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-orange-200 animate-pulse border-2 border-white"
        >
          <Sparkles size={20} className="text-yellow-300" />
          Inquiry Now
        </button>
      </div>

      {/* Desktop Floating CTA */}
      <div className="hidden md:block fixed bottom-8 right-8 z-[60]">
        <button 
          onClick={openModal}
          className="bg-orange-600 text-white px-8 py-5 rounded-full font-black text-xl shadow-2xl hover:bg-orange-700 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 border-4 border-white"
        >
          Inquiry Now
          <ArrowRight />
        </button>
      </div>

      {/* Gemini Live API Floating Assistant */}
      <LiveAssistant />

      {/* Popup Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={closeModal}
          ></div>
          <div className="relative w-full max-w-lg animate-in zoom-in duration-300">
            <button 
              onClick={closeModal}
              className="absolute -top-12 right-0 md:-right-12 text-white hover:text-orange-500 transition-colors bg-white/10 p-2 rounded-full"
            >
              <X size={32} />
            </button>
            <LeadForm />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
