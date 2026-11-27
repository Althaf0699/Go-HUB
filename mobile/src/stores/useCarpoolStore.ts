import { create } from 'zustand';
import { CarpoolRide } from '../types';

interface CarpoolFilterState {
  fromCity: string;
  toCity: string;
  date: string;
  seats: number;
  instantBookingOnly: boolean;
  maxPrice: number;
  bookedRideIds: string[];
  publishedRides: CarpoolRide[];
  setFilter: <K extends keyof Omit<CarpoolFilterState, 'setFilter' | 'resetFilters' | 'markBooked' | 'addPublishedRide'>>(
    key: K,
    value: CarpoolFilterState[K]
  ) => void;
  markBooked: (rideId: string) => void;
  addPublishedRide: (ride: CarpoolRide) => void;
  resetFilters: () => void;
}

export const useCarpoolStore = create<CarpoolFilterState>((set) => ({
  fromCity: 'Bengaluru',
  toCity: 'Mysuru',
  date: new Date().toISOString().split('T')[0],
  seats: 1,
  instantBookingOnly: false,
  maxPrice: 1500,
  bookedRideIds: [],
  publishedRides: [],
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  markBooked: (rideId) =>
    set((state) => ({
      bookedRideIds: state.bookedRideIds.includes(rideId)
        ? state.bookedRideIds
        : [...state.bookedRideIds, rideId],
    })),
  addPublishedRide: (ride) =>
    set((state) => ({
      publishedRides: [ride, ...state.publishedRides],
    })),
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
