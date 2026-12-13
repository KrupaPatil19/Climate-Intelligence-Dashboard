import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { PredictionResult } from '../../types/climate';

interface PredictionChartProps {
  prediction: PredictionResult;
}

export const PredictionChart: React.FC<PredictionChartProps> = ({ prediction }) => {
  const { forecastData, targetMetric } = prediction;
  const unit = targetMetric === 'temperature' ? '°C' : 'mm';
  const color = targetMetric === 'temperature' ? '#00e5ff' : '#38bdf8';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="glass-panel p-3 rounded-xl border border-cyan-500/30 text-xs shadow-2xl backdrop-blur-md">
          <div className="font-mono text-[10px] text-slate-400 mb-1">Forecast Date: {d.date} ({label})</div>
          <div className="flex items-center gap-2 font-bold text-white text-sm">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
            <span>ML Prediction: {d.predictedValue} {unit}</span>
          </div>
          <div className="text-[10px] text-cyan-300 mt-1 font-mono">
            95% Confidence Band: [{d.lowerBound95} {unit} – {d.upperBound95} {unit}]
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            Historical Baseline: {d.historicalBaseline} {unit}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Predictive Horizon & 95% Confidence Interval
          </h4>
          <p className="text-[11px] text-slate-400">
            Solid line shows expected trajectory; shaded area shows probabilistic uncertainty bounds
          </p>
        </div>

        <div className="flex items-center gap-3 text-[10px] font-mono">
          <div className="flex items-center gap-1.5 text-cyan-300">
            <span className="w-3 h-0.5 bg-cyan-400" />
            <span>ML Forecast</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-3 h-0.5 border-t border-dashed border-slate-400" />
            <span>Seasonal Baseline</span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-400">
            <span className="w-3 h-2 bg-teal-500/20 border border-teal-500/40 rounded-sm" />
            <span>95% Bound</span>
          </div>
        </div>
      </div>

      <div className="w-full h-64 md:h-72 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="confidenceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#00e5ff" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="dayLabel"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              unit={unit === '°C' ? '°' : ''}
            />
            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="upperBound95"
              stroke="transparent"
              fill="url(#confidenceGrad)"
              fillOpacity={1}
            />
            <Area
              type="monotone"
              dataKey="lowerBound95"
              stroke="transparent"
              fill="#06151f"
              fillOpacity={1}
            />

            <Line
              type="monotone"
              dataKey="historicalBaseline"
              stroke="#64748b"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="predictedValue"
              stroke={color}
              strokeWidth={3}
              dot={{ r: 3.5, fill: color, stroke: '#040d12', strokeWidth: 1.5 }}
              activeDot={{ r: 6, fill: '#ffffff', stroke: color, strokeWidth: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
