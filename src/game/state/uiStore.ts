import { create } from 'zustand';

export type TabKey = 'story' | 'skills' | 'inventory' | 'map' | 'menu';

interface UIState {
  selectedTab: TabKey;
  setSelectedTab: (tab: TabKey) => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedTab: 'story',
  setSelectedTab: (tab) => set({ selectedTab: tab }),
}));
