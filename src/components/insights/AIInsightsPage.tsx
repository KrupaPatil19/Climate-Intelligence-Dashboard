import React, { useMemo } from 'react';
import { BarChart3, ArrowRight } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import { climateAnalyticsService } from '../../services/climateAnalyticsService';
import { AIInsightCard } from './AIInsightCard';
import { formatTemp } from '../../utils/formatters';

export const AIInsightsPage: React.FC = () => {
  const { setActiveCityId, setActivePage } = useClimate();

  const insights = useMemo(() => {
    return climateAnalyticsService.getCalculatedAIInsights();
  }, []);

  const comparisonMatrix = useMemo(() => {
    return climateAnalyticsService.getCityComparisonMatrix();
  }, []);

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
              Climate Pattern Intelligence
            </span>
            <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono">
              Empirical Calculations
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-0.5">
            Subcontinent Climate AI Insights
          </h2>
          <p className="text-xs text-slate-400">
            Systematic pattern detection across thermal amplitude, monsoon seasonality, and boundary-layer air pollution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight) => (
          <AIInsightCard key={insight.id} insight={insight} />
        ))}
      </div>

      <div className="glass-panel p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <span>Cross-City Meteorological Benchmarks (5 Supported Cities)</span>
            </h3>
            <p className="text-xs text-slate-400">
              Comparative multi-year calculated baseline indicators
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 backdrop-blur-md text-[10px] uppercase font-mono text-slate-400 border-b border-white/10">
              <tr>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Climate Zone</th>
                <th className="py-3 px-4">Mean Temp</th>
                <th className="py-3 px-4">Max / Min Extreme</th>
                <th className="py-3 px-4">Annual Rainfall</th>
                <th className="py-3 px-4">Mean AQI</th>
                <th className="py-3 px-4">Monsoon Window</th>
                <th className="py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-slate-200">
              {comparisonMatrix.map((item) => (
                <tr key={item.cityId} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-sans font-bold text-white">
                    {item.name}
                    <span className="block text-[10px] text-slate-500 font-normal">{item.state}</span>
                  </td>
                  <td className="py-3 px-4 font-sans text-xs text-slate-300">
                    {item.zone}
                  </td>
                  <td className="py-3 px-4 font-bold text-cyan-300">
                    {formatTemp(item.avgTemp)}
                  </td>
                  <td className="py-3 px-4 text-slate-300">
                    {item.minTemp}° / {item.maxTemp}°C
                  </td>
                  <td className="py-3 px-4 text-sky-400 font-bold">
                    {item.annualRainfall} mm
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.avgAqi > 120 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      {item.avgAqi} AQI
                    </span>
                  </td>
                  <td className="py-3 px-4 font-sans text-xs text-slate-400">
                    {item.monsoonWindow}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => {
                        setActiveCityId(item.cityId);
                        setActivePage('dashboard');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-sans font-semibold flex items-center gap-1 transition-colors"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
