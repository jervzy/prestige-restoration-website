
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../constants';

interface HeroProps {
  onOpenQuote: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Luxury Property Restored" 
          className="w-full h-full object-cover scale-105 animate-[kenburns_30s_linear_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6 animate-in slide-in-from-left duration-700">
            <div className="h-[1px] w-12 bg-[#0e2f1b]" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#0e2f1b]">Manchester's Premier Experts</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold leading-[1.1] mb-8 uppercase tracking-tight text-white serif italic animate-in slide-in-from-bottom duration-1000">
            Quality <span className="block italic text-[#0e2f1b] not-italic">Restored.</span>
            Prestige Delivered.
          </h1>

          <p className="text-lg md:text-xl text-white/80 font-light max-w-xl mb-12 leading-relaxed animate-in slide-in-from-bottom duration-1000 delay-200">
            Manchester’s premier experts in property restoration. We bring excellence to every brick, stone, and driveway.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-1000 delay-300">
            <button 
              onClick={onOpenQuote}
              className="bg-[#0e2f1b] hover:bg-white hover:text-[#0e2f1b] text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-3 group"
            >
              Get a Free Quote
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#services" className="border border-white/20 backdrop-blur-sm hover:bg-white hover:text-[#111111] text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 text-center">
              Explore Services
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
