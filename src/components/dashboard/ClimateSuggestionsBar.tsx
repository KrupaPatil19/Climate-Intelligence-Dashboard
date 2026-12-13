import React, { useMemo } from 'react';
import { MessageSquareText } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import { getClimateSuggestions } from '../../services/advisoryService';

/**
 * ClimateSuggestionsBar
 * A compact, glassmorphic bar that displays 1-3 concise climate-aware
 * lifestyle suggestions derived from the active city's real climate data.
 * Sits inside the existing dashboard flow — no new layout sections.
 */
export const ClimateSuggestionsBar: React.FC = () => {
  const { activeSnapshot } = useClimate();
  const { latest } = activeSnapshot;

  const suggestions = useMemo(() => {
    return getClimateSuggestions({
      tempAvg: latest.tempAvg,
      tempMax: latest.tempMax,
      tempMin: latest.tempMin,
      rainfall: latest.rainfall,
      humidity: latest.humidity,
      aqi: latest.aqi,
      windSpeed: latest.windSpeed,
      rainProbability: latest.rainfall > 5 ? 85 : latest.rainfall > 0 ? 50 : 12,
      condition: latest.condition,
    });
  }, [latest]);

  if (!suggestions.length) return null;

  return (
    <div className="glass-panel-subtle border border-white/10 rounded-2xl px-4 py-3 flex flex-col gap-2.5">
      {/* Label row */}
      <div className="flex items-center gap-2">
        <MessageSquareText className="w-4 h-4 text-cyan-400 shrink-0" />
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Climate-Aware Suggestions
        </span>
        <span className="ml-auto text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
          Live from station data
        </span>
      </div>

      {/* Suggestion pills / rows */}
      <div className="flex flex-col gap-1.5">
        {suggestions.map((s, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 text-sm text-slate-100 leading-snug"
          >
            <span className="text-base shrink-0 leading-tight mt-0.5">{s.emoji}</span>
            <span>{s.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
