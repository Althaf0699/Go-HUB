import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { ShieldCheck, Lock, PhoneCall, AlertTriangle, UserCheck, HeartHandshake } from 'lucide-react';

export const SafetyPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <div className="text-center space-y-3">
        <Badge variant="success">Safety First</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-brand-navy">
          Your Safety is Our Highest Priority
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto text-sm">
          From verified driver partners to 24x7 emergency response and live trip tracking with family.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200">
          <CardContent className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy">100% Verified Co-passengers</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every driver and carpool traveler must complete strict government identity and mobile authentication before booking.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardContent className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy">24x7 Emergency SOS</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              One-touch emergency button connects immediately to local law enforcement and our dedicated safety rapid response team.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardContent className="p-6 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy">Women-Only Carpool Option</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Female passengers can choose rides offered exclusively by verified female drivers and travel with complete peace of mind.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
