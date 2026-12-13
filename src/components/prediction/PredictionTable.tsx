import React from 'react';
import type { PredictionResult } from '../../types/climate';

interface PredictionTableProps {
  prediction: PredictionResult;
}

export const PredictionTable: React.FC<PredictionTableProps> = ({ prediction }) => {
  const { forecastData, targetMetric } = prediction;
  const unit = targetMetric === 'temperature' ? '°C' : 'mm';

  return (
    <div className="glass-panel rounded-2xl md:rounded-3xl border border-white/10 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
          Numerical Prediction Horizon Schedule
        </h4>
        <span className="text-[10px] text-slate-400 font-mono">
          {forecastData.length} Timesteps
        </span>
      </div>

      <div className="max-h-56 overflow-y-auto">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-slate-900/90 backdrop-blur-md text-[10px] uppercase font-mono text-slate-400 border-b border-white/10">
            <tr>
              <th className="py-2.5 px-4">Date</th>
              <th className="py-2.5 px-4">Forecast Day</th>
              <th className="py-2.5 px-4 text-cyan-300">Predicted ({unit})</th>
              <th className="py-2.5 px-4">95% Bounds</th>
              <th className="py-2.5 px-4">Baseline Ref</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono text-slate-200">
            {forecastData.map((row) => (
              <tr key={row.date} className="hover:bg-white/5 transition-colors">
                <td className="py-2 px-4 text-slate-400">{row.date}</td>
                <td className="py-2 px-4 font-sans font-medium text-slate-100">{row.dayLabel}</td>
                <td className="py-2 px-4 font-bold text-cyan-400 text-sm">
                  {row.predictedValue} {unit}
                </td>
                <td className="py-2 px-4 text-teal-300 text-[11px]">
                  [{row.lowerBound95} – {row.upperBound95}]
                </td>
                <td className="py-2 px-4 text-slate-400">
                  {row.historicalBaseline} {unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
