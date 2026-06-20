import { create } from 'zustand';
import type { StateData } from '../data/types';

export type DrillLevel = 'india' | 'state';
export type SelectedYear = 2014 | 2019 | 2024;

interface DashboardState {
  level: DrillLevel;
  selectedRegion: string | null;   // GeoJSON NAME_1 of selected state
  selectedYear: SelectedYear;
  searchTerm: string;
  hoveredState: string | null;
  stateDetail: StateData | null;   // full data for selected state
  setLevel: (level: DrillLevel) => void;
  setSelectedRegion: (region: string | null) => void;
  setSelectedYear: (year: SelectedYear) => void;
  setSearchTerm: (term: string) => void;
  setHoveredState: (name: string | null) => void;
  setStateDetail: (data: StateData | null) => void;
  reset: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  level: 'india',
  selectedRegion: null,
  selectedYear: 2024,
  searchTerm: '',
  hoveredState: null,
  stateDetail: null,
  setLevel: (level) => set({ level }),
  setSelectedRegion: (region) => set({ selectedRegion: region }),
  setSelectedYear: (year) => set({ selectedYear: year }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setHoveredState: (name) => set({ hoveredState: name }),
  setStateDetail: (data) => set({ stateDetail: data }),
  reset: () => set({ level: 'india', selectedRegion: null, stateDetail: null, searchTerm: '' }),
}));
