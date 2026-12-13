import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  Sparkles,
  Sliders,
  Database,
  Lightbulb,
  Settings,
  HelpCircle,
  Activity,
} from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import type { NavigationPage } from '../../types/climate';

interface NavItem {
  id: NavigationPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'map', label: 'Climate Map', icon: MapPin },
  { id: 'prediction', label: 'AI Prediction', icon: Sparkles, badge: 'ML' },
  { id: 'scenario', label: 'What-If Lab', icon: Sliders },
  { id: 'historical', label: 'Historical Data', icon: Database },
  { id: 'insights', label: 'AI Insights', icon: Lightbulb },
];

export const ClimateSidebar: React.FC = () => {
  const { activePage, setActivePage, setIsSettingsOpen, setIsHelpOpen } = useClimate();

  return (
    <aside className="relative flex flex-col items-center justify-between w-16 md:w-20 py-6 glass-panel rounded-2xl md:rounded-3xl border border-white/10 shrink-0 z-20 select-none shadow-2xl">
      <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setActivePage('dashboard')}>
        <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-700/30 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-transform group-hover:scale-105">
          <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
        </div>
        <div className="hidden lg:flex flex-col items-center">
          <span className="text-[10px] font-black tracking-widest text-cyan-300">CLIMATE</span>
          <span className="text-[8px] font-bold tracking-widest text-teal-400/80 -mt-1">AI</span>
        </div>
      </div>

      <nav className="flex flex-col items-center gap-3 my-auto w-full px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <div key={item.id} className="relative group w-full flex justify-center">
              <button
                onClick={() => setActivePage(item.id)}
                className={`relative w-11 h-11 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                }`}
                aria-label={item.label}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                
                {isActive && (
                  <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-cyan-400 rounded-r-full shadow-[0_0_10px_#00e5ff]" />
                )}

                {item.badge && (
                  <span className="absolute -top-1 -right-1 px-1 py-0.2 bg-teal-500 text-[8px] font-bold text-slate-950 rounded-full leading-tight">
                    {item.badge}
                  </span>
                )}
              </button>

              <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900/95 border border-cyan-500/30 text-cyan-200 text-xs font-medium rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-xl backdrop-blur-md">
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-2 pt-2 border-t border-white/10 w-full px-2">
        <div className="relative group w-full flex justify-center">
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-all"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4 transition-transform group-hover:rotate-45" />
          </button>
          <div className="absolute left-full ml-3 px-3 py-1 bg-slate-900/95 border border-cyan-500/30 text-cyan-200 text-xs font-medium rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-xl backdrop-blur-md">
            System Settings
          </div>
        </div>

        <div className="relative group w-full flex justify-center">
          <button
            onClick={() => setIsHelpOpen(true)}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-all"
            aria-label="Help & Documentation"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 px-3 py-1 bg-slate-900/95 border border-cyan-500/30 text-cyan-200 text-xs font-medium rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-xl backdrop-blur-md">
            Climate Intelligence Guide
          </div>
        </div>
      </div>
    </aside>
  );
};
