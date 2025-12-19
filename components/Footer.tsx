
import React from 'react';
import { COMPANY_NAME, ADDRESS, PHONE, EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[130px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          <div className="space-y-8">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black shadow-xl shadow-indigo-500/40 text-2xl">D</div>
              <span className="text-3xl font-black tracking-tighter">{COMPANY_NAME}</span>
            </div>
            <p className="text-lg leading-relaxed font-semibold text-slate-300 italic">
              "Empowering visionary brands through cutting-edge, AI-fueled marketing strategies. From the heart of West Delhi, we build global legacies."
            </p>
            <div className="flex space-x-5">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all hover:scale-110 border border-white/10 group">
                <i className="fa-brands fa-facebook-f text-xl transition-transform group-hover:rotate-12"></i>
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-600 hover:text-white transition-all hover:scale-110 border border-white/10 group">
                <i className="fa-brands fa-instagram text-xl transition-transform group-hover:rotate-12"></i>
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all hover:scale-110 border border-white/10 group">
                <i className="fa-brands fa-linkedin-in text-xl transition-transform group-hover:rotate-12"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-xl uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-5 text-base font-bold">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-indigo-400 transition-colors flex items-center space-x-3 group">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full group-hover:scale-150 transition-transform"></span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-xl uppercase tracking-widest">Solutions</h4>
            <ul className="space-y-5 text-base font-bold">
              <li><a href="#services" className="hover:text-indigo-400 transition-all flex items-center space-x-3"><span>SEO Optimization</span></a></li>
              <li><a href="#services" className="hover:text-indigo-400 transition-all flex items-center space-x-3"><span>Meta & Google Ads</span></a></li>
              <li><a href="#services" className="hover:text-indigo-400 transition-all flex items-center space-x-3"><span>Social Media Growth</span></a></li>
              <li><a href="#services" className="hover:text-indigo-400 transition-all flex items-center space-x-3"><span>UI/UX & Web Dev</span></a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-xl uppercase tracking-widest">Contact</h4>
            <ul className="space-y-6 text-sm font-bold">
              <li className="flex items-start space-x-5 group">
                <div className="w-12 h-12 min-w-[3rem] bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all border border-white/10">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <span className="flex-1 leading-relaxed mt-1">{ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-5 group">
                <div className="w-12 h-12 min-w-[3rem] bg-white/5 rounded-2xl flex items-center justify-center text-green-400 group-hover:bg-green-600 group-hover:text-white transition-all border border-white/10">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <span className="text-lg">{PHONE}</span>
              </li>
              <li className="flex items-center space-x-5 group">
                <div className="w-12 h-12 min-w-[3rem] bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all border border-white/10">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <span className="truncate">{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs font-black uppercase tracking-[0.2em] text-slate-600">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. Digital Excellence Crafted in Delhi.</p>
          <div className="flex space-x-10 mt-8 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
