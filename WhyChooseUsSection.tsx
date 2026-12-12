import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeIndianRupee,
  Code2,
  Headphones,
  Palette,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';

const FEATURE_ICONS = [
  Palette,
  Smartphone,
  BadgeIndianRupee,
  Headphones,
  Code2,
  Sparkles,
];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-us" className="relative py-24 sm:py-32 bg-[#050816] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[#2563EB]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Advantage"
          title="Why Businesses Choose Us."
          subtitle="Thoughtful design, dependable engineering, and direct founder collaboration built around your goals."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl glass-panel glass-panel-hover p-7 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-[#38BDF8]/15 to-[#8B5CF6]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#2563EB]/20 to-[#8B5CF6]/20 text-[#38BDF8] group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#94A3B8]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
