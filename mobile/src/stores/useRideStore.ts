import { create } from 'zustand';
import { CityRideType, LocationPoint, RideStatus } from '../types';
import { cancelRideApi, requestRide as requestRideApi } from '../services/api';

interface RideState {
  pickup: LocationPoint | null;
  dropoff: LocationPoint | null;
  selectedRideType: CityRideType;
  status: RideStatus | 'idle';
  activeRideId: string | null;
  rideCode: string | null;
  otpCode: string;
  fareEstimate: number | null;
  setPickup: (location: LocationPoint | null) => void;
  setDropoff: (location: LocationPoint | null) => void;
  setSelectedRideType: (type: CityRideType) => void;
  requestRide: () => Promise<void>;
  cancelRide: () => Promise<void>;
  resetRide: () => void;
}

const BASE_FARES: Record<CityRideType, number> = {
  bike: 70,
  auto: 85,
  cab_economy: 125,
  cab_premium: 175,
};

export const useRideStore = create<RideState>((set, get) => ({
  pickup: {
    address: 'Koramangala 4th Block, Bengaluru',
    city: 'Bengaluru',
    lat: 12.9352,
    lng: 77.6245,
  },
  dropoff: {
    address: 'Indiranagar 100ft Road, Bengaluru',
    city: 'Bengaluru',
    lat: 12.9784,
    lng: 77.6408,
  },
  selectedRideType: 'bike',
  status: 'idle',
  activeRideId: null,
  rideCode: null,
  otpCode: '4920',
  fareEstimate: 70,
  setPickup: (pickup) => set({ pickup }),
  setDropoff: (dropoff) => set({ dropoff }),
  setSelectedRideType: (selectedRideType) => {
    set({ selectedRideType, fareEstimate: BASE_FARES[selectedRideType] });
  },
  requestRide: async () => {
    const { pickup, dropoff, selectedRideType } = get();
    set({ status: 'searching' });
    const res: any = await requestRideApi({
      pickup_address: pickup?.address || 'MG Road Metro, Bengaluru',
      pickup_lat: pickup?.lat ?? 12.9756,
      pickup_lng: pickup?.lng ?? 77.6066,
      dropoff_address: dropoff?.address || 'Koramangala 5th Block',
      dropoff_lat: dropoff?.lat ?? 12.9352,
      dropoff_lng: dropoff?.lng ?? 77.6245,
      vehicle_type: selectedRideType,
    });
    set({
      status: 'searching',
      activeRideId: res?.id || `gh_ride_${Date.now()}`,
      rideCode: res?.ride_code || 'GH-84920',
      otpCode: res?.otp_code || '4920',
    });
  },
  cancelRide: async () => {
    const { activeRideId } = get();
    if (activeRideId) {
      await cancelRideApi(activeRideId).catch(() => null);
    }
    set({ status: 'idle', activeRideId: null, rideCode: null });
  },
  resetRide: () =>
    set({
      status: 'idle',
      activeRideId: null,
      rideCode: null,
      pickup: null,
      dropoff: null,
    }),
}));
