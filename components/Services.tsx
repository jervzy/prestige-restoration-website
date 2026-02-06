
import React from 'react';
import { SERVICES } from '../constants';
import { ChevronRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#0e2f1b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-white/60 mb-4 block">What We Offer</span>
          <h2 className="text-5xl md:text-6xl font-bold text-white serif">Our Masterpiece Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative bg-[#111111] overflow-hidden rounded-xl h-[450px] transition-transform duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 space-y-4">
                <h3 className="text-3xl font-bold serif text-white leading-tight">{service.title}</h3>
                <p className="text-white/60 text-sm font-light line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {service.description}
                </p>
                <div className="pt-4">
                  <button className="flex items-center gap-2 text-white text-xs font-bold tracking-widest uppercase group/btn">
                    Learn More 
                    <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
