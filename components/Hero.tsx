
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-500">
      {/* Background Layer with Attractive Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
          alt="Futuristic Tech" 
          className="w-full h-full object-cover opacity-[0.07] dark:opacity-[0.03] scale-110 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white dark:from-slate-950 dark:to-slate-950"></div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[80px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center space-x-3 px-5 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-black tracking-widest uppercase backdrop-blur-sm animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </span>
              <span>Top Rated Delhi Agency</span>
            </div>
            
            <div className="relative group cursor-default">
              {/* Image background directly behind the headline text */}
              <div className="absolute -inset-8 opacity-10 dark:opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none">
                <img 
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600" 
                  alt="Pattern" 
                  className="w-full h-full object-cover rounded-[3rem] rotate-3"
                />
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black leading-[1.05] text-slate-900 dark:text-white tracking-tighter relative transition-colors">
                Elevate Your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600 dark:from-indigo-400 dark:to-cyan-300 bg-[length:200%_auto] hover:bg-[100%_center] transition-all duration-700 ease-in-out cursor-pointer">
                  Digital Presence
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold opacity-90 transition-colors">
              Transform your business with Digital Dinesh. We specialize in high-impact SEO and Social Media growth that delivers real results in New Delhi.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <a href="#contact" className="group px-12 py-6 shimmer-btn text-white font-black rounded-2xl transition-all text-center flex items-center justify-center space-x-4 shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:-translate-y-1 overflow-hidden relative">
                <span className="relative z-10">START YOUR JOURNEY</span>
                <i className="fa-solid fa-arrow-right-long group-hover:translate-x-3 transition-transform text-indigo-400 relative z-10"></i>
              </a>
              <a href="#services" className="px-12 py-6 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-black rounded-2xl hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all text-center shadow-lg hover:shadow-indigo-50 dark:hover:shadow-indigo-900/10 active:scale-95">
                EXPLORE SERVICES
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-8 text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-award text-indigo-500 text-lg"></i>
                <span>Google Certified Partner</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-rocket text-indigo-500 text-lg"></i>
                <span>Fast Scale Growth</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="relative z-10 animate-fade-in-up">
              {/* Stylized background glow */}
              <div className="absolute -inset-10 bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 rounded-[4rem] blur-3xl"></div>
              
              <div className="relative bg-white dark:bg-slate-900 p-4 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border-2 border-indigo-50 dark:border-slate-800 transition-colors">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern Marketing Office" 
                  className="rounded-[3rem] shadow-2xl w-full h-[600px] object-cover dark:brightness-75"
                />
                
                {/* Floating Stats Card */}
                <div className="absolute -bottom-8 -left-12 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-3xl border border-white dark:border-slate-800 z-20 hover:scale-105 transition-transform group">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform">
                      <i className="fa-solid fa-chart-line text-3xl"></i>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest">Client Satisfaction</p>
                      <p className="text-4xl font-black text-slate-900 dark:text-white">99.8%</p>
                    </div>
                  </div>
                </div>

                {/* Floating Rating Badge */}
                <div className="absolute -top-10 -right-10 bg-indigo-600 text-white p-8 rounded-[3rem] shadow-3xl border-8 border-white dark:border-slate-800 z-20 transform -rotate-6 hover:rotate-0 transition-all cursor-default">
                  <div className="flex items-center space-x-2 mb-1">
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <i className="fa-solid fa-star text-yellow-400"></i>
                  </div>
                  <p className="text-2xl font-black italic">5-Star Rated</p>
                  <p className="text-[10px] font-black uppercase tracking-tighter text-indigo-100 opacity-70">Top Delhi Agency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
