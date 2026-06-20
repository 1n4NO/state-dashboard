import { create } from 'zustand';
import type { StateData } from '../data/types';

export type DrillLevel = 'india' | 'state';
export type SelectedYear = 2014 | 2019 | 2024;

export interface SelectedAC {
  ac_name: string;
  pc_name: string;
  ac_no: number;
  dist?: string;
}

interface DashboardState {
  level: DrillLevel;
  selectedRegion: string | null;
  selectedYear: SelectedYear;
  searchTerm: string;
  hoveredState: string | null;
  stateDetail: StateData | null;
  selectedAC: SelectedAC | null;      // AC clicked in StateMap
  setLevel: (level: DrillLevel) => void;
  setSelectedRegion: (region: string | null) => void;
  setSelectedYear: (year: SelectedYear) => void;
  setSearchTerm: (term: string) => void;
  setHoveredState: (name: string | null) => void;
  setStateDetail: (data: StateData | null) => void;
  setSelectedAC: (ac: SelectedAC | null) => void;
  reset: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  level: 'india',
  selectedRegion: null,
  selectedYear: 2024,
  searchTerm: '',
  hoveredState: null,
  stateDetail: null,
  selectedAC: null,
  setLevel: (level) => set({ level }),
  setSelectedRegion: (region) => set({ selectedRegion: region }),
  setSelectedYear: (year) => set({ selectedYear: year }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setHoveredState: (name) => set({ hoveredState: name }),
  setStateDetail: (data) => set({ stateDetail: data }),
  setSelectedAC: (ac) => set({ selectedAC: ac }),
  reset: () => set({ level: 'india', selectedRegion: null, stateDetail: null, selectedAC: null, searchTerm: '' }),
}));
