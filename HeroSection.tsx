import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { HERO_CONTENT } from '../data/agencyData';
import { DigitalSphereCanvas } from '../components/DigitalSphereCanvas';
import { MagneticButton } from '../components/MagneticButton';

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [glowPos, setGlowPos] = useState({ x: 50, y: 38 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-[#050816]"
    >
      {/* Subtle architectural grid & ambient gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-agency-grid opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.08) 38%, transparent 72%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-[#2563EB]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/30 bg-[#0B1020]/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] shadow-[0_0_28px_rgba(56,189,248,0.16)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38BDF8]" />
              </span>
              <span>{HERO_CONTENT.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem] font-bold tracking-tight text-white leading-[1.06]"
            >
              Transforming Ideas Into{' '}
              <span className="text-gradient-agency">Digital Experiences.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg text-[#94A3B8] leading-relaxed"
            >
              {HERO_CONTENT.subheadline}
            </motion.p>

            {/* Primary & Secondary Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#services" variant="primary">
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                <span>{HERO_CONTENT.secondaryCta}</span>
              </MagneticButton>
            </motion.div>

            {/* Discipline Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-11 pt-7 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#94A3B8]"
            >
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Custom Websites</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>Digital Wedding Invitations</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Creative Brand Solutions</span>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Visual Stage + Floating UI Mockups */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative h-[380px] sm:h-[470px] lg:h-[540px] flex items-center justify-center"
          >
            {/* Central 3D Interactive Sphere */}
            <div className="relative h-full w-full max-w-[540px]">
              <DigitalSphereCanvas />
            </div>

            {/* Floating UI Mockup 1: Web Architecture */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute top-6 left-0 xl:-left-4 w-52 rounded-2xl glass-panel p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  UI Engine
                </span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB]" />
                <div className="h-1.5 w-full rounded-full bg-white/10" />
                <div className="grid grid-cols-3 gap-1.5 pt-1">
                  <div className="h-8 rounded-lg bg-[#2563EB]/25 border border-[#38BDF8]/20" />
                  <div className="h-8 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/20" />
                  <div className="h-8 rounded-lg bg-white/5 border border-white/10" />
                </div>
              </div>
            </motion.div>

            {/* Floating UI Mockup 2: Digital Wedding Invitation Card */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [7, -7, 7] }}
              transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute bottom-8 right-0 xl:-right-2 w-56 rounded-2xl glass-panel p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-[#8B5CF6]/30"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/30 to-[#2563EB]/30 border border-[#8B5CF6]/40">
                  <Sparkles className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Digital E-Invitations</div>
                  <div className="text-[11px] text-[#94A3B8]">Animated &amp; WhatsApp Ready</div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#050816]/80 px-3 py-2 border border-white/10 text-[11px]">
                <span className="text-[#94A3B8]">Save The Date</span>
                <span className="font-semibold text-[#38BDF8]">Interactive</span>
              </div>
            </motion.div>

            {/* Floating Tech Chip */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:flex absolute top-14 right-4 items-center gap-2 rounded-full glass-panel px-3.5 py-2 border-[#38BDF8]/30 shadow-lg"
            >
              <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-white tracking-wide">
                Modern Web Stack
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
