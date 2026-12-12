import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '../components/SocialIcons';
import { FOUNDERS, type FounderProfile } from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';

const FounderAvatar: React.FC<{ founder: FounderProfile }> = ({ founder }) => {
  const detectedPhoto =
    typeof __FOUNDER_PHOTOS__ !== 'undefined' ? __FOUNDER_PHOTOS__[founder.id] : null;
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(detectedPhoto) && !imgError;

  return (
    <div className="relative mx-auto h-36 w-36 flex items-center justify-center">
      {/* Animated Conic Gradient Outline */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#38BDF8,#2563EB,#8B5CF6,#38BDF8)] p-[2.5px] animate-spin-slow opacity-85 group-hover:opacity-100 transition-opacity"
      >
        <div className="h-full w-full rounded-full bg-[#050816]" />
      </div>

      {/* Circular Portrait or Elegant Initials Placeholder */}
      <div className="relative z-10 h-[132px] w-[132px] overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-[#0B1020] via-[#0B1020] to-[#17203F] flex items-center justify-center">
        {showImage && detectedPhoto ? (
          <img
            src={detectedPhoto}
            alt={`${founder.name} — ${founder.role}`}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            title={`Upload portrait at ${founder.photoPath}`}
            className="flex flex-col items-center justify-center text-center select-none px-2"
          >
            <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-gradient-static">
              {founder.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="relative py-24 sm:py-32 bg-[#050816] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Founding Team"
          title="Meet The Minds Behind The Vision."
          subtitle="Three passionate minds building meaningful digital experiences."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {FOUNDERS.map((founder, index) => {
            const socialItems = [
              {
                key: 'linkedin',
                label: 'LinkedIn',
                href: founder.social.linkedin,
                Icon: LinkedInIcon,
              },
              {
                key: 'instagram',
                label: 'Instagram',
                href: founder.social.instagram,
                Icon: InstagramIcon,
              },
              {
                key: 'github',
                label: 'GitHub',
                href: founder.social.github,
                Icon: GitHubIcon,
              },
            ];

            return (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl glass-panel glass-panel-hover p-7 sm:p-8 text-center overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 inset-x-10 h-40 rounded-full bg-gradient-to-r from-[#2563EB]/20 via-[#38BDF8]/15 to-[#8B5CF6]/20 blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"
                />

                <div className="relative z-10">
                  <FounderAvatar founder={founder} />

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-bold text-white">
                    {founder.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#38BDF8]">{founder.role}</p>

                  {/* Focus Badges */}
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {founder.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#94A3B8]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  {/* Direct Phone */}
                  <div className="mt-5 flex items-center justify-center">
                    <a
                      href={`tel:+91${founder.phone}`}
                      className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-[#38BDF8] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span className="font-medium tracking-wide">{founder.displayPhone}</span>
                    </a>
                  </div>
                </div>

                <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-4">
                  {/* WhatsApp Contact Button */}
                  <a
                    href={founder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500/90 to-teal-500/90 px-4 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-6px_rgba(16,185,129,0.45)] hover:brightness-110 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp {founder.name.split(' ')[0]}</span>
                  </a>

                  {/* Social Media Placeholder Slots */}
                  <div className="flex items-center justify-center gap-2.5">
                    {socialItems.map(({ key, label, href, Icon }) =>
                      href ? (
                        <a
                          key={key}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${founder.name} on ${label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-white transition-colors"
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          key={key}
                          title={`${label} profile slot — configure in src/data/agencyData.ts`}
                          aria-label={`${label} profile pending setup`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-dashed border-white/12 bg-white/[0.02] text-[#94A3B8]/45 cursor-default"
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
