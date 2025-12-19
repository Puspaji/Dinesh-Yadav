
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-40 relative overflow-hidden bg-slate-950">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Office" 
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950"></div>
        <div className="absolute inset-0 bg-indigo-900/10 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-24">
          <div className="inline-block px-6 py-2 bg-indigo-600/20 backdrop-blur-md rounded-full border border-indigo-500/30 mb-4">
            <h2 className="text-indigo-400 font-black tracking-[0.5em] uppercase text-[10px]">Client Success Stories</h2>
          </div>
          <h3 className="text-6xl md:text-7xl font-black text-white tracking-tighter italic">
            What Brands <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">Say About Us</span>
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed opacity-80">
            Real results for real businesses. Join the 500+ companies that have scaled with our West Delhi digital expertise.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main Carousel Area */}
          <div className="relative overflow-hidden rounded-[4rem] bg-white/10 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.3)] border border-white/10 p-10 md:p-20 group">
            <div className="absolute top-12 left-12 text-indigo-500/20 scale-[5] select-none pointer-events-none animate-float">
              <i className="fa-solid fa-quote-left"></i>
            </div>

            <div 
              className="flex transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1)" 
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {TESTIMONIALS.map((testimonial, idx) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 flex flex-col items-center text-center space-y-10">
                  <div className={`relative transition-all duration-1000 ${activeIndex === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                    <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-full blur opacity-30 animate-pulse"></div>
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover relative z-10 border-[6px] border-white/20 shadow-2xl"
                    />
                  </div>
                  
                  <div className={`space-y-6 transition-all duration-700 delay-300 ${activeIndex === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <p className="text-2xl md:text-4xl font-black text-white leading-[1.3] italic max-w-3xl mx-auto tracking-tight">
                      "{testimonial.content}"
                    </p>
                    <div className="pt-8">
                      <h4 className="text-2xl font-black text-white tracking-tighter">{testimonial.name}</h4>
                      <div className="flex items-center justify-center space-x-3 mt-2">
                         <span className="w-8 h-[2px] bg-indigo-500"></span>
                         <p className="text-indigo-400 font-black uppercase text-xs tracking-[0.2em]">
                           {testimonial.role} • {testimonial.company}
                         </p>
                         <span className="w-8 h-[2px] bg-indigo-500"></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-12 space-x-4">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-700 ${activeIndex === idx ? 'w-16 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]' : 'w-2 bg-slate-700 hover:bg-slate-500'}`}
                aria-label={`Go to testimonial ${idx + 1}`}
              ></button>
            ))}
          </div>

          {/* Side Nav Arrows */}
          <button 
            onClick={() => setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 md:-translate-x-16 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl flex items-center justify-center text-white/50 hover:text-white hover:scale-110 transition-all border border-white/10 hidden md:flex"
          >
            <i className="fa-solid fa-chevron-left text-xl"></i>
          </button>
          <button 
            onClick={() => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 md:translate-x-16 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl flex items-center justify-center text-white/50 hover:text-white hover:scale-110 transition-all border border-white/10 hidden md:flex"
          >
            <i className="fa-solid fa-chevron-right text-xl"></i>
          </button>
        </div>

        {/* Brand Logos Bar */}
        <div className="mt-32 pt-16 border-t border-white/5">
          <p className="text-center text-slate-500 font-black uppercase tracking-[0.5em] text-[10px] mb-12">Trusted Global Partnerships</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale invert hover:grayscale-0 hover:invert-0 transition-all duration-700 cursor-default">
             <i className="fa-brands fa-google text-4xl"></i>
             <i className="fa-brands fa-amazon text-4xl"></i>
             <i className="fa-brands fa-shopify text-4xl"></i>
             <i className="fa-brands fa-microsoft text-4xl"></i>
             <i className="fa-brands fa-meta text-4xl"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
