import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { useAuthStore } from '../../stores/useAuthStore';
import { Phone, ArrowRight, ShieldCheck, Check, Sparkles } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAs } = useAuthStore();
  const [phoneNumber, setPhoneNumber] = React.useState('9876543210');
  const [step, setStep] = React.useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = React.useState('4920');

  const handleRoleSelect = (role: 'passenger' | 'driver' | 'admin') => {
    loginAs(role);
    if (role === 'passenger') navigate('/passenger');
    else if (role === 'driver') navigate('/driver');
    else navigate('/admin');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    handleRoleSelect('passenger');
  };

  return (
    <Card className="border-slate-200 shadow-xl bg-white rounded-3xl">
      <CardContent className="p-8 space-y-6">
        <div>
          <Badge variant="yellow" className="mb-2">Unified Mobility Access</Badge>
          <h2 className="text-2xl font-bold font-display text-brand-navy">Welcome to GOHOP</h2>
          <p className="text-xs text-slate-500 mt-1">
            Sign in to access your city rides, carpools, or driver portal.
          </p>
        </div>

        {/* Quick Demo Role Switcher for instant testing */}
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-2">
          <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Quick One-Click Demo Logins:
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleRoleSelect('passenger')}
              className="py-1.5 px-2 rounded-xl text-xs font-bold bg-white text-brand-navy border border-amber-300 hover:bg-amber-100 shadow-sm"
            >
              Passenger
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect('driver')}
              className="py-1.5 px-2 rounded-xl text-xs font-bold bg-white text-brand-navy border border-amber-300 hover:bg-amber-100 shadow-sm"
            >
              Driver
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect('admin')}
              className="py-1.5 px-2 rounded-xl text-xs font-bold bg-white text-brand-navy border border-amber-300 hover:bg-amber-100 shadow-sm"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Standard Phone / OTP Form */}
        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">
                Mobile Number
              </label>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                  +91
                </span>
                <Input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter 10-digit mobile"
                  required
                />
              </div>
            </div>

            <Button variant="primary" type="submit" className="w-full h-11 font-bold">
              Send OTP Verification Code
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-600 uppercase">
                  Enter 4-Digit OTP
                </label>
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-xs text-brand-navy font-semibold hover:underline"
                >
                  Change Number
                </button>
              </div>
              <Input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={4}
                className="text-center text-lg tracking-widest font-mono font-bold"
                required
              />
              <p className="text-[11px] text-emerald-600 font-medium mt-1">
                Demo OTP autofilled: 4920
              </p>
            </div>

            <Button variant="primary" type="submit" className="w-full h-11 font-bold">
              Verify & Enter GOHOP
            </Button>
          </form>
        )}

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Don't have an account yet? </span>
          <Link to="/auth/register" className="font-bold text-brand-navy hover:underline">
            Register here
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
