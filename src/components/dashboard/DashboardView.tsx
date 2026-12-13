import React from 'react';
import { useClimate } from '../../context/ClimateContext';
import { ClimateHero } from './ClimateHero';
import { CityClimateCard } from './CityClimateCard';
import { ClimateAdvisories } from './ClimateAdvisories';
import { ClimateSuggestionsBar } from './ClimateSuggestionsBar';
import { ForecastTimeline } from './ForecastTimeline';
import { ClimateTrendChart } from './ClimateTrendChart';
import { ClimateStats } from './ClimateStats';
import { HowAiWorks } from './HowAiWorks';

export const DashboardView: React.FC = () => {
  const { allSnapshots, activeCityId, activeSnapshot } = useClimate();

  const otherCitySnapshots = allSnapshots.filter((s) => s.city.id !== activeCityId);

  return (
    <div className="flex flex-col gap-5 pb-8">
      {/* Top Hero + Right Floating City Cards Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 flex flex-col gap-5">
          <ClimateHero />
        </div>

        <div className="xl:col-span-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
              Other Monitored Indian Cities
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              Click to Switch Telemetry
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5">
            {otherCitySnapshots.map((snap) => (
              <CityClimateCard key={snap.city.id} snapshot={snap} />
            ))}
          </div>
        </div>
      </div>

      {/* Change 3: Climate-Aware Suggestions (from real station data) */}
      <ClimateSuggestionsBar />

      {/* Rule-Based Climate Action Advisories */}
      <ClimateAdvisories advisories={activeSnapshot.advisories} />

      {/* Forecast Timeline */}
      <ForecastTimeline />

      {/* Climate Trend Analytics Area Chart */}
      <ClimateTrendChart />

      {/* Dataset Statistics */}
      <ClimateStats />

      {/* AI Processing Flowchart Visual */}
      <HowAiWorks />
    </div>
  );
};
