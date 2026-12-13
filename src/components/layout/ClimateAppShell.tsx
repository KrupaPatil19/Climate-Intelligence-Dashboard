import React from 'react';
import { useClimate } from '../../context/ClimateContext';
import { AtmosphericBackground } from './AtmosphericBackground';
import { ClimateSidebar } from './ClimateSidebar';
import { TopBar } from './TopBar';
import { DashboardView } from '../dashboard/DashboardView';
import { IndiaClimateMap } from '../map/IndiaClimateMap';
import { PredictionPanel } from '../prediction/PredictionPanel';
import { WhatIfSimulator } from '../scenario/WhatIfSimulator';
import { HistoricalTable } from '../historical/HistoricalTable';
import { AIInsightsPage } from '../insights/AIInsightsPage';
import { SettingsModal } from '../modals/SettingsModal';
import { NotificationsDrawer } from '../modals/NotificationsDrawer';
import { HelpModal } from '../modals/HelpModal';
import {
  LayoutDashboard,
  MapPin,
  Sparkles,
  Sliders,
  Database,
  Lightbulb,
} from 'lucide-react';
import type { NavigationPage } from '../../types/climate';

export const ClimateAppShell: React.FC = () => {
  const { activePage, setActivePage } = useClimate();

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardView />;
      case 'map':
        return <IndiaClimateMap />;
      case 'prediction':
        return <PredictionPanel />;
      case 'scenario':
        return <WhatIfSimulator />;
      case 'historical':
        return <HistoricalTable />;
      case 'insights':
        return <AIInsightsPage />;
      default:
        return <DashboardView />;
    }
  };

  const mobileNavItems: { id: NavigationPage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dash', icon: LayoutDashboard },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'prediction', label: 'ML', icon: Sparkles },
    { id: 'scenario', label: 'Lab', icon: Sliders },
    { id: 'historical', label: 'Data', icon: Database },
    { id: 'insights', label: 'AI', icon: Lightbulb },
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
      <AtmosphericBackground />

      <div className="relative w-full h-full max-w-[1720px] max-h-[960px] glass-panel rounded-3xl md:rounded-[36px] border border-white/10 shadow-glass overflow-hidden flex flex-col md:flex-row p-3 sm:p-4 md:p-6 gap-4 z-10">
        <div className="hidden md:flex shrink-0">
          <ClimateSidebar />
        </div>

        <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
          <TopBar />

          <main className="flex-1 overflow-y-auto overflow-x-hidden pt-4 pr-1 scrollbar-thin">
            {renderActivePage()}
          </main>

          <div className="md:hidden flex items-center justify-around py-2 px-1 glass-panel rounded-2xl border border-white/10 shrink-0 mt-2">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl transition-all ${
                    isActive ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[9px]">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <SettingsModal />
      <NotificationsDrawer />
      <HelpModal />
    </div>
  );
};
