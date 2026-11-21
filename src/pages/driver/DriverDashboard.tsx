import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { formatCurrency } from '../../utils/formatters';
import {
  TrendingUp,
  Award,
  Navigation,
  Clock,
  CheckCircle,
  PhoneCall,
  DollarSign,
  MapPin,
  Car,
  Bell,
} from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  const [activeRequest, setActiveRequest] = React.useState<boolean>(true);

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-950 border-slate-800 text-white">
          <CardContent className="p-5">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Today's Earnings</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-extrabold font-display text-brand-yellow">₹1,840</span>
              <span className="text-xs text-emerald-400 font-semibold">+18% vs yesterday</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">9 trips completed today</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800 text-white">
          <CardContent className="p-5">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Pilot Rating</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-extrabold font-display text-white">★ 4.88</span>
              <Badge variant="success" className="text-[10px]">Top Tier</Badge>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Based on 630 rides</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800 text-white">
          <CardContent className="p-5">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Hours Online</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-extrabold font-display text-white">5h 20m</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Target: 8h daily</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 border-slate-800 text-white">
          <CardContent className="p-5">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Platform Commission</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-extrabold font-display text-emerald-400">0%</span>
              <span className="text-xs text-slate-400">Subscription Plan</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Keep 100% of ride fares</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Ride Dispatch Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-display text-white">Incoming Ride Requests</h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Radar Active (Koramangala 3km)
            </span>
          </div>

          {activeRequest ? (
            <Card className="bg-slate-950 border-2 border-brand-yellow text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-yellow text-slate-950 px-3 py-1 font-extrabold text-xs rounded-bl-xl">
                NEW REQUEST (24s)
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-yellow/20 text-brand-yellow flex items-center justify-center font-bold text-xl">
                    🏍️
                  </div>
                  <div>
                    <h4 className="font-bold text-base">GOHOP Bike Trip Request</h4>
                    <p className="text-xs text-slate-400">Passenger: Neha Verma (★ 4.9)</p>
                  </div>
                </div>

                <div className="space-y-2 py-3 border-y border-slate-800 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-200">Pickup (0.8 km away)</p>
                      <p className="text-xs text-slate-400">Koramangala Sony World Signal</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Navigation className="w-4 h-4 text-brand-yellow mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-200">Destination (5.2 km trip)</p>
                      <p className="text-xs text-slate-400">MG Road Metro Gate 2</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-2xl font-extrabold font-display text-brand-yellow">₹95</span>
                    <span className="text-xs text-slate-400 ml-1.5">(Cashless / UPI)</span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveRequest(false)}
                      className="border-slate-700 text-slate-300 hover:text-white"
                    >
                      Decline
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => alert('Ride Accepted! Navigation started.')}
                      className="font-bold px-6"
                    >
                      Accept Ride
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-slate-950 border-slate-800 text-white p-8 text-center">
              <p className="text-slate-400 text-sm">Waiting for incoming trip requests...</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveRequest(true)}
                className="mt-4 border-slate-700 text-xs"
              >
                Simulate New Request
              </Button>
            </Card>
          )}
        </div>

        {/* Right Scheduled Carpool Routes Offered */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-display text-white">Your Scheduled Carpools</h3>
          </div>

          <Card className="bg-slate-950 border-slate-800 text-white">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="yellow" className="text-[10px]">Tomorrow 06:00 AM</Badge>
                <span className="text-xs text-emerald-400 font-bold">2/3 Seats Booked</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Bengaluru → Chennai</h4>
                <p className="text-xs text-slate-400">Route: Via Hosur & Krishnagiri (340 km)</p>
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Estimated Fuel Recovery:</span>
                <span className="font-bold text-brand-yellow text-sm">₹1,560</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
