import React from 'react';
import {
  Droplets,
  Wind,
  CloudRain,
  Activity,
  Sparkles,
  Compass,
  Umbrella,
  Sun,
} from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import { formatTemp, formatRainfall, formatWind, formatHumidity, getAQIColor } from '../../utils/formatters';
import { ClimateGlobe } from './ClimateGlobe';
import { useCountUp } from '../../hooks/useCountUp';

export const ClimateHero: React.FC = () => {
  const { activeSnapshot } = useClimate();
  const { city, latest, stats, aiInsightQuote, advisories } = activeSnapshot;
  const aqiStyle = getAQIColor(latest.aqiCategory);

  const feelsLike = Math.round(
    (latest.tempAvg + (latest.humidity > 70 ? 2.5 : latest.humidity < 40 ? -1.5 : 0)) * 10
  ) / 10;

  const animatedTemp = useCountUp(latest.tempAvg, 800);
  const animatedAqi = useCountUp(latest.aqi, 800);

  const getAdvisoryIcon = (type: string) => {
    switch (type) {
      case 'umbrella':
        return <Umbrella className="w-3 h-3 text-sky-300" />;
      case 'heat':
        return <Sun className="w-3 h-3 text-amber-300" />;
      case 'humidity':
        return <Droplets className="w-3 h-3 text-teal-300" />;
      case 'cold':
        return <Wind className="w-3 h-3 text-cyan-300" />;
      default:
        return <Activity className="w-3 h-3 text-rose-300" />;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.2)]">
              {city.tagline}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {city.coordinates[0].toFixed(2)}°N, {city.coordinates[1].toFixed(2)}°E • Alt {city.elevation}
            </span>
          </div>

          <div className="flex items-baseline gap-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              {city.name}
            </h2>
            <span className="text-lg sm:text-xl font-medium text-slate-400">
              {city.state}
            </span>
          </div>

          <p className="text-xs text-slate-300/80 mt-1 max-w-xl line-clamp-1">
            {latest.condition} • Monsoon: {city.monsoonPeriod}
          </p>
        </div>

        <div className="relative flex items-baseline gap-4 self-start lg:self-auto">
          {/* Subtle 3D globe, anchored behind the temperature reading */}
          <ClimateGlobe className="hidden sm:block absolute -top-12 right-0 w-28 h-28 lg:w-36 lg:h-36 -z-10 opacity-90" />

          <div className="flex flex-col items-end">
            <div className="flex items-baseline">
              <span className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter text-white drop-shadow-[0_0_35px_rgba(0,229,255,0.3)] tabular-nums">
                {Math.round(animatedTemp)}
              </span>
              <span className="text-3xl sm:text-4xl font-extralight text-cyan-400 -mt-3">°C</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span>H: {formatTemp(latest.tempMax)}</span>
              <span>•</span>
              <span>L: {formatTemp(latest.tempMin)}</span>
              <span>•</span>
              <span className="text-cyan-300">Feels {formatTemp(feelsLike)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Frosted Metric Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="glass-card p-3.5 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/40">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-medium">Humidity</span>
            <Droplets className="w-4 h-4 text-cyan-400 transition-transform group-hover:scale-110" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white tracking-tight">
              {formatHumidity(latest.humidity)}
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              Dew Point: {Math.round(latest.tempAvg - (100 - latest.humidity) / 5)}°C
            </div>
          </div>
        </div>

        <div className="glass-card p-3.5 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/40">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-medium">Wind Speed</span>
            <Wind className="w-4 h-4 text-teal-400 transition-transform group-hover:scale-110" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white tracking-tight">
              {formatWind(latest.windSpeed)}
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center gap-1">
              <Compass className="w-3 h-3 text-teal-400" />
              <span>{latest.pressure} hPa</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-3.5 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/40">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-medium">Rainfall</span>
            <CloudRain className="w-4 h-4 text-sky-400 transition-transform group-hover:scale-110" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white tracking-tight">
              {formatRainfall(latest.rainfall)}
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              Annual Cum: {stats.totalAnnualRainfall} mm
            </div>
          </div>
        </div>

        <div className={`glass-card p-3.5 rounded-2xl flex flex-col justify-between border ${aqiStyle.border} ${aqiStyle.glow} group`}>
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-medium">Air Quality (AQI)</span>
            <Activity className={`w-4 h-4 ${aqiStyle.text} transition-transform group-hover:scale-110`} />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white tracking-tight tabular-nums">
                {Math.round(animatedAqi)}
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${aqiStyle.bg} ${aqiStyle.text}`}>
                {latest.aqiCategory}
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              Yearly Mean: {stats.avgAqiYear} AQI
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Advisory Chips Strip */}
      {advisories && advisories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          <span className="text-[10px] uppercase font-mono text-cyan-400 flex items-center gap-1 font-bold whitespace-nowrap">
            <Sparkles className="w-3 h-3" />
            <span>AI Actions:</span>
          </span>
          {advisories.map((adv) => (
            <div
              key={adv.id}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs whitespace-nowrap hover:border-cyan-400/30 transition-all shadow-sm"
              title={adv.recommendation}
            >
              {getAdvisoryIcon(adv.type)}
              <span className="font-semibold text-white text-[11px]">{adv.badgeLabel}</span>
              <span className="text-[9px] text-slate-400 font-mono">({adv.triggerCondition})</span>
            </div>
          ))}
        </div>
      )}

      {/* AI Intelligence Insight Banner */}
      <div className="glass-panel-subtle p-3.5 rounded-2xl border border-cyan-500/20 flex items-start gap-3 shadow-sm">
        <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0 mt-0.5 shadow-[0_0_12px_rgba(0,229,255,0.25)]">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex flex-col text-xs">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-semibold text-cyan-300 text-[11px] tracking-wide uppercase">
              AI Pattern Intelligence
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-slate-300 font-mono">
              Historical Pattern Analysis
            </span>
          </div>
          <p className="text-slate-200 leading-relaxed font-normal">
            "{aiInsightQuote}"
          </p>
        </div>
      </div>
    </div>
  );
};
