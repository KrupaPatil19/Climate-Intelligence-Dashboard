import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, SlidersHorizontal, MapPin, ChevronDown, Check } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';
import { SUPPORTED_CITIES, CITIES_LIST } from '../../data/historicalClimateData';
import type { CityId } from '../../types/climate';

export const TopBar: React.FC = () => {
  const {
    activeCityId,
    setActiveCityId,
    activePage,
    setIsNotificationsOpen,
    atmosphereIntensity,
    setAtmosphereIntensity,
  } = useClimate();

  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = CITIES_LIST.filter(
    (c) =>
      c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.state.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard':
        return 'Climate Intelligence Dashboard';
      case 'map':
        return 'Interactive India Climate Map';
      case 'prediction':
        return 'AI Predictive Weather Engine';
      case 'scenario':
        return 'What-If Climate Scenario Lab';
      case 'historical':
        return 'Historical Meteorological Archive';
      case 'insights':
        return 'AI Comparative Climate Insights';
    }
  };

  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10 shrink-0 z-20">
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-widest text-cyan-400 uppercase">
            WELCOME
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
          <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span className="text-emerald-400 font-medium">SYSTEM OPERATIONAL</span>
          </span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto justify-end">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-all shadow-sm"
          >
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{SUPPORTED_CITIES[activeCityId].name}</span>
            <span className="text-slate-500 font-normal">({SUPPORTED_CITIES[activeCityId].state.split(' ')[0]})</span>
            <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isCityDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 glass-panel rounded-xl border border-cyan-500/30 p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="relative mb-2">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter cities..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                  autoFocus
                />
              </div>

              <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
                {filteredCities.map((city) => {
                  const isSelected = city.id === activeCityId;
                  return (
                    <button
                      key={city.id}
                      onClick={() => {
                        setActiveCityId(city.id as CityId);
                        setIsCityDropdownOpen(false);
                        setSearchFilter('');
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex flex-col text-left">
                        <span>{city.name}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{city.state}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400">
          <SlidersHorizontal className="w-3 h-3 text-cyan-400" />
          <span className="text-[10px] uppercase font-mono">Glow</span>
          <input
            type="range"
            min="0.3"
            max="1.0"
            step="0.05"
            value={atmosphereIntensity}
            onChange={(e) => setAtmosphereIntensity(parseFloat(e.target.value))}
            className="w-14 h-1 accent-cyan-400 cursor-pointer"
            title="Adjust Ambient Lighting"
          />
        </div>

        <button
          onClick={() => setIsNotificationsOpen(true)}
          className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 transition-colors"
          aria-label="Climate Alerts & Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00e5ff]" />
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-600/40 to-teal-500/40 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold text-xs shadow-[0_0_12px_rgba(0,229,255,0.2)]">
            AI
          </div>
        </div>
      </div>
    </header>
  );
};
