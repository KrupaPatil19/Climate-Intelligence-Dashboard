import React from 'react';
import { Cpu, ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import type { PredictionResult } from '../../types/climate';

interface ModelMetricsCardProps {
  prediction: PredictionResult;
}

export const ModelMetricsCard: React.FC<ModelMetricsCardProps> = ({ prediction }) => {
  const { modelMetrics, targetMetric } = prediction;
  const unit = targetMetric === 'temperature' ? '°C' : 'mm';

  return (
    <div className="glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              ML Model Validation & Accuracy
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {modelMetrics.modelType}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono">
          <Info className="w-3 h-3 text-cyan-400" />
          <span>Demo ML Engine</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Mean Abs Error (MAE)</span>
          <span className="text-xl font-bold text-cyan-300 mt-1">
            {modelMetrics.mae} {unit}
          </span>
          <span className="text-[9px] text-slate-400 mt-0.5">Validation Holdout</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Root Mean Sq (RMSE)</span>
          <span className="text-xl font-bold text-teal-300 mt-1">
            {modelMetrics.rmse} {unit}
          </span>
          <span className="text-[9px] text-slate-400 mt-0.5">Residual Variance</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Coefficient of Det. (R²)</span>
          <span className="text-xl font-bold text-emerald-300 mt-1">
            {modelMetrics.r2}
          </span>
          <span className="text-[9px] text-emerald-400 mt-0.5 flex items-center gap-1">
            <CheckCircle2 className="w-2.5 h-2.5" /> High Fit
          </span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 text-[11px] text-slate-400 flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-slate-200">ML Engine Architecture: </strong>
          Predictions are computed via historical seasonal decomposition and autoregressive feature lag weighting ({modelMetrics.trainingWindow}). This service abstraction is ready for direct drop-in integration with FastAPI / PyTorch models.
        </p>
      </div>
    </div>
  );
};
