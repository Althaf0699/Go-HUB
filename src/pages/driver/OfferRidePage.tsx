import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { MapPin, Navigation, Calendar, Users, DollarSign, CheckCircle2 } from 'lucide-react';

export const OfferRidePage: React.FC = () => {
  const [published, setPublished] = React.useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display text-white">Publish Interstate Carpool</h2>
        <p className="text-xs text-slate-400">Offer your empty seats, split highway fuel and meet fellow commuters.</p>
      </div>

      <Card className="bg-slate-950 border-slate-800 text-white">
        <CardContent className="p-6 space-y-5">
          {published ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Carpool Route Successfully Published!</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Your ride from <strong>Bengaluru to Mysuru</strong> is now live on the GOHOP passenger carpool directory.
              </p>
              <Button variant="primary" onClick={() => setPublished(false)}>
                Publish Another Route
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Departure Point</label>
                  <Input defaultValue="Silk Board, Bengaluru" className="bg-slate-900 border-slate-700 text-white" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Destination Point</label>
                  <Input defaultValue="Columbia Asia Hospital, Mysuru" className="bg-slate-900 border-slate-700 text-white" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Date</label>
                    <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="bg-slate-900 border-slate-700 text-white" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Time</label>
                    <Input type="time" defaultValue="06:30" className="bg-slate-900 border-slate-700 text-white" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Available Seats</label>
                    <Input type="number" defaultValue="3" min="1" max="6" className="bg-slate-900 border-slate-700 text-white" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-1">Price Per Seat (₹)</label>
                    <Input type="number" defaultValue="450" className="bg-slate-900 border-slate-700 text-white" />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  className="w-full h-12 text-base font-bold"
                  onClick={() => setPublished(true)}
                >
                  Publish Ride for Verified Passengers
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
