import React from 'react';
import type { MetricType } from '../../types/climate';

interface MapLegendProps {
  selectedLayer: MetricType;
}

export const MapLegend: React.FC<MapLegendProps> = ({ selectedLayer }) => {
  const getLegendData = () => {
    switch (selectedLayer) {
      case 'temperature':
        return {
          title: 'Temperature (°C)',
          items: [
            { label: '< 22°C (Cool)', color: '#38bdf8' },
            { label: '22° - 28°C (Moderate)', color: '#00e5ff' },
            { label: '28° - 34°C (Warm)', color: '#14b8a6' },
            { label: '> 34°C (Hot)', color: '#f59e0b' },
          ],
        };
      case 'rainfall':
        return {
          title: 'Precipitation Level (mm)',
          items: [
            { label: '0 mm (Dry)', color: '#64748b' },
            { label: '0 - 15 mm (Light)', color: '#38bdf8' },
            { label: '15 - 45 mm (Moderate)', color: '#0284c7' },
            { label: '> 45 mm (Heavy Monsoon)', color: '#0369a1' },
          ],
        };
      case 'humidity':
        return {
          title: 'Relative Humidity (%)',
          items: [
            { label: '< 50% (Dry)', color: '#94a3b8' },
            { label: '50% - 70% (Comfortable)', color: '#14b8a6' },
            { label: '70% - 85% (High)', color: '#06b6d4' },
            { label: '> 85% (Very Humid/Monsoon)', color: '#0284c7' },
          ],
        };
      case 'aqi':
        return {
          title: 'Air Quality Index (AQI)',
          items: [
            { label: '0 - 50 (Good)', color: '#10b981' },
            { label: '51 - 100 (Moderate)', color: '#f59e0b' },
            { label: '101 - 200 (Sensitive)', color: '#f97316' },
            { label: '201+ (Unhealthy/Severe)', color: '#f43f5e' },
          ],
        };
    }
  };

  const legend = getLegendData();

  return (
    <div className="glass-panel p-3 rounded-2xl border border-white/10 flex flex-col gap-2 text-xs shadow-xl">
      <div className="font-bold text-white text-[11px] uppercase tracking-wider">
        {legend.title}
      </div>
      <div className="flex flex-col gap-1.5">
        {legend.items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-md shadow-sm shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[10px] text-slate-300 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
