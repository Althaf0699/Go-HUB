import { create } from 'zustand';

interface CarpoolFilterState {
  fromCity: string;
  toCity: string;
  date: string;
  seats: number;
  instantBookingOnly: boolean;
  maxPrice: number;
  setFilter: (key: keyof Omit<CarpoolFilterState, 'setFilter' | 'resetFilters'>, value: any) => void;
  resetFilters: () => void;
}

export const useCarpoolStore = create<CarpoolFilterState>((set) => ({
  fromCity: 'Bengaluru',
  toCity: 'Mysuru',
  date: new Date().toISOString().split('T')[0],
  seats: 1,
  instantBookingOnly: false,
  maxPrice: 1500,
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  resetFilters: () =>
    set({
      fromCity: 'Bengaluru',
      toCity: 'Mysuru',
      date: new Date().toISOString().split('T')[0],
      seats: 1,
      instantBookingOnly: false,
      maxPrice: 1500,
    }),
}));
