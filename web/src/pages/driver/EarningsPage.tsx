import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { formatCurrency } from '../../utils/formatters';
import { DollarSign, ArrowUpRight, Download, CreditCard } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export const EarningsPage: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', earnings: 1420 },
    { day: 'Tue', earnings: 1680 },
    { day: 'Wed', earnings: 1350 },
    { day: 'Thu', earnings: 1890 },
    { day: 'Fri', earnings: 2450 },
    { day: 'Sat', earnings: 2800 },
    { day: 'Sun', earnings: 2100 },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-white">Driver Earnings & Direct Payouts</h2>
          <p className="text-xs text-slate-400">Weekly net revenue and instant UPI bank withdrawal.</p>
        </div>
        <Button variant="primary" size="sm" className="font-bold">
          <Download className="w-4 h-4 mr-1.5" /> Instant Bank Payout (₹4,250)
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-slate-950 border-slate-800 text-white p-5">
          <span className="text-xs text-slate-400">Available Balance</span>
          <p className="text-3xl font-extrabold text-brand-yellow mt-1">₹4,250</p>
          <span className="text-[10px] text-emerald-400">Instant UPI transfer ready</span>
        </Card>
        <Card className="bg-slate-950 border-slate-800 text-white p-5">
          <span className="text-xs text-slate-400">Total This Week</span>
          <p className="text-3xl font-extrabold text-white mt-1">₹13,690</p>
          <span className="text-[10px] text-slate-400">54 trips total</span>
        </Card>
        <Card className="bg-slate-950 border-slate-800 text-white p-5">
          <span className="text-xs text-slate-400">Fuel Savings (Carpool)</span>
          <p className="text-3xl font-extrabold text-emerald-400 mt-1">₹3,400</p>
          <span className="text-[10px] text-slate-400">From 2 highway runs</span>
        </Card>
      </div>

      {/* Recharts Weekly Breakdown */}
      <Card className="bg-slate-950 border-slate-800 text-white p-6">
        <h3 className="font-bold text-base mb-4 font-display">Daily Earnings Trend (Current Week)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '0.75rem' }}
                formatter={(val: number) => [`₹${val}`, 'Earnings']}
              />
              <Bar dataKey="earnings" fill="#FFCC00" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
