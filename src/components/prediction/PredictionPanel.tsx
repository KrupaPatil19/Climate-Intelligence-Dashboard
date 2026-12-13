import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Cpu,
  Loader2,
  Calendar,
  Thermometer,
  CloudRain,
  MapPin,
} from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { PredictionResult } from '../../types/climate';
import { CITIES_LIST } from '../../data/historicalClimateData';
import { mlService } from '../../services/mlService';
import { PredictionChart } from './PredictionChart';
import { ModelMetricsCard } from './ModelMetricsCard';
import { PredictionTable } from './PredictionTable';
import { ClimateAdvisories } from '../dashboard/ClimateAdvisories';

export const PredictionPanel: React.FC = () => {
  const { activeCityId, setActiveCityId } = useClimate();

  const [selectedTarget, setSelectedTarget] = useState<'temperature' | 'rainfall'>('temperature');
  const [selectedHorizon, setSelectedHorizon] = useState<7 | 14 | 30>(14);
  const [isLoading, setIsLoading] = useState(false);
  const [pipelineStepText, setPipelineStepText] = useState('');
  const [pipelineStepIndex, setPipelineStepIndex] = useState(0);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

  const handleRunPrediction = async () => {
    setIsLoading(true);
    setPipelineStepIndex(1);

    try {
      const result = await mlService.generatePrediction({
        cityId: activeCityId,
        targetMetric: selectedTarget,
        horizonDays: selectedHorizon,
        onProgress: (text, idx) => {
          setPipelineStepText(text);
          setPipelineStepIndex(idx);
        },
      });
      setPredictionResult(result);
    } catch (err) {
      console.error('Failed generating prediction:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleRunPrediction();
  }, [activeCityId, selectedTarget, selectedHorizon]);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
              Machine Learning Engine
            </span>
            <span className="px-2 py-0.5 rounded-md bg-purple-500/20 border border-purple-400/30 text-purple-300 text-[10px] font-mono">
              Ensemble v2.4
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-0.5">
            AI Climate Forecast & Horizon Simulation
          </h2>
          <p className="text-xs text-slate-400">
            Probabilistic predictions derived from historical meteorological patterns and lag dynamics across India.
          </p>
        </div>

        <button
          onClick={handleRunPrediction}
          disabled={isLoading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:brightness-110 disabled:opacity-50 transition-all self-start md:self-auto"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              <span>Processing ML Lags...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate Prediction</span>
            </>
          )}
        </button>
      </div>

      <div className="glass-panel p-4 rounded-2xl md:rounded-3xl border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-cyan-400" />
            <span>Target Region</span>
          </label>
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {CITIES_LIST.map((city) => (
              <button
                key={city.id}
                onClick={() => setActiveCityId(city.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCityId === city.id
                    ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                    : 'text-slate-400 hover:text-white bg-white/5 hover:bg-white/10'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-teal-400" />
            <span>Predicted Variable</span>
          </label>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSelectedTarget('temperature')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedTarget === 'temperature'
                  ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/40'
                  : 'text-slate-400 hover:text-white bg-white/5'
              }`}
            >
              <Thermometer className="w-3.5 h-3.5" />
              <span>Temperature</span>
            </button>
            <button
              onClick={() => setSelectedTarget('rainfall')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedTarget === 'rainfall'
                  ? 'bg-sky-500/25 text-sky-300 border border-sky-400/40'
                  : 'text-slate-400 hover:text-white bg-white/5'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5" />
              <span>Rainfall</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-purple-400" />
            <span>Horizon Window</span>
          </label>
          <div className="flex items-center gap-1">
            {([7, 14, 30] as const).map((days) => (
              <button
                key={days}
                onClick={() => setSelectedHorizon(days)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                  selectedHorizon === days
                    ? 'bg-purple-500/25 text-purple-300 border border-purple-400/40 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                    : 'text-slate-400 hover:text-white bg-white/5'
                }`}
              >
                {days} Days
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 flex flex-col items-center justify-center gap-4 text-center py-12 animate-in fade-in duration-200">
          <div className="relative w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(0,229,255,0.4)]">
            <Cpu className="w-8 h-8 animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-1 max-w-md">
            <span className="text-sm font-bold text-white tracking-wide">
              AI Ensemble Pipeline Executing (Step {pipelineStepIndex}/3)
            </span>
            <p className="text-xs text-cyan-300 font-mono animate-pulse">
              {pipelineStepText}
            </p>
          </div>
          <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-300"
              style={{ width: `${(pipelineStepIndex / 3) * 100}%` }}
            />
          </div>
        </div>
      )}

      {!isLoading && predictionResult && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300">
          <div className="glass-panel-highlight p-4 rounded-2xl border border-cyan-400/40 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-cyan-300 uppercase tracking-wider block mb-0.5">
                Machine Learning Interpretation
              </span>
              <p className="text-slate-100 leading-relaxed font-medium">
                {predictionResult.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Rule-Based Forecast Advisories */}
          <ClimateAdvisories
            advisories={predictionResult.advisories}
            title="Predicted Outlook Climate Action Advisories"
          />

          <PredictionChart prediction={predictionResult} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ModelMetricsCard prediction={predictionResult} />
            <PredictionTable prediction={predictionResult} />
          </div>
        </div>
      )}
    </div>
  );
};
