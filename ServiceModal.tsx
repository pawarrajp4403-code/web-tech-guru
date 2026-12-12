import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import type { ServiceItem } from '../data/agencyData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onEnquire }) => {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1020] p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] max-h-[90vh] overflow-y-auto"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full bg-[#2563EB]/25 blur-3xl"
            />
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#38BDF8]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.code}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-white"
                  >
                    {service.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service details"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-[#94A3B8] hover:text-white hover:border-white/25 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {service.description}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#050816]/65 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                    Included Solutions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {service.offerings.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#050816]/65 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5CF6]">
                      What You Receive
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Ideal For
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-medium text-white">
                      {service.idealFor}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-white transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onEnquire(service.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:brightness-110 transition-all"
                >
                  <span>Enquire About This Service</span>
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
