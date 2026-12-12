import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0B1020]/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.12)] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
