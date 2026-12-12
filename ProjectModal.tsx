import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Monitor, Smartphone, Sparkles, X } from 'lucide-react';
import type { PortfolioProject } from '../data/agencyData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (project: PortfolioProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewportMode('desktop');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1020] shadow-[0_30px_100px_rgba(0,0,0,0.85)] max-h-[92vh] overflow-y-auto"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B1020]/95 backdrop-blur-xl px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-amber-300">
                  {project.label}
                </span>
                <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-semibold text-[#38BDF8]">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label="Preview device viewport"
                  className="inline-flex rounded-full border border-white/10 bg-[#050816] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      viewportMode === 'mobile'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-[#94A3B8] hover:text-white hover:border-white/25 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Interactive Device Showcase */}
              <div className="flex justify-center rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-6">
                <div
                  className={`transition-all duration-300 overflow-hidden rounded-2xl border border-white/15 bg-[#0B1020] shadow-2xl ${
                    viewportMode === 'mobile' ? 'w-full max-w-[330px]' : 'w-full'
                  }`}
                >
                  {/* Simulated Browser / Phone Top Chrome */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#050816]/90 px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                      demo-preview.webtechsolutions
                    </div>
                    <span className="text-[10px] font-semibold text-amber-300">DEMO</span>
                  </div>

                  {/* Artwork & Live UI Concept Overlay */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8] border border-white/15">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {project.category}
                        </span>
                        <h4 className="mt-2 font-heading text-lg sm:text-2xl font-bold text-white">
                          {project.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.mockupStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-xl border border-white/15 bg-[#050816]/80 backdrop-blur-md px-3 py-1.5"
                          >
                            <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                              {stat.label}
                            </div>
                            <div className="text-xs font-semibold text-white">{stat.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Narrative & Specs */}
              <div className="grid gap-6 md:grid-cols-5">
                <div className="md:col-span-3 space-y-4">
                  <div>
                    <h3 id="project-modal-title" className="font-heading text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                      {project.fullDescription}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs text-amber-200/90">
                    <strong>Note:</strong> This showcase item is an agency-built{' '}
                    <span className="font-semibold">DEMO PROJECT</span> created to demonstrate design
                    direction, interactive layout craft, and responsive functionality.
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-[#050816]/70 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                      Key Capabilities Demonstrated
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <span className="text-xs text-[#94A3B8]">
                  Want a tailored version of this concept for your brand or event?
                </span>
                <button
                  type="button"
                  onClick={() => onRequestSimilar(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:brightness-110 transition-all"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
