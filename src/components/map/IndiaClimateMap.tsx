import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Thermometer,
  CloudRain,
  Droplets,
  Activity,
  Maximize2,
  Sparkles,
  ArrowRight,
  Umbrella,
  Sun,
  Wind,
} from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { MetricType } from '../../types/climate';
import { SUPPORTED_CITIES } from '../../data/historicalClimateData';
import { MapLegend } from './MapLegend';
import { formatTemp, formatRainfall, formatHumidity } from '../../utils/formatters';

function createCustomMarkerIcon(
  cityName: string,
  value: string,
  isSelected: boolean,
  color: string
) {
  const html = `
    <div style="
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform: translate(-50%, -50%);
      cursor: pointer;
    ">
      <div style="
        background: ${isSelected ? 'rgba(0, 229, 255, 0.95)' : 'rgba(8, 28, 38, 0.9)'};
        color: ${isSelected ? '#03090e' : '#ffffff'};
        border: 2px solid ${isSelected ? '#00e5ff' : color};
        padding: 4px 8px;
        border-radius: 12px;
        font-family: 'Outfit', sans-serif;
        font-size: 11px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 0 20px ${color}80, 0 8px 16px rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        gap: 4px;
        transition: all 0.2s ease;
      ">
        <span>${cityName}</span>
        <span style="
          background: ${isSelected ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)'};
          padding: 1px 4px;
          border-radius: 6px;
          color: ${isSelected ? '#03090e' : color};
          font-weight: 800;
        ">${value}</span>
      </div>
      <div style="
        width: 8px;
        height: 8px;
        background: ${color};
        transform: rotate(45deg);
        margin-top: -4px;
        box-shadow: 0 0 8px ${color};
      "></div>
      ${
        isSelected
          ? `<div style="
              position: absolute;
              bottom: -6px;
              width: 14px;
              height: 14px;
              border-radius: 50%;
              background: #00e5ff;
              opacity: 0.5;
              animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
            "></div>`
          : ''
      }
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-marker',
    iconSize: [80, 40],
    iconAnchor: [40, 20],
  });
}

const MapController: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  React.useEffect(() => {
    map.flyTo(center, 5.5, { duration: 1.2 });
  }, [center, map]);
  return null;
};

