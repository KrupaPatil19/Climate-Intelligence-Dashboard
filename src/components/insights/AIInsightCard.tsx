import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  RotateCw,
  Minus,
  Thermometer,
  CloudRain,
  Activity,
  Calendar,
} from 'lucide-react';
import type { AIInsight } from '../../types/climate';

interface AIInsightCardProps {
  insight: AIInsight;
}

export const AIInsightCard: React.FC<AIInsightCardProps> = ({ insight }) => {
  const getCategoryIcon = () => {
    switch (insight.category) {
      case 'temperature':
        return <Thermometer className="w-4 h-4 text-cyan-400" />;
      case 'rainfall':
        return <CloudRain className="w-4 h-4 text-sky-400" />;
      case 'aqi':
        return <Activity className="w-4 h-4 text-amber-400" />;
      case 'seasonal':
        return <Calendar className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getTrendIcon = () => {
    switch (insight.trendIndicator) {
      case 'increasing':
        return <TrendingUp className="w-3.5 h-3.5 text-rose-400" />;
      case 'decreasing':
        return <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />;
      case 'cyclic':
        return <RotateCw className="w-3.5 h-3.5 text-sky-400" />;
      case 'stable':
        return <Minus className="w-3.5 h-3.5 text-teal-400" />;
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col justify-between gap-4 hover:border-cyan-500/30 transition-all shadow-xl">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              {getCategoryIcon()}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">
              {insight.category} Intelligence
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
            {getTrendIcon()}
            <span className="capitalize">{insight.trendIndicator}</span>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            {insight.title}
          </h3>
          <p className="text-xs text-cyan-200/90 font-medium mt-1">
            {insight.summary}
          </p>
        </div>

        <p className="text-xs text-slate-300/80 leading-relaxed">
          {insight.detailedAnalysis}
        </p>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between">
        <div>
          <div className="text-[10px] text-slate-400 uppercase font-mono">
            {insight.supportingStat.label}
          </div>
          <div className="text-lg font-black text-white font-mono mt-0.5">
            {insight.supportingStat.value}
          </div>
        </div>

        {insight.supportingStat.change && (
          <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
            {insight.supportingStat.change}
          </span>
        )}
      </div>
    </div>
  );
};
