import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Thermometer, CloudRain, Activity } from 'lucide-react';

interface ScenarioComparisonChartProps {
  data: {
    day: string;
    baselineTemp: number;
    simulatedTemp: number;
    baselineRain: number;
    simulatedRain: number;
    baselineAqi: number;
    simulatedAqi: number;
  }[];
}

export const ScenarioComparisonChart: React.FC<ScenarioComparisonChartProps> = ({ data }) => {
  const [metric, setMetric] = useState<'temp' | 'rain' | 'aqi'>('temp');

  const getMetricDetails = () => {
    switch (metric) {
      case 'temp':
        return {
          baseKey: 'baselineTemp',
          simKey: 'simulatedTemp',
          label: 'Temperature',
          unit: '°C',
          baseColor: '#64748b',
          simColor: '#00e5ff',
        };
      case 'rain':
        return {
          baseKey: 'baselineRain',
          simKey: 'simulatedRain',
          label: 'Rainfall',
          unit: 'mm',
          baseColor: '#64748b',
          simColor: '#38bdf8',
        };
      case 'aqi':
        return {
          baseKey: 'baselineAqi',
          simKey: 'simulatedAqi',
          label: 'Air Quality (AQI)',
          unit: '',
          baseColor: '#64748b',
          simColor: '#f59e0b',
        };
    }
  };

  const info = getMetricDetails();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const base = payload.find((p: any) => p.dataKey === info.baseKey)?.value;
      const sim = payload.find((p: any) => p.dataKey === info.simKey)?.value;
      const delta = Math.round((sim - base) * 10) / 10;

      return (
        <div className="glass-panel p-3 rounded-xl border border-cyan-500/30 text-xs shadow-xl backdrop-blur-md">
          <div className="font-mono text-[10px] text-slate-400 mb-1">{label}</div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span>Baseline: {base} {info.unit}</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-cyan-300 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>What-If Simulated: {sim} {info.unit}</span>
          </div>
          <div className="text-[10px] font-mono mt-1 pt-1 border-t border-white/10 text-teal-300">
            Delta Variance: {delta >= 0 ? '+' : ''}{delta} {info.unit}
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
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Trajectory Comparison: Baseline vs What-If Scenario
          </h4>
          <p className="text-[11px] text-slate-400">
            Solid line shows simulated altered environment; dotted line shows baseline outlook
          </p>
        </div>

        {/* Metric Selector */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setMetric('temp')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              metric === 'temp' ? 'bg-cyan-500/30 text-cyan-300 font-bold' : 'text-slate-400'
            }`}
          >
            <Thermometer className="w-3 h-3" />
            <span>Temp</span>
          </button>
          <button
            onClick={() => setMetric('rain')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              metric === 'rain' ? 'bg-sky-500/30 text-sky-300 font-bold' : 'text-slate-400'
            }`}
          >
            <CloudRain className="w-3 h-3" />
            <span>Rain</span>
          </button>
          <button
            onClick={() => setMetric('aqi')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              metric === 'aqi' ? 'bg-amber-500/30 text-amber-300 font-bold' : 'text-slate-400'
            }`}
          >
            <Activity className="w-3 h-3" />
            <span>AQI</span>
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-52 md:h-60 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="day"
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
              unit={info.unit === '°C' ? '°' : ''}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Baseline Line */}
            <Line
              type="monotone"
              dataKey={info.baseKey}
              stroke="#64748b"
              strokeDasharray="4 4"
              strokeWidth={2}
              dot={{ r: 3, fill: '#64748b' }}
            />

            {/* Simulated Line */}
            <Line
              type="monotone"
              dataKey={info.simKey}
              stroke={info.simColor}
              strokeWidth={3}
              dot={{ r: 4, fill: info.simColor, stroke: '#040d12', strokeWidth: 1.5 }}
              activeDot={{ r: 6, fill: '#ffffff', stroke: info.simColor, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
