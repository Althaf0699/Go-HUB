import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { useAuthStore } from '../../stores/useAuthStore';
import { ShieldCheck, UserCheck } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAs } = useAuthStore();
  const [role, setRole] = React.useState<'passenger' | 'driver'>('passenger');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs(role);
    navigate(role === 'passenger' ? '/passenger' : '/driver');
  };

  return (
    <Card className="border-slate-200 shadow-xl bg-white rounded-3xl">
      <CardContent className="p-8 space-y-5">
        <div>
          <Badge variant="yellow" className="mb-2">New Account</Badge>
          <h2 className="text-2xl font-bold font-display text-brand-navy">Join GOHOP Mobility</h2>
          <p className="text-xs text-slate-500 mt-1">
            Instant sign-up with verified identity for safe commutes.
          </p>
        </div>

        {/* Role toggle */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setRole('passenger')}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              role === 'passenger'
                ? 'bg-white text-brand-navy shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            I am a Passenger
          </button>
          <button
            type="button"
            onClick={() => setRole('driver')}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              role === 'driver'
                ? 'bg-white text-brand-navy shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            I want to Drive / Share
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Full Legal Name</label>
            <Input defaultValue="Rohan Patel" placeholder="As on Govt ID" required />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Mobile Number</label>
            <Input defaultValue="9823456789" placeholder="10-digit mobile" required />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Email Address</label>
            <Input type="email" defaultValue="rohan.patel@example.com" placeholder="Email" required />
          </div>

          <Button variant="primary" type="submit" className="w-full h-11 font-bold mt-2">
            Create Account & Continue
          </Button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Already registered? </span>
          <Link to="/auth/login" className="font-bold text-brand-navy hover:underline">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
