import React, { useState, useMemo } from 'react';
import {
  RotateCcw,
  Sparkles,
  Thermometer,
  Droplets,
  CloudRain,
  Wind,
  Cloud,
  Activity,
  Flame,
  ShieldCheck,
  MapPin,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { ScenarioInputs } from '../../types/climate';
import { CITIES_LIST } from '../../data/historicalClimateData';
import { scenarioService } from '../../services/scenarioService';
import { ScenarioSlider } from './ScenarioSlider';
import { ScenarioComparisonChart } from './ScenarioComparisonChart';
import { ClimateAdvisories } from '../dashboard/ClimateAdvisories';
import { formatTemp, formatRainfall, formatHumidity, formatWind, getAQIColor } from '../../utils/formatters';

const DEFAULT_SCENARIO: ScenarioInputs = {
  tempDelta: 2.0,
  humidityDelta: -8,
  rainfallDelta: -25,
  windDelta: -3.0,
  cloudDelta: -15,
};

export const WhatIfSimulator: React.FC = () => {
  const { activeCityId, setActiveCityId } = useClimate();
  const [inputs, setInputs] = useState<ScenarioInputs>(DEFAULT_SCENARIO);

  const scenarioResult = useMemo(() => {
    return scenarioService.simulateScenario(activeCityId, inputs);
  }, [activeCityId, inputs]);

  const comparisonData = useMemo(() => {
    return scenarioService.getComparisonProjection(activeCityId, inputs);
  }, [activeCityId, inputs]);

  const handleResetAll = () => {
    setInputs({
      tempDelta: 0,
      humidityDelta: 0,
      rainfallDelta: 0,
      windDelta: 0,
      cloudDelta: 0,
    });
  };

  const handlePresetHotDry = () => {
    setInputs({
      tempDelta: 3.5,
      humidityDelta: -18,
      rainfallDelta: -45,
      windDelta: -4.0,
      cloudDelta: -25,
    });
  };

  const handlePresetMonsoonDeluge = () => {
    setInputs({
      tempDelta: -1.5,
      humidityDelta: 16,
      rainfallDelta: 48,
      windDelta: 6.0,
      cloudDelta: 25,
    });
  };

  const aqiStyle = getAQIColor(scenarioResult.simulated.aqiCategory);
  const baselineAqiStyle = getAQIColor(scenarioResult.baseline.aqiCategory);

  return (
    <div className="flex flex-col gap-5 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
              Interactive Microclimate Engine
            </span>
            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[10px] font-mono">
              WHAT-IF SIMULATION
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-0.5">
            Climate Scenario Lab
          </h2>
          <p className="text-xs text-slate-400">
            Modify atmospheric parameters to simulate ecological feedback loops, thermal stress, and air stagnation.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={handlePresetHotDry}
            className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-all flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Heatwave Preset</span>
          </button>
          <button
            onClick={handlePresetMonsoonDeluge}
            className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-xs font-semibold transition-all flex items-center gap-1.5"
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Monsoon Surge</span>
          </button>
          <button
            onClick={handleResetAll}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-semibold transition-all flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1 mr-2">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          <span>City Focus:</span>
        </span>
        {CITIES_LIST.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCityId(c.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCityId === c.id
                ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                : 'text-slate-400 hover:text-white bg-white/5'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Current Observed Baseline
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {scenarioResult.baseline.date}
              </span>
            </div>

            <div className="flex flex-col gap-2.5 mt-4">
              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Thermometer className="w-4 h-4 text-cyan-400" />
                  <span>Ambient Temperature</span>
                </div>
                <span className="text-base font-bold text-white font-mono">
                  {formatTemp(scenarioResult.baseline.tempAvg)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Droplets className="w-4 h-4 text-teal-400" />
                  <span>Relative Humidity</span>
                </div>
                <span className="text-base font-bold text-white font-mono">
                  {formatHumidity(scenarioResult.baseline.humidity)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CloudRain className="w-4 h-4 text-sky-400" />
                  <span>24h Rainfall Level</span>
                </div>
                <span className="text-base font-bold text-white font-mono">
                  {formatRainfall(scenarioResult.baseline.rainfall)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Wind className="w-4 h-4 text-teal-300" />
                  <span>Surface Wind Speed</span>
                </div>
                <span className="text-base font-bold text-white font-mono">
                  {formatWind(scenarioResult.baseline.windSpeed)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Cloud className="w-4 h-4 text-slate-400" />
                  <span>Cloud Cover Fraction</span>
                </div>
                <span className="text-base font-bold text-white font-mono">
                  {scenarioResult.baseline.cloudCover}%
                </span>
              </div>

              <div className={`p-3 rounded-xl border ${baselineAqiStyle.border} ${baselineAqiStyle.bg} flex items-center justify-between`}>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Activity className={`w-4 h-4 ${baselineAqiStyle.text}`} />
                  <span>Observed AQI</span>
                </div>
                <span className={`text-base font-bold font-mono ${baselineAqiStyle.text}`}>
                  {scenarioResult.baseline.aqi} ({scenarioResult.baseline.aqiCategory})
                </span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 p-2.5 bg-white/5 rounded-xl border border-white/5">
            <span className="text-cyan-400 font-bold">Data Anchor: </span>
            Actual telemetry from {scenarioResult.cityName} station.
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Microclimate Perturbation Controls</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Real-time Reactive</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <ScenarioSlider
              label="Temperature Perturbation"
              icon={Thermometer}
              value={inputs.tempDelta}
              min={-5}
              max={5}
              step={0.5}
              unit="°C"
              onChange={(v) => setInputs((prev) => ({ ...prev, tempDelta: v }))}
              onReset={() => setInputs((prev) => ({ ...prev, tempDelta: 0 }))}
              colorClass="text-cyan-400"
            />

            <ScenarioSlider
              label="Humidity Perturbation"
              icon={Droplets}
              value={inputs.humidityDelta}
              min={-20}
              max={20}
              step={1}
              unit="%"
              onChange={(v) => setInputs((prev) => ({ ...prev, humidityDelta: v }))}
              onReset={() => setInputs((prev) => ({ ...prev, humidityDelta: 0 }))}
              colorClass="text-teal-400"
            />

            <ScenarioSlider
              label="Precipitation Anomaly"
              icon={CloudRain}
              value={inputs.rainfallDelta}
              min={-50}
              max={50}
              step={1}
              unit="%"
              onChange={(v) => setInputs((prev) => ({ ...prev, rainfallDelta: v }))}
              onReset={() => setInputs((prev) => ({ ...prev, rainfallDelta: 0 }))}
              colorClass="text-sky-400"
            />

            <ScenarioSlider
              label="Wind Speed Delta"
              icon={Wind}
              value={inputs.windDelta}
              min={-10}
              max={10}
              step={0.5}
              unit="km/h"
              onChange={(v) => setInputs((prev) => ({ ...prev, windDelta: v }))}
              onReset={() => setInputs((prev) => ({ ...prev, windDelta: 0 }))}
              colorClass="text-teal-300"
            />

            <ScenarioSlider
              label="Cloud Albedo Shift"
              icon={Cloud}
              value={inputs.cloudDelta}
              min={-30}
              max={30}
              step={1}
              unit="%"
              onChange={(v) => setInputs((prev) => ({ ...prev, cloudDelta: v }))}
              onReset={() => setInputs((prev) => ({ ...prev, cloudDelta: 0 }))}
              colorClass="text-slate-300"
            />
          </div>
        </div>
      </div>

      {/* SIMULATED RESULTS: Comparative Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Simulated Temperature</span>
            <Thermometer className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-2">
              <span className="text-slate-400 line-through text-lg font-mono">
                {formatTemp(scenarioResult.baseline.tempAvg)}
              </span>
              <span className="text-slate-400 text-sm">→</span>
              <span className="text-3xl font-black text-white font-mono text-cyan-300">
                {formatTemp(scenarioResult.simulated.tempAvg)}
              </span>
            </div>
            <div className="text-[11px] font-mono text-cyan-400 mt-1 flex items-center gap-1">
              {scenarioResult.deltas.temp >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>
                {scenarioResult.deltas.temp >= 0 ? `+${scenarioResult.deltas.temp}` : scenarioResult.deltas.temp}°C Delta
              </span>
              <span className="text-slate-400 font-sans ml-2">(Heat Index: {scenarioResult.simulated.heatIndex}°C)</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-sky-500/30 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Simulated Precipitation</span>
            <CloudRain className="w-4 h-4 text-sky-400" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-2">
              <span className="text-slate-400 line-through text-lg font-mono">
                {formatRainfall(scenarioResult.baseline.rainfall)}
              </span>
              <span className="text-slate-400 text-sm">→</span>
              <span className="text-3xl font-black text-white font-mono text-sky-300">
                {formatRainfall(scenarioResult.simulated.rainfall)}
              </span>
            </div>
            <div className="text-[11px] font-mono text-sky-400 mt-1 flex items-center gap-1">
              {scenarioResult.deltas.rainfall >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>
                {scenarioResult.deltas.rainfall >= 0 ? `+${scenarioResult.deltas.rainfall}` : scenarioResult.deltas.rainfall} mm Shift
              </span>
              <span className="text-slate-400 font-sans ml-2">({inputs.rainfallDelta > 0 ? `+${inputs.rainfallDelta}` : inputs.rainfallDelta}%)</span>
            </div>
          </div>
        </div>

        <div className={`glass-panel p-4 rounded-2xl border ${aqiStyle.border} ${aqiStyle.glow} flex flex-col justify-between shadow-lg`}>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200">Air Quality Response</span>
            <Activity className={`w-4 h-4 ${aqiStyle.text}`} />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-2">
              <span className="text-slate-400 line-through text-lg font-mono">
                {scenarioResult.baseline.aqi}
              </span>
              <span className="text-slate-400 text-sm">→</span>
              <span className={`text-3xl font-black font-mono ${aqiStyle.text}`}>
                {scenarioResult.simulated.aqi}
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${aqiStyle.bg} ${aqiStyle.text}`}>
                {scenarioResult.simulated.aqiCategory}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-300 mt-1 flex items-center gap-1">
              {scenarioResult.deltas.aqi >= 0 ? <TrendingUp className="w-3 h-3 text-rose-400" /> : <TrendingDown className="w-3 h-3 text-emerald-400" />}
              <span>
                {scenarioResult.deltas.aqi >= 0 ? `+${scenarioResult.deltas.aqi}` : scenarioResult.deltas.aqi} AQI Delta
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reactive Simulated Scenario Advisories */}
      <ClimateAdvisories
        advisories={scenarioResult.advisories}
        title="Simulated Climate Lifestyle & Safety Advisories"
      />

      <div className="glass-panel-highlight p-4 rounded-2xl border border-cyan-400/30 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
        <div className="text-xs">
          <span className="font-bold text-cyan-300 uppercase tracking-wider block mb-1">
            Simulated Ecological Impact Summary
          </span>
          <p className="text-slate-100 leading-relaxed font-medium">
            "{scenarioResult.narrative}"
          </p>
        </div>
      </div>

      <ScenarioComparisonChart data={comparisonData} />

      <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 text-xs text-slate-400 flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
        <p>
          <strong className="text-slate-200">Scientific Model Notice: </strong>
          This interactive workbench demonstrates microclimatic sensitivity via empirical thermodynamic approximations (Clausius-Clapeyron humidity-temperature coupling & wind scavenging models). It is intended for scenario stress-testing and not as an operational real-world forecast.
        </p>
      </div>
    </div>
  );
};
