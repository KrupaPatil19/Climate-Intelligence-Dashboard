import React from 'react';
import { X, SlidersHorizontal, Eye, Sparkles, Database, Check } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';

export const SettingsModal: React.FC = () => {
  const {
    isSettingsOpen,
    setIsSettingsOpen,
    atmosphereIntensity,
    setAtmosphereIntensity,
  } = useClimate();

  if (!isSettingsOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-2xl flex flex-col gap-5">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">System Settings</h3>
              <p className="text-xs text-slate-400">Configure visual atmosphere & intelligence engine</p>
            </div>
          </div>

          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>Atmospheric Glow Intensity</span>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-300">
                {Math.round(atmosphereIntensity * 100)}%
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Controls the luminous atmospheric background shader gradients.
            </p>
            <input
              type="range"
              min="0.2"
              max="1.0"
              step="0.05"
              value={atmosphereIntensity}
              onChange={(e) => setAtmosphereIntensity(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer mt-1"
            />
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Predictive ML Pipeline Backend</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-cyan-300">Ensemble ML Engine</div>
                  <div className="text-[10px] text-slate-400">ARIMA + XGBoost</div>
                </div>
                <Check className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs opacity-60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-300">FastAPI Remote Bridge</div>
                  <div className="text-[10px] text-slate-400">Cloud Endpoint (Optional)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Database className="w-4 h-4 text-sky-400" />
              <div>
                <div>Meteorological Unit Standard</div>
                <div className="text-[10px] text-slate-400 font-normal">Metric Standard (°C, mm, km/h, hPa)</div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold">
              SI Metric
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
