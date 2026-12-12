import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Lightbulb, MapPin, Palette } from 'lucide-react';
import { ABOUT_CONTENT, BUSINESS_CONFIG } from '../data/agencyData';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { SectionHeading } from '../components/SectionHeading';

const PILLAR_ICONS = {
  neon: Palette,
  electric: Lightbulb,
  violet: Cpu,
};

const PILLAR_ACCENTS = {
  neon: 'from-[#38BDF8]/25 to-[#2563EB]/5 border-[#38BDF8]/30 text-[#38BDF8]',
  electric: 'from-[#2563EB]/25 to-[#8B5CF6]/5 border-[#2563EB]/35 text-[#38BDF8]',
  violet: 'from-[#8B5CF6]/25 to-[#2563EB]/5 border-[#8B5CF6]/30 text-[#A78BFA]',
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#050816] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Web Tech Solutions"
          title={ABOUT_CONTENT.heading}
        />

        {/* Narrative + Studio Identity Card */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#94A3B8] leading-relaxed"
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'text-lg sm:text-xl text-white/95 font-medium leading-relaxed'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-3xl glass-panel p-6 sm:p-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#2563EB]/25 blur-3xl"
            />
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#38BDF8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.location}</span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
              </h3>

              <p className="text-sm text-[#94A3B8] leading-relaxed">
                From local enterprises and hospitality brands to memorable family celebrations, we
                engineer websites and digital invitations with international design standards and
                direct personal collaboration.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-[#050816]/75 p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">Studio Root</div>
                  <div className="mt-1 text-sm font-semibold text-white">Kagal, Kolhapur</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#050816]/75 p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">Focus</div>
                  <div className="mt-1 text-sm font-semibold text-white">Web &amp; Digital Craft</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Highlight Cards: 01 Creativity, 02 Innovation, 03 Technology */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ABOUT_CONTENT.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.accent];
            const accentClass = PILLAR_ACCENTS[pillar.accent];
            return (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl glass-panel glass-panel-hover p-7 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-6 font-display text-6xl font-bold text-white/[0.04] group-hover:text-[#38BDF8]/10 transition-colors"
                >
                  {pillar.number}
                </div>

                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br border ${accentClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#38BDF8]">
                  CORE PILLAR
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  {pillar.number} — {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">{pillar.summary}</p>
              </motion.article>
            );
          })}
        </div>

        {/* Animated Agency Foundation Statistics (Factual, Non-Fabricated) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 rounded-3xl border border-white/10 bg-[#0B1020]/75 p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2563EB]/10 via-transparent to-[#8B5CF6]/10"
          />
          <div className="relative z-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.metrics.map((metric) => (
              <div
                key={metric.id}
                className="relative sm:border-l sm:first:border-l-0 border-white/10 sm:pl-6 sm:first:pl-0"
              >
                <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gradient-static">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    padZero={metric.padZero}
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-white">{metric.label}</div>
                <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
