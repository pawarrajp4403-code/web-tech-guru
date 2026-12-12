import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ClipboardList, Code, Compass, Rocket, SlidersHorizontal } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';

const STEP_ICONS = [ClipboardList, Compass, Code, SlidersHorizontal, Rocket];

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 bg-[#0B1020]/65 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Workflow"
          title="From Idea To Reality."
          subtitle="A clear, collaborative five-stage engineering process built for speed, transparency, and refined results."
        />

        {/* Desktop Horizontal Timeline (lg+) */}
        <div className="mt-16 hidden lg:block relative">
          {/* Connecting Base Line & Animated Progress Beam */}
          <div
            aria-hidden="true"
            className="absolute top-9 left-[10%] right-[10%] h-[2px] bg-white/10 overflow-hidden rounded-full"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#8B5CF6]"
            />
          </div>

          <div className="grid grid-cols-5 gap-5">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className="relative flex flex-col items-center text-center cursor-pointer group"
                >
                  {/* Step Node */}
                  <div
                    className={`relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'border-[#38BDF8] bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] text-white shadow-[0_0_32px_rgba(56,189,248,0.5)] scale-105'
                        : 'border-white/15 bg-[#050816] text-[#38BDF8] group-hover:border-[#38BDF8]/50'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  {/* Card Body */}
                  <div
                    className={`mt-6 w-full flex-1 rounded-3xl p-5 text-left transition-all duration-300 glass-panel ${
                      isActive
                        ? 'border-[#38BDF8]/45 shadow-[0_18px_45px_-18px_rgba(37,99,235,0.45)]'
                        : 'border-white/10'
                    }`}
                  >
                    <div className="text-[11px] font-bold tracking-[0.18em] text-[#38BDF8]">
                      {item.step}
                    </div>
                    <h3 className="mt-2 font-heading text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#94A3B8] leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-start gap-2 text-[11px] font-medium text-white/90">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{item.outcome}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline (< lg) */}
        <div className="mt-12 lg:hidden relative pl-8 sm:pl-10 space-y-6">
          <div
            aria-hidden="true"
            className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#38BDF8] via-[#2563EB] to-[#8B5CF6] opacity-60"
          />

          {PROCESS_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length];
            return (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative rounded-3xl glass-panel p-5 sm:p-6"
              >
                <div className="absolute -left-[33px] sm:-left-[39px] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#38BDF8] bg-[#050816] text-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.45)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="text-[11px] font-bold tracking-[0.18em] text-[#38BDF8]">
                  {item.step}
                </div>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
                <div className="mt-3.5 flex items-center gap-2 text-xs font-medium text-white/90">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>{item.outcome}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
