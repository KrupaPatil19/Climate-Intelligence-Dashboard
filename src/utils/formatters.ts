import type { AQICategory } from '../types/climate';

export function formatTemp(celsius: number): string {
  return `${Math.round(celsius * 10) / 10}°C`;
}

export function formatRainfall(mm: number): string {
  return `${Math.round(mm * 10) / 10} mm`;
}

export function formatWind(kmh: number): string {
  return `${Math.round(kmh * 10) / 10} km/h`;
}

export function formatHumidity(pct: number): string {
  return `${Math.round(pct)}%`;
}

export function getAQIColor(category: AQICategory): {
  bg: string;
  text: string;
  border: string;
  glow: string;
  dot: string;
} {
  switch (category) {
    case 'Good':
      return {
        bg: 'bg-emerald-500/15',
        text: 'text-emerald-400',
        border: 'border-emerald-500/30',
        glow: 'shadow-[0_0_15px_rgba(16,185,129,0.35)]',
        dot: 'bg-emerald-400',
      };
    case 'Moderate':
      return {
        bg: 'bg-amber-500/15',
        text: 'text-amber-400',
        border: 'border-amber-500/30',
        glow: 'shadow-[0_0_15px_rgba(245,158,11,0.35)]',
        dot: 'bg-amber-400',
      };
    case 'Unhealthy for Sensitive Groups':
      return {
        bg: 'bg-orange-500/15',
        text: 'text-orange-400',
        border: 'border-orange-500/30',
        glow: 'shadow-[0_0_15px_rgba(249,115,22,0.35)]',
        dot: 'bg-orange-400',
      };
    case 'Unhealthy':
      return {
        bg: 'bg-rose-500/15',
        text: 'text-rose-400',
        border: 'border-rose-500/30',
        glow: 'shadow-[0_0_15px_rgba(244,63,94,0.35)]',
        dot: 'bg-rose-400',
      };
    case 'Very Unhealthy':
      return {
        bg: 'bg-purple-500/15',
        text: 'text-purple-400',
        border: 'border-purple-500/30',
        glow: 'shadow-[0_0_15px_rgba(168,85,247,0.35)]',
        dot: 'bg-purple-400',
      };
    case 'Severe':
      return {
        bg: 'bg-red-600/20',
        text: 'text-red-300',
        border: 'border-red-500/40',
        glow: 'shadow-[0_0_20px_rgba(220,38,38,0.5)]',
        dot: 'bg-red-400',
      };
  }
}
