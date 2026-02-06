
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { IMAGES } from '../constants';

interface FooterProps {
  onOpenQuote: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenQuote }) => {
  return (
    <footer className="bg-[#0e2f1b] text-white">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold serif mb-12 max-w-2xl mx-auto leading-tight">Ready to restore your property?</h2>
          <button 
            onClick={onOpenQuote}
            className="bg-white text-[#0e2f1b] hover:bg-[#111111] hover:text-white px-12 py-6 text-sm font-bold tracking-widest uppercase transition-all duration-500 rounded-full shadow-2xl scale-100 hover:scale-105 active:scale-95"
          >
            Request a Free Quote
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <img src={IMAGES.logo} alt="Prestige Logo" className="h-10 w-10 object-contain bg-white p-1 rounded" />
              <span className="text-2xl font-bold serif tracking-widest uppercase">Prestige</span>
            </div>
            <p className="text-white/60 text-sm font-light leading-relaxed">
              Serving Manchester and the North West with specialist heritage restoration and landscape architecture since 2014.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#0e2f1b] transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#0e2f1b] transition-all"><Facebook size={18} /></a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Contact</h4>
            <div className="space-y-6">
              <a href="tel:0123456789" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-white/30 mb-1">Office</span>
                  <span className="text-sm font-medium">01234 567 890</span>
                </div>
              </a>
              <a href="mailto:info@prestige.co.uk" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-white/10 transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-white/30 mb-1">Direct</span>
                  <span className="text-sm font-medium">info@prestige.co.uk</span>
                </div>
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Services</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors serif text-lg italic">Property Pointing</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors serif text-lg italic">Driveway Design</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors serif text-lg italic">Heritage Masonry</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors serif text-lg italic">Expert Plastering</a></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Areas Covered</h4>
            <div className="flex items-start gap-4 text-white/60 leading-relaxed">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={18} />
              </div>
              <p className="text-sm font-light">
                Greater Manchester, Stockport,<br />
                Altrincham, Wilmslow,<br />
                and Hale.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-[10px] tracking-[0.3em] uppercase">
          <p>© 2026 Prestige Restoration. Master Craftsmanship.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
