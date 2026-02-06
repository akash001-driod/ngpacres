
import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
  onCtaClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onCtaClick }) => {
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-orange-600 p-1.5 rounded-lg">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <span className={`font-bold text-xl md:text-2xl tracking-tight ${
            scrolled ? 'text-slate-900' : 'text-white md:text-white text-slate-900'
          }`}>
            South Nagpur <span className="text-orange-600">Plots</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#mega-projects" className={`font-medium transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-100'} hover:text-orange-500`}>Investments</a>
          <a href="#location" className={`font-medium transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-100'} hover:text-orange-500`}>Growth Map</a>
          <button 
            onClick={onCtaClick}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            Get Pricing
          </button>
        </div>

        <div className="md:hidden">
           <button 
            onClick={onCtaClick}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg"
          >
            Inquiry
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
