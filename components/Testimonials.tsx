
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    title: "The quality of their workmanship is outstanding.",
    text: "I couldn’t be happier with the work done by Prestige. From the first point of contact to the finished job, the team was professional, reliable, and very knowledgeable. They paid great attention to detail throughout the project and my property looks amazing.",
    author: "Libby C."
  },
  {
    title: "A beautifully lime mortar pointed house.",
    text: "Prestige were amazing from beginning to end! Communication was really clear, and they made sure that I knew where everything was up to. They tidied everything up afterwards, and now I am left with a beautifully lime mortar pointed house! Absolutely recommend.",
    author: "Sian P."
  },
  {
    title: "Absolute breath of fresh air.",
    text: "Top job on the gable end pointing. Communication excellent and place left tidy. They came back to clean moss off the roof and clean all UPVC down too. An absolute breath of fresh air from the jokers out there. Much appreciated lads.",
    author: "Matthew B."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#0e2f1b] mb-4 block">Client Perspectives</span>
          <h2 className="text-5xl md:text-6xl font-bold serif text-white">Trust & Excellence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="group bg-[#0e2f1b]/5 p-10 rounded-2xl border border-white/10 hover:border-[#0e2f1b]/40 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      size={14} 
                      strokeWidth={2}
                      className="fill-[#0e2f1b] text-[#0e2f1b]" 
                    />
                  ))}
                </div>
                <h3 className="text-2xl font-bold serif text-white mb-6 leading-tight group-hover:text-[#0e2f1b] transition-colors">
                  "{t.title}"
                </h3>
                <p className="text-white/60 text-sm font-light leading-relaxed mb-8">
                  {t.text}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-8 h-[1px] bg-[#0e2f1b]" />
                <span className="text-sm font-bold serif tracking-widest text-white uppercase italic">{t.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
