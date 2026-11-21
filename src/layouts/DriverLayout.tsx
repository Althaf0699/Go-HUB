import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAuthStore } from '../stores/useAuthStore';
import {
  Car,
  TrendingUp,
  MapPin,
  Calendar,
  ShieldCheck,
  Power,
  Users,
  Bell,
  DollarSign,
  Award,
} from 'lucide-react';

export const DriverLayout: React.FC = () => {
  const [isOnline, setIsOnline] = React.useState(true);
  const location = useLocation();
  const { user } = useAuthStore();

  const driverLinks = [
    { label: 'Driver Cockpit', path: '/driver', icon: TrendingUp },
    { label: 'Offer Interstate Carpool', path: '/driver/offer-ride', icon: Users, badge: 'New Route' },
    { label: 'Earnings & Payouts', path: '/driver/earnings', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Top Driver Header */}
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" size="sm" />
            <span className="hidden sm:inline-block h-5 w-px bg-slate-800" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow bg-brand-yellow/10 border border-brand-yellow/20 px-2.5 py-1 rounded-md">
                Driver Partner
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Duty Toggle (Online / Offline) */}
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                isOnline
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
              <span>{isOnline ? 'ONLINE & ACCEPTING' : 'OFFLINE'}</span>
            </button>

            <Link to="/passenger">
              <Button variant="outline" size="sm" className="hidden md:flex text-xs border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800">
                Passenger View
              </Button>
            </Link>

            <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-brand-yellow text-slate-950 font-extrabold flex items-center justify-center">
                {user?.name ? user.name.charAt(0) : 'D'}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold leading-tight">{user?.name || 'Vikram Singh'}</p>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-yellow">
                  <span>★ 4.85 Super Driver</span>
                  <span>•</span>
                  <span className="text-slate-400">Tata Nexon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Driver Sub Navigation */}
      <div className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 py-2 overflow-x-auto">
            {driverLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-yellow text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-1.5 py-0.2 rounded font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Driver Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
};
