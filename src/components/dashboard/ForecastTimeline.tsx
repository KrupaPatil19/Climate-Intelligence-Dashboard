import React, { useMemo } from 'react';
import { CloudRain, Sun, Cloud, Sparkles } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import { climateAnalyticsService } from '../../services/climateAnalyticsService';
import { formatTemp } from '../../utils/formatters';

export const ForecastTimeline: React.FC = () => {
  const { activeCityId } = useClimate();

  const timeline = useMemo(() => {
    return climateAnalyticsService.getForecastTimeline(activeCityId);
  }, [activeCityId]);

  return (
    <div className="glass-panel p-4 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-wider text-white uppercase">
            7-Day Climate Trajectory
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            (Historical + ML Forecast)
          </span>
        </div>

        <div className="flex items-center gap-4 text-[10px] font-mono">
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white/20" />
            <span>Historical Observed</span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-300">
            <span className="w-2.5 h-2.5 rounded-full border border-teal-400 border-dashed bg-teal-400/30 animate-pulse" />
            <span className="flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-teal-300" />
              <span>ML Predicted</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {timeline.map((item, idx) => {
          const isHistorical = item.isHistorical;
          const isToday = item.dayLabel === 'TODAY';

          return (
            <div
              key={`${item.date}-${idx}`}
              className={`p-2.5 rounded-xl flex flex-col items-center justify-between gap-2 text-center transition-all ${
                isToday
                  ? 'bg-cyan-500/20 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                  : isHistorical
                  ? 'glass-card border-white/5'
                  : 'bg-teal-950/30 border border-teal-500/30 shadow-[0_0_10px_rgba(20,184,166,0.15)]'
              }`}
            >
              <div className="flex flex-col items-center gap-0.5">
                <span
                  className={`text-[11px] font-bold tracking-tight ${
                    isToday ? 'text-cyan-300 font-black' : isHistorical ? 'text-slate-300' : 'text-teal-300'
                  }`}
                >
                  {item.dayLabel}
                </span>
                <span className="text-[8px] font-mono text-slate-400">
                  {item.date.slice(5)}
                </span>
              </div>

              <div className="my-0.5">
                {item.rainfall > 5 ? (
                  <CloudRain className="w-5 h-5 text-sky-400" />
                ) : item.humidity > 70 ? (
                  <Cloud className="w-5 h-5 text-teal-300" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-300" />
                )}
              </div>

              <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-white">
                  {formatTemp(item.tempAvg)}
                </span>
                <span className="text-[9px] text-slate-400 font-mono">
                  {Math.round(item.tempMin)}° / {Math.round(item.tempMax)}°
                </span>
              </div>

              <div className="w-full pt-1 border-t border-white/5">
                <span
                  className={`text-[8px] font-bold block truncate px-1 py-0.5 rounded ${
                    isHistorical
                      ? 'text-slate-400 bg-white/5'
                      : 'text-teal-300 bg-teal-500/20 border border-teal-500/30'
                  }`}
                >
                  {isHistorical ? (isToday ? 'TODAY' : 'Observed') : 'ML Forecast'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
