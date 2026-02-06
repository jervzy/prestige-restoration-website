
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { IMAGES } from '../constants';

interface NavbarProps {
  onOpenQuote: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#111111]/95 py-3 backdrop-blur-md shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={IMAGES.logo} alt="Prestige Restoration Logo" className="h-10 w-10 object-contain rounded" />
          <span className="text-xl font-bold tracking-widest text-white serif uppercase hidden sm:block">
            Prestige <span className="text-[#0e2f1b]">Restoration</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          <a href="#about" className="text-xs font-bold tracking-[0.2em] uppercase hover:text-[#0e2f1b] transition-colors">About</a>
          <a href="#services" className="text-xs font-bold tracking-[0.2em] uppercase hover:text-[#0e2f1b] transition-colors">Services</a>
          <a href="#transformations" className="text-xs font-bold tracking-[0.2em] uppercase hover:text-[#0e2f1b] transition-colors">Portfolio</a>
          <button 
            onClick={onOpenQuote}
            className="flex items-center gap-2 bg-[#0e2f1b] px-6 py-2 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-[#0e2f1b] transition-all duration-300 shadow-lg"
          >
            <Phone size={12} />
            Free Quote
          </button>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-[#111111] transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-screen py-8 border-t border-white/10' : 'max-h-0'}`}>
        <div className="flex flex-col items-center gap-6 px-6 text-center">
          <a onClick={() => setIsMenuOpen(false)} href="#about" className="text-sm font-bold tracking-widest uppercase">About Us</a>
          <a onClick={() => setIsMenuOpen(false)} href="#services" className="text-sm font-bold tracking-widest uppercase">Our Services</a>
          <a onClick={() => setIsMenuOpen(false)} href="#transformations" className="text-sm font-bold tracking-widest uppercase">Transformations</a>
          <button 
            onClick={() => { setIsMenuOpen(false); onOpenQuote(); }}
            className="flex items-center gap-2 bg-[#0e2f1b] w-full justify-center py-4 rounded-lg text-sm font-bold tracking-widest uppercase"
          >
            <Phone size={16} />
            Get A Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
