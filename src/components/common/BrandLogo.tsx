import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'yellow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
  showTagline = false,
}) => {
  const sizeMap = {
    sm: { text: 'text-xl', badge: 'text-[9px] px-1 py-0.2', icon: 'h-6 w-6' },
    md: { text: 'text-2xl', badge: 'text-[10px] px-1.5 py-0.5', icon: 'h-8 w-8' },
    lg: { text: 'text-3xl', badge: 'text-xs px-2 py-0.5', icon: 'h-10 w-10' },
    xl: { text: 'text-4xl', badge: 'text-xs px-2 py-1', icon: 'h-12 w-12' },
  };

  const isLight = variant === 'light';

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 font-display font-extrabold tracking-tight group ${className}`}>
      {/* Dynamic Hop/Motion Arrow Vehicle Emblem */}
      <div className="relative flex items-center justify-center">
        <div className="w-9 h-9 rounded-xl bg-brand-yellow flex items-center justify-center shadow-md shadow-amber-400/20 group-hover:scale-105 transition-transform duration-200">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 text-brand-navy"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Speed hop trails & motion chevron */}
            <path
              d="M13 3L4 14H12L11 21L20 10H12L13 3Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
        </span>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={sizeMap[size].text}>
            <span className={isLight ? 'text-white' : 'text-brand-navy'}>GO</span>
            <span className="text-brand-yellow-dark">HOP</span>
          </span>
          <span className={`font-semibold uppercase tracking-wider rounded-md font-sans ${sizeMap[size].badge} ${
            isLight
              ? 'bg-white/10 text-brand-yellow border border-white/20'
              : 'bg-brand-yellow/20 text-brand-navy border border-brand-yellow/30'
          }`}>
            Mobility
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] font-medium tracking-normal mt-0.5 ${
            isLight ? 'text-slate-300' : 'text-slate-500'
          }`}>
            City Rides & Intercity Carpooling
          </span>
        )}
      </div>
    </Link>
  );
};
