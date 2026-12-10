import React from 'react';
import { Link } from 'react-router-dom';

interface SectionBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionBadge: React.FC<SectionBadgeProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`relative inline-flex items-center gap-2.5 rounded-full border border-amber-500/25 bg-[#12151c]/90 px-4 py-1.5 text-xs font-medium text-zinc-200 shadow-[0_0_20px_rgba(245,158,11,0.12)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative flex h-2 w-2 items-center justify-center"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-55" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
      </span>
      <span className="flex items-center gap-2">{children}</span>
    </div>
  );
};

export const BrandLogo: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <Link
    to="/"
    onClick={onClick}
    className="group inline-flex items-center gap-2.5 text-base font-medium tracking-tight text-zinc-100 transition-opacity hover:opacity-95"
  >
    <span className="flex items-center gap-1" aria-hidden="true">
      <span className="h-4 w-1.5 -skew-x-[24deg] rounded-full bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.65)] transition-transform duration-300 group-hover:scale-y-110" />
      <span className="h-4 w-1.5 -skew-x-[24deg] rounded-full bg-gradient-to-b from-amber-400 to-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.55)] transition-transform duration-300 group-hover:scale-y-110" />
    </span>
    <span className="font-display">
      <span className="text-zinc-200">Build with </span>
      <span className="font-bold text-white">Mairaj Zafar</span>
    </span>
  </Link>
);
