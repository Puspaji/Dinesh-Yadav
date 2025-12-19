
import React, { useState, useEffect } from 'react';
import { getMarketingAdvice } from '../services/geminiService';

const LOADING_STATUSES = [
  "Initializing Neural Engine...",
  "Retrieving Delhi Market Grounding Data...",
  "Analyzing Competitor Ad Spend Patterns...",
  "Cross-referencing West Delhi Search Trends...",
  "Synthesizing 3-Step Growth Roadmap...",
  "Finalizing Strategic Implementation Nodes..."
];

const AIStrategyTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setStatusIndex((prev) => (prev + 1) % LOADING_STATUSES.length);
      }, 1800);
    } else {
      setStatusIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleConsult = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    
    const prompt = `Business: ${input}. Location: Delhi. Requirement: Analyze current 2024-2025 market trends in Delhi for this niche and provide a 3-step growth strategy. Be specific about local areas like Uttam Nagar or Dwarka if relevant.`;
    const response = await getMarketingAdvice(prompt);
    setResult(response);
    setLoading(false);
  };

  return (
    <section id="ai-strategy" className="py-32 relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-500">
      {/* Decorative Dynamic Backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:invert pointer-events-none"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.06)] overflow-hidden border border-slate-100 dark:border-slate-800 transition-all hover:shadow-[0_60px_120px_rgba(79,70,229,0.1)]">
          <div className="bg-slate-950 p-12 text-white relative overflow-hidden">
            {/* Animated Grid lines in header */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center space-x-3 bg-indigo-500/20 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6 backdrop-blur-xl border border-indigo-400/30">
                <i className="fa-solid fa-microchip text-indigo-400 animate-pulse"></i>
                <span>Deep Learning Market Engine</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter italic">
                Strategy <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">Generator</span>
              </h3>
              <p className="text-slate-400 dark:text-slate-300 max-w-lg mx-auto font-medium transition-colors">
                Our AI analyzes real-time West Delhi market shifts to architect your brand's growth path.
              </p>
            </div>
          </div>
          
          <div className="p-12 space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-indigo-900 dark:text-indigo-400 uppercase tracking-[0.4em] block pl-1">Your Business Concept</label>
              <div className="flex flex-col md:flex-row gap-5">
                <div className="relative flex-1 group">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., Luxury Boutique in Uttam Nagar..."
                    className="w-full px-8 py-5 rounded-[2rem] bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-700 focus:text-slate-900 dark:focus:text-white outline-none transition-all text-slate-700 dark:text-slate-200 font-bold placeholder:text-slate-400 dark:placeholder:text-slate-500 group-hover:shadow-lg"
                  />
                  <div className="absolute inset-0 rounded-[2rem] border-2 border-indigo-500/0 group-focus-within:border-indigo-500/20 group-focus-within:scale-[1.02] transition-all pointer-events-none"></div>
                </div>
                <button 
                  onClick={handleConsult}
                  disabled={loading}
                  className="px-12 py-5 bg-indigo-600 text-white font-black rounded-[2rem] hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center space-x-4 shadow-xl shadow-indigo-200 hover:-translate-y-1 active:scale-95"
                >
                  {loading ? (
                    <div className="flex items-center space-x-3">
                      <i className="fa-solid fa-circle-notch animate-spin text-xl"></i>
                      <span>PROCESSING...</span>
                    </div>
                  ) : (
                    <>
                      <i className="fa-solid fa-wand-magic-sparkles"></i>
                      <span>GENERATE NOW</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {loading && (
              <div className="py-16 flex flex-col items-center justify-center relative overflow-hidden rounded-[3rem] bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 animate-fade-in transition-colors">
                {/* Advanced Visual Loader */}
                <div className="relative w-40 h-40 mb-8">
                  {/* Rotating Rings */}
                  <div className="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/50 rounded-full"></div>
                  <div className="absolute inset-0 border-t-4 border-indigo-600 rounded-full animate-[spin_3s_linear_infinite]"></div>
                  <div className="absolute inset-4 border-2 border-cyan-100 dark:border-cyan-900/50 rounded-full"></div>
                  <div className="absolute inset-4 border-b-2 border-cyan-400 rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
                  
                  {/* Central Pulsing Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-3xl shadow-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-pulse transition-colors">
                      <i className="fa-solid fa-brain text-3xl"></i>
                    </div>
                  </div>

                  {/* Scanning Beam */}
                  <div className="absolute top-1/2 left-[-20%] w-[140%] h-1 bg-indigo-500/20 blur-md animate-[beam_2.5s_ease-in-out_infinite]"></div>
                </div>

                <div className="text-center space-y-3 z-10">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    </div>
                    <p className="text-sm font-black text-indigo-900 dark:text-indigo-300 uppercase tracking-widest min-w-[280px]">
                      {LOADING_STATUSES[statusIndex]}
                    </p>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">Neural Studio v4.0 • Processing Search Grounding</p>
                </div>

                {/* Background Grid for the loader box */}
                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </div>
            )}

            {result && (
              <div className="mt-8 p-10 bg-indigo-50/50 dark:bg-slate-800/50 rounded-[3rem] border border-indigo-100/50 dark:border-indigo-900/30 animate-fade-in relative overflow-hidden transition-colors">
                {/* Subtle scanning line effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent animate-[scan_3s_infinite]"></div>
                
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/50">
                    <i className="fa-solid fa-file-invoice text-xl"></i>
                  </div>
                  <div>
                    <span className="font-black text-indigo-950 dark:text-indigo-300 uppercase tracking-[0.2em] text-xs">Intelligence Report</span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Target Area: New Delhi</p>
                  </div>
                </div>

                <div className="prose prose-indigo dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-bold text-lg transition-colors">
                  {result.text}
                </div>
                
                {result.sources.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-indigo-100/50 dark:border-indigo-900/30">
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-4">Verified Data Points:</p>
                    <div className="flex flex-wrap gap-3">
                      {result.sources.map((chunk, i) => chunk.web && (
                        <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2.5 rounded-xl text-indigo-600 dark:text-indigo-400 font-black hover:border-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all shadow-sm flex items-center space-x-2">
                          <i className="fa-solid fa-link"></i>
                          <span className="truncate max-w-[150px]">{chunk.web.title || 'Market Source'}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-12 text-center">
                  <a href="#contact" className="inline-flex items-center space-x-4 px-12 py-5 bg-slate-950 dark:bg-indigo-600 text-white font-black rounded-2xl hover:bg-black dark:hover:bg-indigo-700 transition-all shadow-2xl hover:scale-105">
                    <span>EXECUTE STRATEGY</span>
                    <i className="fa-solid fa-rocket text-indigo-400 dark:text-white"></i>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes beam {
          0% { transform: translateY(-80px) scaleX(0.5); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(80px) scaleX(1); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default AIStrategyTool;
