
import React from 'react';
import { X, Send } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-[#111111]/90 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-[#0e2f1b] w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold serif text-white mb-2">Request Your Quote</h2>
            <p className="text-white/60 text-sm font-light uppercase tracking-widest">Prestige Quality Guaranteed</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Request sent! We will contact you shortly.'); onClose(); }}>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-[#111111]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0e2f1b] transition-colors"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full bg-[#111111]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0e2f1b] transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">Service Required</label>
              <select className="w-full bg-[#111111]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0e2f1b] transition-colors appearance-none">
                <option>Pointing & Repointing</option>
                <option>Block Paving Driveways</option>
                <option>Resin Bound Driveways</option>
                <option>Heritage Restoration</option>
                <option>Exterior Cleaning</option>
                <option>Expert Plastering</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">Project Details</label>
              <textarea 
                className="w-full bg-[#111111]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#0e2f1b] transition-colors h-32"
                placeholder="Tell us about your property..."
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-white text-[#0e2f1b] py-4 rounded-lg font-bold tracking-widest uppercase hover:bg-[#111111] hover:text-white transition-all duration-300 flex items-center justify-center gap-3 mt-6"
            >
              Send Request
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;
