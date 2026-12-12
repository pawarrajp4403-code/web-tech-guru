import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32 bg-[#0B1020]/65 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-[#2563EB]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio Gallery"
          title="Selected Creative Works."
          subtitle="Explore the digital experiences we create."
        />

        {/* Animated Category Filters */}
        <div
          role="tablist"
          aria-label="Filter demo projects by category"
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-white border border-white/10 bg-[#050816]/60'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] shadow-[0_8px_24px_rgba(37,99,235,0.45)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Transparent Demo Clarification Banner */}
        <div className="mt-6 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-1.5 text-xs text-amber-200/90">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>
              All showcased concepts below are agency-designed{' '}
              <strong className="font-semibold text-amber-200">DEMO PROJECTS</strong> illustrating
              our capability and craft.
            </span>
          </p>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-3xl glass-panel glass-panel-hover"
              >
                {/* Browser Frame Mockup Preview */}
                <div className="relative overflow-hidden border-b border-white/10 bg-[#050816]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#050816]/90 px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-rose-400/75" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
                    </div>
                    <span className="rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-amber-300">
                      {project.label}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/25 to-transparent opacity-85" />

                    <div className="absolute left-4 bottom-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-[#050816]/80 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-[#38BDF8]">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Copy & CTA */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#2563EB]/20 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-gradient-to-r hover:from-[#2563EB] hover:to-[#8B5CF6] hover:border-transparent transition-all duration-300 cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
