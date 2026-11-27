import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { useRideStore } from '../../stores/useRideStore';
import { CITY_RIDE_OPTIONS } from '../../services/mockData';
import { formatCurrency } from '../../utils/formatters';
import {
  MapPin,
  Navigation,
  Clock,
  ShieldCheck,
  CheckCircle,
  Loader2,
  XCircle,
  Phone,
  MessageSquare,
  Bike,
} from 'lucide-react';

export const BookRidePage: React.FC = () => {
  const {
    pickup,
    dropoff,
    selectedRideType,
    status,
    activeRideId,
    setPickup,
    setDropoff,
    setSelectedRideType,
    requestRide,
    cancelRide,
  } = useRideStore();

  const [pickupText, setPickupText] = React.useState(pickup?.address || 'MG Road Metro, Bengaluru');
  const [dropoffText, setDropoffText] = React.useState(dropoff?.address || 'Koramangala 5th Block');

  const selectedOption = CITY_RIDE_OPTIONS.find((o) => o.id === selectedRideType) || CITY_RIDE_OPTIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Control Column: Booking inputs & vehicle options */}
      <div className="lg:col-span-5 space-y-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-display text-brand-navy">Book Urban Ride</h2>
              <Badge variant="yellow" className="text-xs">
                Rapido Mode
              </Badge>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase block mb-1">Pickup</label>
                <Input
                  icon={<MapPin className="w-4 h-4 text-emerald-600" />}
                  value={pickupText}
                  onChange={(e) => setPickupText(e.target.value)}
                  placeholder="Enter pickup location"
                  disabled={status !== 'idle'}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase block mb-1">Destination</label>
                <Input
                  icon={<Navigation className="w-4 h-4 text-amber-500" />}
                  value={dropoffText}
                  onChange={(e) => setDropoffText(e.target.value)}
                  placeholder="Enter dropoff location"
                  disabled={status !== 'idle'}
                />
              </div>
            </div>

            {/* Vehicle Selection List */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold text-slate-500 uppercase block">Available Vehicles</label>
              {CITY_RIDE_OPTIONS.map((opt) => {
                const isSelected = opt.id === selectedRideType;
                return (
                  <div
                    key={opt.id}
                    onClick={() => status === 'idle' && setSelectedRideType(opt.id)}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-brand-yellow bg-amber-50/50 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-lg">
                        {opt.id === 'bike' && '🏍️'}
                        {opt.id === 'auto' && '🛺'}
                        {opt.id === 'cab_economy' && '🚗'}
                        {opt.id === 'cab_premium' && '🚘'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900">{opt.title}</h4>
                          <span className="text-[10px] text-slate-500 font-medium">{opt.estimatedTimeMin} mins away</span>
                        </div>
                        <p className="text-[11px] text-slate-500">{opt.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-base text-brand-navy">{formatCurrency(opt.basePrice + 35)}</span>
                      <span className="block text-[10px] text-emerald-600 font-semibold">No surge</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="pt-2">
              {status === 'idle' ? (
                <Button
                  variant="primary"
                  onClick={requestRide}
                  className="w-full h-12 text-base font-bold shadow-md shadow-amber-400/20"
                >
                  Confirm & Request {selectedOption.title}
                </Button>
              ) : (
                <Button
                  variant="destructive"
                  onClick={cancelRide}
                  className="w-full h-12 text-base font-bold"
                >
                  <XCircle className="w-5 h-5 mr-2" />
                  Cancel Ride Request
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column: Live Simulated Map & Status Interface */}
      <div className="lg:col-span-7 space-y-6">
        <Card className="border-slate-200 overflow-hidden shadow-sm">
          {/* Simulated Interactive Mobility Map */}
          <div className="relative h-80 bg-slate-900 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Route path line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                d="M 150 200 Q 300 80, 520 180"
                fill="none"
                stroke="#FFCC00"
                strokeWidth="4"
                strokeDasharray="6 6"
                className="animate-pulse"
              />
            </svg>

            {/* Pickup pin */}
            <div className="absolute left-[140px] top-[180px] flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-lg animate-bounce">
                A
              </div>
              <span className="bg-white/90 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded shadow mt-1">
                Pickup
              </span>
            </div>

            {/* Dropoff pin */}
            <div className="absolute right-[140px] top-[160px] flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-brand-yellow text-brand-navy flex items-center justify-center font-bold text-xs shadow-lg">
                B
              </div>
              <span className="bg-white/90 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded shadow mt-1">
                Dropoff
              </span>
            </div>

            {/* Simulated Live Vehicle Marker */}
            <div className="absolute left-[320px] top-[120px] p-2 bg-brand-navy text-brand-yellow border-2 border-brand-yellow rounded-full shadow-xl">
              <Bike className="w-5 h-5" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">Estimated Travel Time: <strong>18 mins</strong> (6.4 km)</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-1 rounded">Live Traffic Normal</span>
            </div>
          </div>

          <CardContent className="p-6">
            {status === 'idle' && (
              <div className="text-center py-6 space-y-2">
                <p className="font-bold text-brand-navy text-base">Ready for your trip?</p>
                <p className="text-xs text-slate-500">
                  Select your vehicle type and click Confirm to connect with nearby pilots.
                </p>
              </div>
            )}

            {status === 'searching' && (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-6 h-6 text-brand-yellow animate-spin" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-navy">Contacting nearby pilots...</h4>
                    <p className="text-xs text-slate-500">Matching with top-rated drivers around your location.</p>
                  </div>
                </div>

                {/* Simulated Assigned Driver Card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand-yellow text-slate-950 font-extrabold flex items-center justify-center text-lg">
                      VS
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold">Matched Pilot</p>
                      <h4 className="font-bold text-sm text-brand-navy">Vikram Singh</h4>
                      <p className="text-xs text-amber-600 font-medium">★ 4.88 • 850+ rides</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-900">KA 05 EQ 4192</p>
                    <p className="text-[11px] text-slate-500">Bajaj Pulsar 150</p>
                    <Badge variant="success" className="text-[10px] mt-1">OTP: 4920</Badge>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
