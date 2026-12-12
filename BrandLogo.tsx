import React from 'react';

interface BrandLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ showTagline = false, size = 'md' }) => {
  const iconBoxClass = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-xl"
      aria-label="WEB TECH SOLUTIONS Home"
    >
      <div
        className={`relative ${iconBoxClass} flex items-center justify-center rounded-xl bg-[#0B1020] border border-white/15 shadow-[0_0_24px_rgba(37,99,235,0.28)] group-hover:border-[#38BDF8]/60 transition-colors duration-300`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#38BDF8]/20 via-[#2563EB]/15 to-[#8B5CF6]/25 opacity-75 group-hover:opacity-100 transition-opacity"
        />
        <svg
          viewBox="0 0 64 64"
          className="relative z-10 h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="nav-wts-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M12 20L20.5 44L28 26.5L35.5 44L44 20"
            stroke="url(#nav-wts-grad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="21" r="3.6" fill="#38BDF8" />
          <path d="M46.5 31.5H53.5" stroke="#8B5CF6" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M50 31.5V44" stroke="#38BDF8" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-sm sm:text-base font-bold tracking-[0.12em] text-white group-hover:text-[#38BDF8] transition-colors">
          WEB TECH SOLUTIONS
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-[#94A3B8]">
            We Build Your Digital Future.
          </span>
        )}
      </div>
    </a>
  );
};
