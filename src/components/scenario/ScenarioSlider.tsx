import React from 'react';

interface ScenarioSliderProps {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (val: number) => void;
  onReset: () => void;
  colorClass?: string;
}

export const ScenarioSlider: React.FC<ScenarioSliderProps> = ({
  label,
  icon: Icon,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  onReset,
  colorClass = 'text-cyan-400',
}) => {
  const isModified = value !== 0;

  return (
    <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2 hover:border-white/15 transition-colors">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${colorClass}`} />
          <span className="font-semibold text-slate-200">{label}</span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`font-mono font-bold text-xs px-2 py-0.5 rounded-md ${
              isModified
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                : 'text-slate-400 bg-white/5'
            }`}
          >
            {value > 0 ? `+${value}` : value} {unit}
          </span>
          {isModified && (
            <button
              onClick={onReset}
              className="text-[9px] text-slate-400 hover:text-cyan-300 underline font-mono"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-mono text-slate-500">{min}{unit}</span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="flex-1 accent-cyan-400 cursor-pointer"
        />
        <span className="text-[10px] font-mono text-slate-500">+{max}{unit}</span>
      </div>
    </div>
  );
};
