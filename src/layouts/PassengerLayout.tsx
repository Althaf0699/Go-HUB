import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAuthStore } from '../stores/useAuthStore';
import {
  Compass,
  MapPin,
  Clock,
  Car,
  Users,
  CreditCard,
  Bell,
  LogOut,
  ChevronRight,
  Shield,
  Zap,
} from 'lucide-react';

export const PassengerLayout: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const menuItems = [
    { label: 'Book City Ride', path: '/passenger/book', icon: Zap, badge: 'Rapido Style' },
    { label: 'Intercity Carpool', path: '/passenger/carpool', icon: Users, badge: 'BlaBlaCar' },
    { label: 'My Bookings', path: '/passenger/rides', icon: Clock },
    { label: 'Safety & Emergency', path: '/safety', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Passenger App Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BrandLogo size="sm" />
            <span className="hidden sm:inline-block h-5 w-px bg-slate-200" />
            <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
              Passenger Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/driver">
              <Button variant="outline" size="sm" className="hidden md:flex text-xs font-bold border-amber-300 text-amber-900 bg-amber-50 hover:bg-amber-100">
                Switch to Driver Mode
              </Button>
            </Link>

            <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-green ring-2 ring-white" />
            </button>

            {/* User Profile Pill */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-brand-yellow/30 border border-brand-yellow text-brand-navy font-bold flex items-center justify-center text-sm">
                {user?.name ? user.name.charAt(0) : 'P'}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-none">{user?.name || 'Aarav Sharma'}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[10px] text-emerald-600 font-semibold">★ 4.9 Passenger</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="p-1.5 h-auto text-slate-400 hover:text-red-600">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Sub-Tabs */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-brand-yellow text-brand-navy' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
};
