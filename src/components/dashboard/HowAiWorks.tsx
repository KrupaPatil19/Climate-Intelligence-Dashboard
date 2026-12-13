import React from 'react';
import { Database, Binary, Cpu, Sparkles, LineChart, ChevronRight } from 'lucide-react';

const STEPS = [
  { icon: Database, label: 'Historical Data', desc: 'Continuous multi-year climate observations' },
  { icon: Binary, label: 'Feature Engineering', desc: 'Lag vectors, dew point, & barometric trends' },
  { icon: Cpu, label: 'ML Model Ensemble', desc: 'LSTM-ARIMA & Probabilistic XGBoost' },
  { icon: Sparkles, label: 'Pattern Detection', desc: 'Monsoon transitions & heatwave signals' },
  { icon: LineChart, label: 'Predictive Horizon', desc: 'Confidence interval bounded forecasts' },
];

export const HowAiWorks: React.FC = () => {
  return (
    <div className="glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-wider text-cyan-300 uppercase">
            AI Intelligence Pipeline
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            How ClimateAI Generates Insights
          </span>
        </div>
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 font-mono">
          Continuous Pipeline
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isLast = idx === STEPS.length - 1;

          return (
            <div
              key={step.label}
              className="relative p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center text-center gap-1.5 group hover:border-cyan-400/30 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                {step.label}
              </div>
              <div className="text-[10px] text-slate-400 leading-tight">
                {step.desc}
              </div>

              {!isLast && (
                <ChevronRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 z-10" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
