import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'whatsapp';
  className?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  target,
  rel,
  disabled = false,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.16, y: dy * 0.18 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] disabled:opacity-55 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#8B5CF6] text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.65)] hover:shadow-[0_14px_38px_-6px_rgba(56,189,248,0.55)] border border-white/15',
    secondary:
      'bg-[#0B1020]/75 text-white border border-white/15 hover:border-[#38BDF8]/55 hover:bg-[#0B1020] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md',
    whatsapp:
      'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold shadow-[0_10px_28px_-8px_rgba(16,185,129,0.5)] hover:shadow-[0_14px_34px_-6px_rgba(16,185,129,0.65)] border border-emerald-300/40',
  }[variant];

  const innerContent = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-flex"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return innerContent;
};
