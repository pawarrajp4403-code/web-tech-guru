import React from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { BrandLogo } from '../components/BrandLogo';
import { BUSINESS_CONFIG, FOOTER_NAV_LINKS } from '../data/agencyData';

export const FooterSection: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#050816] pt-16 pb-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo showTagline />
            <p className="max-w-md text-sm text-[#94A3B8] leading-relaxed">
              {BUSINESS_CONFIG.footerDescription}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#94A3B8]">
              <MapPin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Connect Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Connect With Us
            </h3>
            <div className="mt-4 space-y-3">
              {/* WhatsApp */}
              <a
                href={BUSINESS_CONFIG.socialLinks.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-white hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              {/* Email */}
              {BUSINESS_CONFIG.officialEmail ? (
                <a
                  href={`mailto:${BUSINESS_CONFIG.officialEmail}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white hover:border-[#38BDF8]/45 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.officialEmail}</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#94A3B8] hover:border-[#38BDF8]/45 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Email Enquiry Form</span>
                  </span>
                  <span className="text-[11px] text-[#38BDF8]">Configure email</span>
                </a>
              )}

              {/* Instagram */}
              {BUSINESS_CONFIG.socialLinks.instagram ? (
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white hover:border-[#8B5CF6]/50 transition-colors"
                >
                  <InstagramIcon className="h-4 w-4 text-[#A78BFA]" />
                  <span>Instagram</span>
                </a>
              ) : (
                <div
                  title="Add official Instagram URL in src/data/agencyData.ts"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-4 py-3 text-sm text-[#94A3B8]/80"
                >
                  <span className="inline-flex items-center gap-3">
                    <InstagramIcon className="h-4 w-4 text-[#A78BFA]/70" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-[11px] text-[#94A3B8]/70">Placeholder slot</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>{BUSINESS_CONFIG.copyright}</p>
          <p className="text-center sm:text-right">
            Crafted in {BUSINESS_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
};
