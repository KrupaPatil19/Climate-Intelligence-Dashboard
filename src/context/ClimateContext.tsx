import React, { createContext, useContext, useState, useMemo } from 'react';
import type { CityId, NavigationPage, CityClimateSnapshot } from '../types/climate';
import { climateDataService } from '../services/climateDataService';

interface ClimateContextValue {
  activeCityId: CityId;
  setActiveCityId: (id: CityId) => void;
  activePage: NavigationPage;
  setActivePage: (page: NavigationPage) => void;
  activeSnapshot: CityClimateSnapshot;
  allSnapshots: CityClimateSnapshot[];
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  isHelpOpen: boolean;
  setIsHelpOpen: (open: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  atmosphereIntensity: number;
  setAtmosphereIntensity: (val: number) => void;
}

const ClimateContext = createContext<ClimateContextValue | undefined>(undefined);

export const ClimateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeCityId, setActiveCityId] = useState<CityId>('mumbai');
  const [activePage, setActivePage] = useState<NavigationPage>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [atmosphereIntensity, setAtmosphereIntensity] = useState(0.85);

  const allSnapshots = useMemo(() => {
    return climateDataService.getAllSnapshots();
  }, []);

  const activeSnapshot = useMemo(() => {
    return climateDataService.getCitySnapshot(activeCityId);
  }, [activeCityId]);

  return (
    <ClimateContext.Provider
      value={{
        activeCityId,
        setActiveCityId,
        activePage,
        setActivePage,
        activeSnapshot,
        allSnapshots,
        isSettingsOpen,
        setIsSettingsOpen,
        isHelpOpen,
        setIsHelpOpen,
        isNotificationsOpen,
        setIsNotificationsOpen,
        searchQuery,
        setSearchQuery,
        atmosphereIntensity,
        setAtmosphereIntensity,
      }}
    >
      {children}
    </ClimateContext.Provider>
  );
};

export function useClimate() {
  const context = useContext(ClimateContext);
  if (!context) {
    throw new Error('useClimate must be used within a ClimateProvider');
  }
  return context;
}
