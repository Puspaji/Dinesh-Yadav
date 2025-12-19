
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, COMPANY_NAME, PHONE } from '../constants';

interface NavbarProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl shadow-2xl py-3 border-b border-indigo-50 dark:border-slate-900' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-500/40 group-hover:rotate-12 transition-all duration-500">D</div>
              <div className="absolute -inset-1 bg-indigo-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                {COMPANY_NAME}
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500">Agency</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`font-black text-xs uppercase tracking-[0.2em] transition-all hover:text-indigo-600 relative py-2 ${isScrolled ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-slate-100'}`}
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-indigo-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}

            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-yellow-400 flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-slate-200 dark:border-slate-800"
              aria-label="Toggle Theme"
            >
              <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-lg transition-transform duration-500 ${isDarkMode ? 'rotate-[360deg]' : 'rotate-0'}`}></i>
            </button>

            <a 
              href={`tel:${PHONE}`} 
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black text-xs tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95 flex items-center space-x-2"
            >
              <i className="fa-solid fa-bolt-lightning"></i>
              <span>FREE AUDIT</span>
            </a>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-yellow-400 flex items-center justify-center transition-all border border-slate-200 dark:border-slate-800"
            >
              <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-900 dark:text-white focus:outline-none p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl backdrop-blur-md shadow-sm border border-white/50 dark:border-slate-800"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-3xl shadow-2xl absolute top-full left-0 w-full transition-all duration-500 overflow-hidden ${isMobileMenuOpen ? 'max-h-screen border-t border-indigo-50 dark:border-slate-900' : 'max-h-0'}`}>
        <div className="p-8 space-y-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-6 py-4 text-xl font-black text-slate-900 dark:text-white hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-900 rounded-2xl transition-all"
            >
              {item.label}
            </a>
          ))}
          <a 
            href={`tel:${PHONE}`}
            className="flex items-center justify-center space-x-3 w-full py-5 bg-indigo-600 text-white font-black rounded-2xl mt-6 shadow-2xl"
          >
            <i className="fa-solid fa-phone"></i>
            <span>{PHONE}</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
