
import React, { useState } from 'react';
import { generateMarketingImage } from '../services/geminiService';

const BrandVisualizer: React.FC = () => {
  const [desc, setDesc] = useState('');
  const [img, setImg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!desc.trim()) return;
    setLoading(true);
    const result = await generateMarketingImage(desc);
    setImg(result);
    setLoading(false);
  };

  return (
    <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Visual background atmospheric elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,#4f46e5_0%,transparent_70%)] opacity-30"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,#06b6d4_0%,transparent_70%)] opacity-20"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 text-indigo-400 font-black uppercase tracking-[0.5em] text-[10px] border-l-4 border-indigo-500 pl-6">
                <span>AI Creative Studio</span>
              </div>
              <h3 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter italic">
                Visualize Your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300">Brand's DNA</span>
              </h3>
              <p className="text-slate-400 text-2xl font-bold leading-relaxed opacity-90">
                Experience the power of Digital Dinesh's proprietary AI. Manifest professional brand concepts from your thoughts in seconds.
              </p>
            </div>
            
            <div className="space-y-8 bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 shadow-3xl">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.4em] block">Concept Description</label>
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="e.g. 'A futuristic cafe in Uttam Nagar with neon lights and gold accents'..."
                  className="w-full bg-slate-900/50 border border-white/5 rounded-2xl p-6 focus:ring-2 focus:ring-indigo-500 focus:bg-slate-900 outline-none transition-all h-36 text-lg font-bold placeholder:text-slate-600 backdrop-blur-sm"
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={loading || !desc}
                className="w-full py-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 rounded-2xl font-black text-xl transition-all flex items-center justify-center space-x-4 shadow-[0_20px_50px_rgba(79,70,229,0.4)] group active:scale-95"
              >
                {loading ? (
                   <i className="fa-solid fa-circle-notch animate-spin text-2xl"></i>
                ) : (
                   <i className="fa-solid fa-wand-magic-sparkles group-hover:rotate-12 transition-transform text-2xl"></i>
                )}
                <span>{loading ? 'ANALYZING NEURAL PATHS...' : 'GENERATE MASTERPIECE'}</span>
              </button>
            </div>
          </div>

          <div className="relative aspect-square bg-slate-900/50 rounded-[4rem] overflow-hidden border-[12px] border-white/5 flex items-center justify-center shadow-[0_80px_150px_rgba(0,0,0,0.5)] group">
            {img ? (
              <img src={img} alt="Generated Brand Concept" className="w-full h-full object-cover animate-fade-in group-hover:scale-105 transition-transform duration-1000" />
            ) : (
              <div className="text-center p-12 space-y-8 max-w-sm relative">
                {/* Decorative neural patterns */}
                <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                  <div className="w-96 h-96 border-[1px] border-indigo-500 rounded-full animate-[spin_10s_linear_infinite] border-dashed"></div>
                  <div className="absolute w-64 h-64 border-[1px] border-cyan-500 rounded-full animate-[spin_15s_linear_infinite_reverse] border-dashed"></div>
                </div>

                <div className="relative z-10 space-y-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-[2rem] flex items-center justify-center mx-auto text-white shadow-[0_20px_40px_rgba(79,70,229,0.3)] rotate-12 group-hover:rotate-0 transition-transform duration-500">
                    <i className="fa-solid fa-microchip text-4xl"></i>
                  </div>
                  <div>
                    <h4 className="text-3xl font-black text-white mb-3 tracking-tighter">AI Canvas Ready</h4>
                    <p className="text-slate-500 font-bold leading-relaxed">
                      Enter your brand vision on the left to activate our <span className="text-indigo-400">Neural Imaging Engine</span>.
                    </p>
                  </div>
                  <div className="flex justify-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-center space-y-10">
                <div className="relative">
                  <div className="w-32 h-32 border-[2px] border-indigo-500/20 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-32 h-32 border-[2px] border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fa-solid fa-brain text-4xl text-indigo-400 animate-pulse"></i>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-indigo-300 font-black text-2xl tracking-[0.2em] animate-pulse">MANIFESTING</p>
                  <p className="text-slate-600 text-xs font-black uppercase tracking-[0.4em]">Gemini Vision v3.1 Elite</p>
                </div>
              </div>
            )}

            {/* Corner visual tech accents */}
            <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-indigo-500/30"></div>
            <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-indigo-500/30"></div>
            <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-indigo-500/30"></div>
            <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-indigo-500/30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandVisualizer;
