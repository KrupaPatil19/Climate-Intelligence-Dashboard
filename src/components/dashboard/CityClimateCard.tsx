import React from 'react';
import { Sun, CloudRain, Cloud, Wind, ChevronRight } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { CityId, CityClimateSnapshot } from '../../types/climate';
import { formatTemp, getAQIColor } from '../../utils/formatters';

interface CityClimateCardProps {
  snapshot: CityClimateSnapshot;
}

export const CityClimateCard: React.FC<CityClimateCardProps> = ({ snapshot }) => {
  const { activeCityId, setActiveCityId } = useClimate();
  const { city, latest } = snapshot;
  const isSelected = activeCityId === city.id;
  const aqiStyle = getAQIColor(latest.aqiCategory);

  const getWeatherIcon = () => {
    if (latest.rainfall > 5) return <CloudRain className="w-5 h-5 text-sky-400" />;
    if (latest.cloudCover > 60) return <Cloud className="w-5 h-5 text-teal-300" />;
    if (latest.aqi > 200) return <Wind className="w-5 h-5 text-amber-400" />;
    return <Sun className="w-5 h-5 text-amber-300" />;
  };

  return (
    <button
      onClick={() => setActiveCityId(city.id as CityId)}
      className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 group flex items-center justify-between gap-3 ${
        isSelected
          ? 'glass-panel-highlight border-cyan-400/40 shadow-[0_10px_30px_rgba(0,229,255,0.18)] translate-x-1'
          : 'glass-card hover:border-cyan-500/30'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            isSelected
              ? 'bg-cyan-500/25 border border-cyan-400/50 shadow-[0_0_15px_rgba(0,229,255,0.3)]'
              : 'bg-white/5 border border-white/10 group-hover:bg-white/10'
          }`}
        >
          {getWeatherIcon()}
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
              {city.name}
            </span>
            {isSelected && (
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00e5ff]" />
            )}
          </div>
          <div className="text-[11px] text-slate-400">
            {city.state.split(' ')[0]} • <span className="text-slate-300">{latest.humidity}% hum</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end">
        <div className="text-lg font-bold text-white tracking-tight">
          {formatTemp(latest.tempAvg)}
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-md ${aqiStyle.bg} ${aqiStyle.text} border ${aqiStyle.border}`}>
            AQI {latest.aqi}
          </span>
          <ChevronRight className={`w-3 h-3 text-slate-500 transition-transform ${isSelected ? 'text-cyan-400 translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
        </div>
      </div>
    </button>
  );
};
