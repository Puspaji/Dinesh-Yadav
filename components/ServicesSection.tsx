
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-500">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:invert"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-indigo-600 dark:text-indigo-400 font-bold tracking-widest uppercase text-sm">Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">Comprehensive Marketing Services</h3>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">
            We provide a full suite of digital marketing services to help your brand stand out in the crowded Delhi marketplace and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-10 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col h-full relative overflow-hidden"
              onClick={() => setSelectedService(service)}
            >
              {/* Subtle Gradient Background on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 service-card-gradient pointer-events-none"></div>
              
              <div className={`relative z-10 w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center text-white mb-8 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-xl shadow-indigo-200 dark:shadow-indigo-900/40`}>
                <i className={`${service.icon} text-3xl animate-float group-hover:animate-none`}></i>
              </div>
              <h4 className="relative z-10 text-2xl font-black text-gray-900 dark:text-white mb-4 transition-colors">{service.title}</h4>
              <p className="relative z-10 text-gray-600 dark:text-slate-400 leading-relaxed mb-8 flex-grow font-medium">
                {service.description}
              </p>
              <button 
                className="relative z-10 text-indigo-600 dark:text-indigo-400 font-black uppercase text-xs tracking-widest inline-flex items-center space-x-3 transition-all duration-300 group-hover:translate-x-2"
              >
                <span>Discover More</span>
                <i className="fa-solid fa-arrow-right-long transition-transform group-hover:translate-x-1"></i>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fade-in">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" 
            onClick={() => setSelectedService(null)}
          ></div>
          
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-slate-800">
            {/* Left Content Side */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-8 custom-scrollbar">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${selectedService.color} rounded-xl flex items-center justify-center text-white shadow-xl`}>
                    <i className={`${selectedService.icon} text-xl`}></i>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white">{selectedService.title}</h2>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="md:hidden w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                  {selectedService.longDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Key Benefits</h3>
                  <ul className="space-y-3">
                    {selectedService.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 font-semibold">
                        <i className="fa-solid fa-circle-check text-indigo-500"></i>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Execution Process</h3>
                  <div className="space-y-4">
                    {selectedService.process.map((step, i) => (
                      <div key={i} className="flex space-x-4">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-xs shrink-0">
                          {i + 1}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white leading-none mb-1">{step.step}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{step.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-900 dark:bg-slate-950 rounded-3xl text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="fa-solid fa-trophy text-yellow-400"></i>
                  <h3 className="text-sm font-black uppercase tracking-widest">Case Study Highlight</h3>
                </div>
                <p className="font-bold text-lg mb-2">{selectedService.caseStudy.title}</p>
                <p className="text-slate-400 font-medium text-sm">{selectedService.caseStudy.result}</p>
              </div>
            </div>

            {/* Right Action Side */}
            <div className="w-full md:w-[350px] bg-indigo-50 dark:bg-slate-800/50 p-8 md:p-12 flex flex-col justify-between border-t md:border-t-0 md:border-l border-indigo-100 dark:border-slate-800">
              <div className="space-y-6">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Ready to start?</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">
                  Join hundreds of successful businesses in Delhi who chose {selectedService.title} with Digital Dinesh.
                </p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 text-sm font-bold">
                    <i className="fa-solid fa-headset text-indigo-600"></i>
                    <span>24/7 Priority Support</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 text-sm font-bold">
                    <i className="fa-solid fa-bolt-lightning text-indigo-600"></i>
                    <span>Fast Turnaround Time</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8 md:pt-0">
                <a 
                  href="#contact" 
                  onClick={() => setSelectedService(null)}
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center space-x-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
                >
                  <i className="fa-solid fa-calendar-check"></i>
                  <span>BOOK CONSULTATION</span>
                </a>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="hidden md:flex w-full py-4 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl font-black items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                  CLOSE PANEL
                </button>
              </div>
            </div>

            {/* Close Button Desktop */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-8 right-8 hidden md:flex w-12 h-12 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-2xl items-center justify-center transition-all shadow-sm backdrop-blur-md"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesSection;
