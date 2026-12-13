import React from 'react';
import { X, HelpCircle, ShieldCheck, MapPin, Sparkles, Sliders } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';

export const HelpModal: React.FC = () => {
  const { isHelpOpen, setIsHelpOpen } = useClimate();

  if (!isHelpOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-2xl flex flex-col gap-5">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 sticky top-0 bg-[#071d28]/95 backdrop-blur-md -mx-6 -mt-6 p-6 rounded-t-3xl z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Climate AI Intelligence Guide</h3>
              <p className="text-xs text-slate-400">Scientific methodology and platform overview</p>
            </div>
          </div>

          <button
            onClick={() => setIsHelpOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 text-xs text-slate-300 leading-relaxed">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>1. Supported Indian Microclimates</span>
            </div>
            <p>
              Climate AI analyzes exact meteorological observations across 5 key metropolitan ecological zones in India:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono text-[11px]">
              <li><strong>Mumbai (Maharashtra):</strong> Maritime tropical monsoon with Arabian Sea humidity buffer.</li>
              <li><strong>Delhi (NCT):</strong> Continental thermal extreme with severe winter stagnation.</li>
              <li><strong>Bengaluru (Karnataka):</strong> Elevated Deccan plateau temperate bioclimatic balance.</li>
              <li><strong>Chennai (Tamil Nadu):</strong> Coromandel coastal plain with retreating Northeast monsoon.</li>
              <li><strong>Kolkata (West Bengal):</strong> Gangetic deltaic high-moisture zone.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>2. Machine Learning Forecasting Methodology</span>
            </div>
            <p>
              The AI Prediction Engine utilizes seasonal decomposition, lag-vector feature engineering, and probabilistic uncertainty modeling (95% confidence bounds) over 3+ years of continuous historical data.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>3. What-If Scenario Stress Testing</span>
            </div>
            <p>
              The Scenario Lab models microclimatic sensitivities based on empirical atmospheric physics (e.g. Clausius-Clapeyron vapor pressure coupling, wind scavenging dilution, and heat stress indexes).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-cyan-300 block mb-1">Scientific Integrity Principles</span>
              <p className="text-slate-300 text-[11px]">
                This application explicitly separates <strong>Historical Data</strong> (actual station logs), <strong>ML Prediction</strong> (modeled statistical horizons), and <strong>What-If Simulation</strong> (microclimate scenario perturbations).
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            onClick={() => setIsHelpOpen(false)}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
