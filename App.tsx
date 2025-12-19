
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import AIStrategyTool from './components/AIStrategyTool';
import BrandVisualizer from './components/BrandVisualizer';
import ContactSection from './components/ContactSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import { PHONE, SOCIAL_LINKS, COMPANY_NAME } from './constants';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Apply theme class to root element
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDarkMode]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen relative selection:bg-indigo-600 selection:text-white bg-white dark:bg-slate-950 transition-colors duration-500">
      {/* Universal Background Accents */}
      <div className="blob top-[5%] left-[-15%] opacity-30 dark:opacity-10 animate-pulse"></div>
      <div className="blob bottom-[15%] right-[-15%] opacity-20 dark:opacity-5 bg-blue-500 blur-[150px]"></div>
      <div className="blob top-[40%] left-[30%] opacity-15 dark:opacity-5 bg-purple-500 scale-150"></div>

      <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      
      <main className="relative z-10">
        <Hero />
        
        <section id="about" className="py-32 relative overflow-hidden bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="text-indigo-600 dark:text-indigo-400 font-black tracking-[0.5em] uppercase text-xs border-l-4 border-indigo-600 pl-6">OUR AGENCY PHILOSOPHY</h2>
                  <h3 className="text-5xl md:text-7xl font-black leading-tight text-slate-900 dark:text-white tracking-tighter transition-colors">
                    Marketing Mastery in the Heart of <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-500">Delhi</span>
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-2xl leading-relaxed font-bold italic opacity-90 border-l-8 border-indigo-100 dark:border-indigo-900/50 pl-8 py-4 transition-colors">
                    "Located in Vipin Garden, Uttam Nagar, {COMPANY_NAME} is where West Delhi's relentless hustle meets cutting-edge global technology."
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="p-12 bg-white/70 dark:bg-slate-900/50 backdrop-blur-2xl rounded-[3rem] border-2 border-white dark:border-slate-800 shadow-2xl hover:shadow-indigo-200 dark:hover:shadow-indigo-900/20 transition-all group cursor-default">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-200">
                      <i className="fa-solid fa-rocket text-2xl"></i>
                    </div>
                    <p className="text-6xl font-black text-slate-900 dark:text-white mb-2 group-hover:scale-110 transition-transform origin-left tracking-tighter">500+</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-black uppercase tracking-widest">Global Brands Scaled</p>
                  </div>
                  <div className="p-12 bg-white/70 dark:bg-slate-900/50 backdrop-blur-2xl rounded-[3rem] border-2 border-white dark:border-slate-800 shadow-2xl hover:shadow-cyan-100 dark:hover:shadow-cyan-900/20 transition-all group cursor-default">
                    <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-cyan-200">
                      <i className="fa-solid fa-star-half-stroke text-2xl"></i>
                    </div>
                    <p className="text-6xl font-black text-slate-900 dark:text-white mb-2 group-hover:scale-110 transition-transform origin-left tracking-tighter">10+</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-black uppercase tracking-widest">Industry Awards Won</p>
                  </div>
                </div>

                <div className="pt-8">
                  <a href="#contact" className="group inline-flex items-center space-x-8 bg-slate-950 dark:bg-indigo-600 hover:bg-black dark:hover:bg-indigo-700 text-white px-12 py-6 rounded-[2.5rem] font-black transition-all shadow-3xl hover:-translate-y-2">
                    <span className="text-xl tracking-tight uppercase">Scale Your Business Today</span>
                    <i className="fa-solid fa-arrow-right-long group-hover:translate-x-4 transition-transform text-indigo-400 dark:text-white text-2xl"></i>
                  </a>
                </div>
              </div>

              <div className="relative group perspective-1000">
                <div className="absolute -inset-16 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse"></div>
                
                {/* Visual Watermark Image */}
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="Delhi Business Center" 
                  className="absolute -top-16 -right-16 w-64 h-64 object-cover rounded-[3rem] opacity-30 dark:opacity-10 rotate-12 z-0 border-4 border-white dark:border-slate-800 shadow-2xl"
                />

                <div className="relative z-10 transform-gpu transition-all duration-1000 group-hover:rotate-y-6">
                  <img 
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200" 
                    alt="Digital Dinesh Agency Team" 
                    className="rounded-[4rem] shadow-[0_60px_120px_rgba(0,0,0,0.15)] border-[12px] border-white dark:border-slate-800 object-cover aspect-[4/5] grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  
                  {/* Since Badge - Fixed Year */}
                  <div className="absolute -bottom-12 -right-12 bg-indigo-600 text-white p-10 rounded-[3rem] shadow-3xl border-[8px] border-white dark:border-slate-800 group-hover:scale-110 transition-transform z-20 flex flex-col items-center justify-center">
                    <p className="text-sm font-black uppercase tracking-widest opacity-80">Serving Since</p>
                    <p className="text-5xl font-black tracking-tighter italic">2015</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection />
        <Testimonials />
        <BrandVisualizer />
        <AIStrategyTool />
        <ContactSection />
      </main>

      <Footer />
      
      <AIChatbot />

      {/* Floating Global Actions */}
      <div className="fixed bottom-10 left-10 z-40 flex flex-col space-y-6">
        <a 
          href={`https://wa.me/${PHONE.replace(/[^0-9]/g, '')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-green-500 text-white w-20 h-20 rounded-3xl flex items-center justify-center shadow-[0_15px_40px_rgba(34,197,94,0.4)] hover:bg-green-600 transition-all hover:scale-110 group hover:-rotate-6"
        >
          <span className="absolute left-24 bg-slate-900 text-white text-xs font-black py-3 px-6 rounded-2xl shadow-3xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all translate-x-6 group-hover:translate-x-0 whitespace-nowrap">
            WHATSAPP US 🟢
          </span>
          <i className="fa-brands fa-whatsapp text-5xl"></i>
        </a>

        <a 
          href={SOCIAL_LINKS.instagram} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-gradient-to-tr from-yellow-400 via-pink-600 to-purple-600 text-white w-20 h-20 rounded-3xl flex items-center justify-center shadow-[0_15px_40px_rgba(219,39,119,0.4)] hover:scale-110 transition-all group hover:rotate-6"
        >
          <span className="absolute left-24 bg-slate-900 text-white text-xs font-black py-3 px-6 rounded-2xl shadow-3xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all translate-x-6 group-hover:translate-x-0 whitespace-nowrap">
            INSTAGRAM 📸
          </span>
          <i className="fa-brands fa-instagram text-5xl"></i>
        </a>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-10 right-10 z-50 w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:bg-indigo-700 hover:-translate-y-2 active:scale-90 ${showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <i className="fa-solid fa-arrow-up text-xl"></i>
      </button>
    </div>
  );
};

export default App;
