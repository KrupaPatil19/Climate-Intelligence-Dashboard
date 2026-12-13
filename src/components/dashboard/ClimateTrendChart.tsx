import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Thermometer, CloudRain, Droplets, Activity } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { MetricType, TrendTimeframe } from '../../types/climate';
import { climateAnalyticsService } from '../../services/climateAnalyticsService';

const METRIC_CONFIGS: Record<
  MetricType,
  {
    label: string;
    unit: string;
    dataKey: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    gradientId: string;
  }
> = {
  temperature: {
    label: 'Temperature',
    unit: '°C',
    dataKey: 'tempAvg',
    icon: Thermometer,
    color: '#00e5ff',
    gradientId: 'tempGrad',
  },
  rainfall: {
    label: 'Rainfall',
    unit: 'mm',
    dataKey: 'rainfall',
    icon: CloudRain,
    color: '#38bdf8',
    gradientId: 'rainGrad',
  },
  humidity: {
    label: 'Humidity',
    unit: '%',
    dataKey: 'humidity',
    icon: Droplets,
    color: '#14b8a6',
    gradientId: 'humGrad',
  },
  aqi: {
    label: 'Air Quality (AQI)',
    unit: 'AQI',
    dataKey: 'aqi',
    icon: Activity,
    color: '#f59e0b',
    gradientId: 'aqiGrad',
  },
};

const TIMEFRAMES: { id: TrendTimeframe; label: string }[] = [
  { id: '7d', label: '7 Days' },
  { id: '30d', label: '30 Days' },
  { id: '3m', label: '3 Months' },
  { id: '1y', label: '1 Year' },
];

export const ClimateTrendChart: React.FC = () => {
  const { activeCityId } = useClimate();
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('temperature');
  const [selectedTimeframe, setSelectedTimeframe] = useState<TrendTimeframe>('30d');

  const chartData = useMemo(() => {
    return climateAnalyticsService.getTrendData(activeCityId, selectedTimeframe);
  }, [activeCityId, selectedTimeframe]);

  const currentMetricCfg = METRIC_CONFIGS[selectedMetric];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-panel p-3 rounded-xl border border-cyan-500/30 text-xs shadow-2xl backdrop-blur-md">
          <div className="font-mono text-[10px] text-slate-400 mb-1">Date: {label}</div>
          <div className="flex items-center gap-2 font-bold text-white">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: currentMetricCfg.color }}
            />
            <span>
              {currentMetricCfg.label}: {payload[0].value} {currentMetricCfg.unit}
            </span>
          </div>
          {selectedMetric === 'temperature' && (
            <div className="text-[10px] text-slate-300 mt-1 font-mono">
              Range: {data.tempMin}°C – {data.tempMax}°C
            </div>
          )}
          {selectedMetric === 'aqi' && (
            <div className="text-[10px] text-slate-300 mt-1 font-mono">
              Wind: {data.windSpeed} km/h • Press: {data.pressure} hPa
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(Object.keys(METRIC_CONFIGS) as MetricType[]).map((key) => {
            const cfg = METRIC_CONFIGS[key];
            const Icon = cfg.icon;
            const isSelected = selectedMetric === key;

            return (
              <button
                key={key}
                onClick={() => setSelectedMetric(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cfg.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 self-end sm:self-auto">
          {TIMEFRAMES.map((tf) => {
            const isSelected = selectedTimeframe === tf.id;
            return (
              <button
                key={tf.id}
                onClick={() => setSelectedTimeframe(tf.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all ${
                  isSelected
                    ? 'bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-400/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full h-56 md:h-64 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00e5ff" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="date"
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
              unit={currentMetricCfg.unit === '°C' ? '°' : ''}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={currentMetricCfg.dataKey}
              stroke={currentMetricCfg.color}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={`url(#${currentMetricCfg.gradientId})`}
              dot={false}
              activeDot={{
                r: 5,
                fill: currentMetricCfg.color,
                stroke: '#040d12',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
