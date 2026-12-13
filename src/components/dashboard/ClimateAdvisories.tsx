import React from 'react';
import {
  Umbrella,
  Sun,
  Droplets,
  Wind,
  Activity,
  Sparkles,
} from 'lucide-react';
import type { ClimateAdvisory } from '../../types/climate';

interface ClimateAdvisoriesProps {
  advisories: ClimateAdvisory[];
  title?: string;
}

export const ClimateAdvisories: React.FC<ClimateAdvisoriesProps> = ({
  advisories,
  title = 'AI Climate Lifestyle & Safety Advisories',
}) => {
  if (!advisories || advisories.length === 0) return null;

  const getAdvisoryVisuals = (adv: ClimateAdvisory) => {
    switch (adv.type) {
      case 'umbrella':
        return {
          icon: Umbrella,
          color: 'text-sky-400',
          bg: 'bg-sky-500/10',
          border: 'border-sky-500/30',
          badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
          glow: 'shadow-[0_0_15px_rgba(56,189,248,0.2)]',
        };
      case 'heat':
        return {
          icon: Sun,
          color: 'text-amber-400',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
          glow: 'shadow-[0_0_15px_rgba(245,158,11,0.2)]',
        };
      case 'humidity':
        return {
          icon: Droplets,
          color: 'text-teal-400',
          bg: 'bg-teal-500/10',
          border: 'border-teal-500/30',
          badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
          glow: 'shadow-[0_0_15px_rgba(20,184,166,0.2)]',
        };
      case 'cold':
        return {
          icon: Wind,
          color: 'text-cyan-300',
          bg: 'bg-cyan-500/10',
          border: 'border-cyan-500/30',
          badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
          glow: 'shadow-[0_0_15px_rgba(0,229,255,0.2)]',
        };
      case 'aqi':
        return {
          icon: Activity,
          color: 'text-rose-400',
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
          glow: 'shadow-[0_0_15px_rgba(244,63,94,0.2)]',
        };
    }
  };

  return (
    <div className="glass-panel p-4 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            {title}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
          {advisories.length} Active Triggers
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {advisories.map((adv) => {
          const visuals = getAdvisoryVisuals(adv);
          const Icon = visuals.icon;

          return (
            <div
              key={adv.id}
              className={`p-3 rounded-2xl border ${visuals.border} ${visuals.bg} ${visuals.glow} flex flex-col justify-between gap-2 transition-all hover:scale-[1.01]`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-xl bg-white/10 ${visuals.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white tracking-tight">
                    {adv.title}
                  </span>
                </div>

                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border font-mono ${visuals.badgeBg}`}>
                  {adv.badgeLabel}
                </span>
              </div>

              <p className="text-[11px] text-slate-200 leading-relaxed font-normal">
                {adv.recommendation}
              </p>

              <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-400">
                <span>Trigger: {adv.triggerCondition}</span>
                <span className="capitalize">{adv.severity} Impact</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
