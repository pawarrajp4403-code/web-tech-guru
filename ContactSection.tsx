import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_CONFIG, FOUNDERS, SERVICE_OPTIONS } from '../data/agencyData';
import { SectionHeading } from '../components/SectionHeading';
import {
  buildWhatsAppEnquiryUrl,
  submitEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryPayload,
  type SubmissionResult,
} from '../utils/submitEnquiry';

interface ContactSectionProps {
  prefill?: {
    service?: string;
    description?: string;
    nonce: number;
  };
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefill }) => {
  const [formData, setFormData] = useState<EnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    service: prefill?.service || SERVICE_OPTIONS[0],
    description: prefill?.description || '',
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (!prefill || prefill.nonce === 0) return;
    setFormData((prev) => ({
      ...prev,
      service: prefill.service || prev.service,
      description: prefill.description !== undefined ? prefill.description : prev.description,
    }));
  }, [prefill]);

  const handleFieldChange = (field: keyof EnquiryPayload, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (result) setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validateEnquiry(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult({
        ok: false,
        message: 'Please fix the highlighted fields before sending your enquiry.',
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    setResult(null);

    const response = await submitEnquiry(formData);
    setSubmitting(false);
    setResult(response);

    if (response.ok) {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        service: SERVICE_OPTIONS[0],
        description: '',
      });
    }
  };

  const primaryFounder = FOUNDERS[0];
  const whatsAppFallbackHref = buildWhatsAppEnquiryUrl(primaryFounder.phone, formData);

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#050816] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Start A Conversation"
          title="Have an Idea? Let's Build It Together."
          subtitle="Let's discuss your next digital project and create something extraordinary."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Founder Contacts, WhatsApp & Location Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Prominent WhatsApp Enquiry Card */}
            <div className="rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/12 via-[#0B1020] to-[#050816] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Fastest Response
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-white">
                    Direct WhatsApp Enquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">
                    Message any of our founders directly on WhatsApp to discuss pricing, timelines,
                    or custom ideas.
                  </p>
                </div>
              </div>

              <a
                href={whatsAppFallbackHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-8px_rgba(16,185,129,0.5)] hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp Now</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Founder Direct Details */}
            <div className="rounded-3xl glass-panel p-6 sm:p-7 space-y-5">
              <h3 className="font-heading text-lg font-bold text-white">
                Direct Founder Contacts
              </h3>

              <div className="space-y-3">
                {FOUNDERS.map((founder, idx) => (
                  <div
                    key={founder.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#050816]/75 px-4 py-3"
                  >
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                        Founder {idx + 1}
                      </div>
                      <div className="text-sm font-semibold text-white">{founder.name}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:+91${founder.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>{founder.phone}</span>
                      </a>
                      <a
                        href={founder.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message ${founder.name} on WhatsApp`}
                        className="inline-flex items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-2 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Official Business Email & Location */}
              <div className="pt-2 space-y-3 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div className="text-sm">
                    <div className="font-medium text-white">Official Business Email</div>
                    {BUSINESS_CONFIG.officialEmail ? (
                      <a
                        href={`mailto:${BUSINESS_CONFIG.officialEmail}`}
                        className="text-[#38BDF8] hover:underline"
                      >
                        {BUSINESS_CONFIG.officialEmail}
                      </a>
                    ) : (
                      <p className="text-xs text-[#94A3B8]">
                        Official email pending configuration in{' '}
                        <code className="text-white/80">src/data/agencyData.ts</code>. Please
                        submit the enquiry form or use WhatsApp above.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                  <div className="text-sm">
                    <div className="font-medium text-white">Location</div>
                    <p className="text-[#94A3B8]">{BUSINESS_CONFIG.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl glass-panel">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>Kagal, Kolhapur, Maharashtra</span>
                </div>
                <a
                  href={BUSINESS_CONFIG.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:underline"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative h-56 w-full bg-[#050816]">
                <iframe
                  title="Web Tech Solutions Location — Kagal, Kolhapur, Maharashtra, India"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 opacity-90 grayscale-[20%] contrast-[1.08]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Project Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#2563EB]/20 blur-3xl"
            />

            <div className="relative z-10">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Send a Project Enquiry
              </h3>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Tell us about your website, wedding invitation, or digital project. All fields are
                required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Full Name <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g. Rohan Patil"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={`mt-2 w-full rounded-2xl border bg-[#050816]/85 px-4 py-3.5 text-sm text-white placeholder-[#94A3B8]/50 transition-colors focus:outline-none ${
                        errors.fullName
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 text-xs text-rose-300">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Email Address <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-2 w-full rounded-2xl border bg-[#050816]/85 px-4 py-3.5 text-sm text-white placeholder-[#94A3B8]/50 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Phone Number <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="10-digit mobile or +91..."
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-2 w-full rounded-2xl border bg-[#050816]/85 px-4 py-3.5 text-sm text-white placeholder-[#94A3B8]/50 transition-colors focus:outline-none ${
                        errors.phone
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-rose-300">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-white/90"
                    >
                      Service Required <span className="text-[#38BDF8]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`mt-2 w-full rounded-2xl border bg-[#050816] px-4 py-3.5 text-sm text-white transition-colors focus:outline-none ${
                        errors.service
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#38BDF8]'
                      }`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#0B1020] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 text-xs text-rose-300">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/90"
                  >
                    Project Description <span className="text-[#38BDF8]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={5}
                    required
                    value={formData.description}
                    onChange={(e) => handleFieldChange('description', e.target.value)}
                    placeholder="Share your goals, business type or wedding date, desired features, and preferred timeline..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'error-description' : undefined}
                    className={`mt-2 w-full rounded-2xl border bg-[#050816]/85 px-4 py-3.5 text-sm text-white placeholder-[#94A3B8]/50 transition-colors focus:outline-none resize-y ${
                      errors.description
                        ? 'border-rose-400/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#38BDF8]'
                    }`}
                  />
                  {errors.description && (
                    <p id="error-description" className="mt-1.5 text-xs text-rose-300">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Honest Submission Feedback Banner */}
                {result && (
                  <div
                    role={result.ok ? 'status' : 'alert'}
                    className={`rounded-2xl border p-4 text-sm ${
                      result.ok
                        ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-100'
                        : 'border-rose-400/35 bg-rose-500/12 text-rose-100'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {result.ok ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-rose-300"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-2.5">
                        <p className="leading-relaxed">{result.message}</p>
                        {!result.ok && (
                          <a
                            href={whatsAppFallbackHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30 transition-colors"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Send These Details via WhatsApp Instead</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#94A3B8]">
                    Direct founder review &middot; Kagal, Kolhapur
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#8B5CF6] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(37,99,235,0.6)] hover:shadow-[0_14px_38px_-6px_rgba(56,189,248,0.55)] hover:brightness-110 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
