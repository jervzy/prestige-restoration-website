
import React, { useState } from 'react';
import { TRANSFORMATIONS } from '../constants';

const Transformations: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e 
      ? e.touches[0].clientX - container.left 
      : (e as React.MouseEvent).clientX - container.left;
    const position = Math.max(0, Math.min(100, (x / container.width) * 100));
    setSliderPos(position);
  };

  return (
    <section id="transformations" className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#0e2f1b] mb-4 block">Visual Evidence</span>
          <h2 className="text-5xl md:text-6xl font-bold serif">Transformational Results.</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {TRANSFORMATIONS.map((item) => (
            <div key={item.id} className="space-y-6">
              <div 
                className="relative h-[500px] w-full overflow-hidden rounded-2xl cursor-ew-resize select-none border border-white/10 shadow-2xl"
                onMouseMove={handleMove}
                onTouchMove={handleMove}
              >
                {/* After Image (Full width background) */}
                <div className="absolute inset-0">
                  <img 
                    src={item.after} 
                    alt="After Restoration" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-8 right-8 bg-[#0e2f1b] px-4 py-2 rounded text-xs font-bold tracking-widest uppercase text-white shadow-xl">
                    After
                  </div>
                </div>

                {/* Before Image (Clipped) */}
                <div 
                  className="absolute inset-0 z-10"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img 
                    src={item.before} 
                    alt="Before Restoration" 
                    className="w-full h-full object-cover grayscale brightness-50"
                  />
                  <div className="absolute bottom-8 left-8 bg-[#111111] px-4 py-2 rounded text-xs font-bold tracking-widest uppercase text-white shadow-xl border border-white/20">
                    Before
                  </div>
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute inset-y-0 z-20 w-1 bg-[#0e2f1b] shadow-[0_0_15px_rgba(14,47,27,0.5)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-[#0e2f1b]">
                    <div className="flex gap-1 text-[#0e2f1b]">
                      <div className="w-[2px] h-4 bg-current" />
                      <div className="w-[2px] h-4 bg-current" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-center text-white/50 text-sm italic">Slide to see the difference</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Transformations;
