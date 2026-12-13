import React, { useMemo } from 'react';
import { Database, MapPin, Calendar, Cpu } from 'lucide-react';
import { climateDataService } from '../../services/climateDataService';

export const ClimateStats: React.FC = () => {
  const summary = useMemo(() => {
    return climateDataService.getDatasetSummary();
  }, []);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {/* 1. Cities Monitored */}
      <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-white/5">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xl font-bold text-white tracking-tight">
            {summary.citiesCount}
          </div>
          <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
            Target Cities Monitored
          </div>
        </div>
      </div>

      {/* 2. Historical Records */}
      <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-white/5">
        <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-400 shrink-0">
          <Database className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xl font-bold text-white tracking-tight">
            {summary.totalRecords.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
            Historical Data Points
          </div>
        </div>
      </div>

      {/* 3. Historical Period */}
      <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-white/5">
        <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-tight">
            2023 – 2026
          </div>
          <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
            Continuous Timeseries
          </div>
        </div>
      </div>

      {/* 4. ML Engine */}
      <div className="glass-card p-3 rounded-2xl flex items-center gap-3 border-white/5">
        <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400 shrink-0">
          <Cpu className="w-5 h-5" />
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-tight">
            ARIMA + XGBoost
          </div>
          <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
            Ensemble ML Engine
          </div>
        </div>
      </div>
    </div>
  );
};
