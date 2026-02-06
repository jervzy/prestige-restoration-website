
import React from 'react';
import { IMAGES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src={IMAGES.about} 
                alt="Restored Manor House" 
                className="w-full h-auto rounded shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#0e2f1b] -z-10 rounded opacity-50" />
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#0e2f1b]">Heritage & Craftsmanship</span>
              <h2 className="text-5xl md:text-6xl font-bold serif leading-tight">Restoring Pride in Your Property.</h2>
            </div>
            
            <p className="text-lg text-white/70 leading-relaxed font-light">
              With over 10 years of experience, we combine traditional craftsmanship with modern techniques to revitalize Manchester's historic properties and create stunning new landscapes.
            </p>
            
            <p className="text-lg text-white/70 leading-relaxed font-light">
              Our dedication to detail ensures that every brick pointed, every stone laid, and every surface rendered meets the highest standards of prestige and durability.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <span className="block text-4xl font-bold serif text-[#0e2f1b]">10+</span>
                <span className="text-xs uppercase tracking-widest text-white/50">Years Experience</span>
              </div>
              <div>
                <span className="block text-4xl font-bold serif text-[#0e2f1b]">500+</span>
                <span className="text-xs uppercase tracking-widest text-white/50">Projects Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
