import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Clock, MapPin, Navigation, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const RideHistoryPage: React.FC = () => {
  const history = [
    {
      id: 'GH-84920',
      type: 'City Ride (Bike)',
      origin: 'Indiranagar 100ft Rd',
      destination: 'Sony World Signal, Koramangala',
      date: 'Today, 10:15 AM',
      amount: 65,
      driver: 'Vikram S.',
      status: 'Completed',
    },
    {
      id: 'GH-77218',
      type: 'Carpool (Sedan)',
      origin: 'Bengaluru (Silk Board)',
      destination: 'Mysuru (Suburban Bus Stand)',
      date: 'Yesterday, 04:30 PM',
      amount: 420,
      driver: 'Sanjay H.',
      status: 'Completed',
    },
    {
      id: 'GH-63910',
      type: 'City Ride (Auto)',
      origin: 'Cubbon Park Metro',
      destination: 'MG Road Trinity',
      date: '18 Nov 2026',
      amount: 55,
      driver: 'Ramesh K.',
      status: 'Completed',
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-brand-navy">My Trips & Invoices</h2>
          <p className="text-xs text-slate-500">View past city rides and highway carpools</p>
        </div>
      </div>

      <div className="space-y-3">
        {history.map((trip) => (
          <Card key={trip.id} className="border-slate-200 hover:shadow-sm transition-shadow">
            <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="yellow" className="text-[10px]">
                    {trip.type}
                  </Badge>
                  <span className="text-xs text-slate-400 font-mono">#{trip.id}</span>
                  <span className="text-xs text-slate-500">• {trip.date}</span>
                </div>

                <div className="text-xs text-slate-700 space-y-1">
                  <p className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {trip.origin}
                  </p>
                  <p className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    {trip.destination}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                <div className="text-right">
                  <span className="text-lg font-extrabold text-brand-navy">{formatCurrency(trip.amount)}</span>
                  <Badge variant="success" className="text-[10px] block mt-0.5">
                    {trip.status}
                  </Badge>
                </div>
                <Button variant="outline" size="sm" className="text-xs font-semibold">
                  <FileText className="w-3.5 h-3.5 mr-1" /> Invoice
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