export const IndiaClimateMap: React.FC = () => {
  const { activeCityId, setActiveCityId, allSnapshots, setActivePage } = useClimate();
  const [selectedLayer, setSelectedLayer] = useState<MetricType>('temperature');

  const activeCity = SUPPORTED_CITIES[activeCityId];
  const activeSnap = allSnapshots.find((s) => s.city.id === activeCityId) || allSnapshots[0];

  const mapCenter: [number, number] = [21.5, 78.9];

  const getLayerValue = (snap: (typeof allSnapshots)[0]) => {
    switch (selectedLayer) {
      case 'temperature':
        return { val: `${Math.round(snap.latest.tempAvg)}°C`, color: '#00e5ff' };
      case 'rainfall':
        return { val: `${Math.round(snap.latest.rainfall)}mm`, color: '#38bdf8' };
      case 'humidity':
        return { val: `${snap.latest.humidity}%`, color: '#14b8a6' };
      case 'aqi':
        return { val: `${snap.latest.aqi}`, color: snap.latest.aqi > 200 ? '#f43f5e' : '#f59e0b' };
    }
  };

  const getAdvisoryIcon = (type: string) => {
    switch (type) {
      case 'umbrella':
        return <Umbrella className="w-3 h-3 text-sky-400" />;
      case 'heat':
        return <Sun className="w-3 h-3 text-amber-400" />;
      case 'humidity':
        return <Droplets className="w-3 h-3 text-teal-400" />;
      case 'cold':
        return <Wind className="w-3 h-3 text-cyan-400" />;
      default:
        return <Activity className="w-3 h-3 text-rose-400" />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full min-h-[560px]">
      <div className="relative flex-1 rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl flex flex-col">
        <div className="absolute top-4 left-4 z-[500] flex items-center gap-1.5 glass-panel p-1.5 rounded-2xl border border-white/15 shadow-xl">
          <button
            onClick={() => setSelectedLayer('temperature')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedLayer === 'temperature'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_#00e5ff]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temperature</span>
          </button>

          <button
            onClick={() => setSelectedLayer('rainfall')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedLayer === 'rainfall'
                ? 'bg-sky-500 text-slate-950 shadow-[0_0_12px_#38bdf8]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rainfall</span>
          </button>

          <button
            onClick={() => setSelectedLayer('humidity')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedLayer === 'humidity'
                ? 'bg-teal-500 text-slate-950 shadow-[0_0_12px_#14b8a6]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>Humidity</span>
          </button>

          <button
            onClick={() => setSelectedLayer('aqi')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedLayer === 'aqi'
                ? 'bg-amber-500 text-slate-950 shadow-[0_0_12px_#f59e0b]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>AQI</span>
          </button>
        </div>

        <div className="absolute bottom-4 left-4 z-[500] max-w-xs">
          <MapLegend selectedLayer={selectedLayer} />
        </div>

        <MapContainer
          center={mapCenter}
          zoom={5}
          minZoom={4}
          maxZoom={9}
          scrollWheelZoom={true}
          style={{ width: '100%', height: '100%', minHeight: '440px', background: '#05131b' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          <MapController center={activeCity.coordinates} />

          {allSnapshots.map((snap) => {
            const isSelected = snap.city.id === activeCityId;
            const layerInfo = getLayerValue(snap);
            const markerIcon = createCustomMarkerIcon(
              snap.city.name,
              layerInfo.val,
              isSelected,
              layerInfo.color
            );

            return (
              <Marker
                key={snap.city.id}
                position={snap.city.coordinates}
                icon={markerIcon}
                eventHandlers={{
                  click: () => setActiveCityId(snap.city.id),
                }}
              />
            );
          })}
        </MapContainer>
      </div>

      <div className="w-full lg:w-84 xl:w-96 glass-panel p-5 rounded-3xl border border-white/10 flex flex-col justify-between gap-4 shadow-2xl shrink-0 overflow-y-auto max-h-[800px]">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">
                Spatial Node Inspection
              </span>
              <h3 className="text-2xl font-black text-white">{activeSnap.city.name}</h3>
              <p className="text-xs text-slate-400">{activeSnap.city.state} • {activeSnap.city.elevation}</p>
            </div>
            <span className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
              <Maximize2 className="w-4 h-4" />
            </span>
          </div>

          <div className="text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
            <span className="font-semibold text-cyan-300">{activeSnap.city.climateZone}: </span>
            {activeSnap.city.description}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Temp Range</div>
              <div className="text-base font-bold text-white mt-0.5">
                {formatTemp(activeSnap.latest.tempAvg)}
              </div>
              <div className="text-[10px] text-slate-400">
                L: {activeSnap.latest.tempMin}° / H: {activeSnap.latest.tempMax}°
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Precipitation</div>
              <div className="text-base font-bold text-sky-400 mt-0.5">
                {formatRainfall(activeSnap.latest.rainfall)}
              </div>
              <div className="text-[10px] text-slate-400">
                Annual: {activeSnap.stats.totalAnnualRainfall} mm
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Relative Humidity</div>
              <div className="text-base font-bold text-teal-400 mt-0.5">
                {formatHumidity(activeSnap.latest.humidity)}
              </div>
              <div className="text-[10px] text-slate-400">
                Clouds: {activeSnap.latest.cloudCover}%
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Air Quality (AQI)</div>
              <div className="text-base font-bold text-amber-400 mt-0.5">
                {activeSnap.latest.aqi}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {activeSnap.latest.aqiCategory}
              </div>
            </div>
          </div>

          {/* Actionable Advisories Strip */}
          {activeSnap.advisories && activeSnap.advisories.length > 0 && (
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-1.5">
              <span className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1 font-mono">
                <Sparkles className="w-3 h-3" />
                <span>Station Action Advisories:</span>
              </span>
              <div className="flex flex-col gap-1">
                {activeSnap.advisories.map((adv) => (
                  <div key={adv.id} className="text-[11px] text-slate-200 flex items-start gap-1.5">
                    <span className="mt-0.5 shrink-0">{getAdvisoryIcon(adv.type)}</span>
                    <span><strong>{adv.badgeLabel}:</strong> {adv.recommendation}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs text-cyan-200 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p className="leading-snug">
              {activeSnap.aiInsightQuote}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
          <button
            onClick={() => setActivePage('dashboard')}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:brightness-110 transition-all"
          >
            <span>Open Main Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={() => setActivePage('prediction')}
            className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Generate AI Forecast</span>
          </button>
        </div>
      </div>
    </div>
  );
};
