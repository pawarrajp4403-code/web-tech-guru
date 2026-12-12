import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Globe, Sparkles, Wand2 } from 'lucide-react';
import { SERVICES_CONTENT, type ServiceItem } from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS = {
  electric: Globe,
  violet: Sparkles,
  neon: Wand2,
};

const SERVICE_THEME = {
  electric: {
    glow: 'from-[#2563EB]/25 via-[#38BDF8]/10 to-transparent',
    borderHover: 'hover:border-[#38BDF8]/45',
    badge: 'border-[#2563EB]/40 bg-[#2563EB]/15 text-[#38BDF8]',
    iconBox: 'bg-[#2563EB]/20 border-[#38BDF8]/35 text-[#38BDF8]',
  },
  violet: {
    glow: 'from-[#8B5CF6]/25 via-[#2563EB]/10 to-transparent',
    borderHover: 'hover:border-[#8B5CF6]/45',
    badge: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]',
    iconBox: 'bg-[#8B5CF6]/20 border-[#8B5CF6]/35 text-[#C4B5FD]',
  },
  neon: {
    glow: 'from-[#38BDF8]/25 via-[#8B5CF6]/10 to-transparent',
    borderHover: 'hover:border-[#38BDF8]/45',
    badge: 'border-[#38BDF8]/35 bg-[#38BDF8]/15 text-[#38BDF8]',
    iconBox: 'bg-[#38BDF8]/15 border-[#38BDF8]/35 text-[#38BDF8]',
  },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-[#0B1020]/60 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[640px] rounded-full bg-[#2563EB]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Core Services"
          title={SERVICES_CONTENT.heading}
          subtitle={SERVICES_CONTENT.subtitle}
        />

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {SERVICES_CONTENT.items.map((service, index) => {
            const Icon = SERVICE_ICONS[service.accent];
            const theme = SERVICE_THEME[service.accent];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col justify-between rounded-3xl glass-panel ${theme.borderHover} p-7 sm:p-8 transition-all duration-300 overflow-hidden shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)] hover:shadow-[0_24px_60px_-15px_rgba(37,99,235,0.28)]`}
              >
                {/* Hover Top Radial Wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${theme.iconBox} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-[0.16em] ${theme.badge}`}
                    >
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="my-6 h-px bg-white/10" />

                  <ul className="space-y-2.5">
                    {service.offerings.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.06] border border-white/10">
                          <Check className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="w-full inline-flex items-center justify-between rounded-2xl border border-white/15 bg-[#050816]/80 px-5 py-3.5 text-sm font-semibold text-white group-hover:border-[#38BDF8]/50 group-hover:bg-gradient-to-r group-hover:from-[#2563EB]/30 group-hover:to-[#8B5CF6]/30 transition-all duration-300 cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
