import { create } from 'zustand';
import { CityRideType, LocationPoint, RideStatus } from '../types';

interface RideState {
  pickup: LocationPoint | null;
  dropoff: LocationPoint | null;
  selectedRideType: CityRideType;
  status: RideStatus | 'idle';
  activeRideId: string | null;
  fareEstimate: number | null;
  setPickup: (location: LocationPoint | null) => void;
  setDropoff: (location: LocationPoint | null) => void;
  setSelectedRideType: (type: CityRideType) => void;
  requestRide: () => void;
  cancelRide: () => void;
  resetRide: () => void;
}

export const useRideStore = create<RideState>((set) => ({
  pickup: { address: 'Koramangala 4th Block, Bengaluru', city: 'Bengaluru', lat: 12.9352, lng: 77.6245 },
  dropoff: { address: 'Indiranagar 100ft Road, Bengaluru', city: 'Bengaluru', lat: 12.9784, lng: 77.6408 },
  selectedRideType: 'bike',
  status: 'idle',
  activeRideId: null,
  fareEstimate: 85,
  setPickup: (pickup) => set({ pickup }),
  setDropoff: (dropoff) => set({ dropoff }),
  setSelectedRideType: (selectedRideType) => {
    const baseFares: Record<CityRideType, number> = {
      bike: 45,
      auto: 75,
      cab_economy: 140,
      cab_premium: 220,
    };
    set({ selectedRideType, fareEstimate: baseFares[selectedRideType] });
  },
  requestRide: () => set({ status: 'searching', activeRideId: `gh_ride_${Date.now()}` }),
  cancelRide: () => set({ status: 'idle', activeRideId: null }),
  resetRide: () => set({ status: 'idle', activeRideId: null, pickup: null, dropoff: null }),
}));
