import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  GraduationCap,
  Handshake,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildGmailComposeHref, siteConfig } from '../config/siteConfig';
import {
  INDUSTRY_MODE_OPTIONS,
  INITIAL_INQUIRY_STATE,
  INQUIRY_ROLE_TABS,
  INSTITUTION_FOCUS_OPTIONS,
  STUDENT_DEGREES,
  STUDENT_FORMAT_OPTIONS,
  buildInquirySubject,
  buildInquirySummaryText,
  buildMailtoHref,
  buildWhatsAppHref,
  getRoleDisplayLabel,
  normalizeFormatChoice,
  validateInquiryForm,
  type InquiryErrors,
  type InquiryFormState,
  type InquiryRole,
  type PreselectInquiryPayload,
} from '../data/inquiryData';

const EASE = [0.22, 1, 0.36, 1] as const;

const ROLE_ICONS: Record<InquiryRole, typeof GraduationCap> = {
  student: GraduationCap,
  institution: Building2,
  industry: Handshake,
};

const INPUT_CLASS =
  'w-full rounded-xl border border-[#CFCBC0] bg-[#FAF9F6] px-4 py-3 text-[14.5px] text-[#0D1025] placeholder:text-[#757991] transition-colors focus:border-[#2541F2] focus:outline-none focus:ring-2 focus:ring-[#2541F2]/25';

export function InquirySection() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_INQUIRY_STATE);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [view, setView] = useState<'form' | 'summary' | 'sent'>('form');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const emailCopyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onSelectFormat = (event: Event) => {
      const custom = event as CustomEvent<{ format?: string }>;
      const mapped = normalizeFormatChoice(custom.detail?.format);
      setView('form');
      setErrors({});
      setSubmitError('');
      setForm((prev) => ({
        ...prev,
        role: 'student',
        studentFormat: mapped ?? prev.studentFormat,
      }));
    };

    const onPreselectInquiry = (event: Event) => {
      const custom = event as CustomEvent<PreselectInquiryPayload>;
      const detail = custom.detail ?? {};
      const mappedFormat = normalizeFormatChoice(detail.format);
      setView('form');
      setErrors({});
      setSubmitError('');
      setForm((prev) => ({
        ...prev,
        role: detail.tab ?? prev.role,
        studentFormat: mappedFormat ?? prev.studentFormat,
        institutionFocus: detail.focus ?? prev.institutionFocus,
        industryMode: detail.mode ?? prev.industryMode,
        message:
          detail.note && !prev.message.trim() ? detail.note : prev.message,
      }));
    };

    window.addEventListener('regtale:select-format', onSelectFormat);
    window.addEventListener('regtale:preselect-inquiry', onPreselectInquiry);
    return () => {
      window.removeEventListener('regtale:select-format', onSelectFormat);
      window.removeEventListener(
        'regtale:preselect-inquiry',
        onPreselectInquiry
      );
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (emailCopyTimerRef.current) {
        window.clearTimeout(emailCopyTimerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof InquiryFormState>(
    key: K,
    value: InquiryFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof InquiryErrors];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');

    const endpoint = siteConfig.inquiryEndpointUrl.trim();
    if (endpoint) {
      setSubmitting(true);
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...form,
            subject: buildInquirySubject(form),
            role: getRoleDisplayLabel(form.role),
            summary: buildInquirySummaryText(form),
          }),
        });
        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }
        setView('sent');
      } catch {
        setSubmitError(
          'Could not reach the inquiry service right now. You can use Email, WhatsApp, or Copy Summary instead.'
        );
        setView('summary');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setView('summary');
  };

  const handleCopySummary = async () => {
    const text = buildInquirySummaryText(form);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const handleCopyEmail = async () => {
    const email = siteConfig.contactEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    if (emailCopyTimerRef.current) {
      window.clearTimeout(emailCopyTimerRef.current);
    }
    emailCopyTimerRef.current = window.setTimeout(
      () => setEmailCopied(false),
      2200
    );
  };

  const telHref = `tel:${siteConfig.contactPhone.replace(/[^\d+]/g, '')}`;
  const emailDeskGmailHref = buildGmailComposeHref({
    subject: 'Inquiry — RegTale OS',
    message: '',
  });
  const gmailSummaryHref = buildGmailComposeHref({
    subject: buildInquirySubject(form),
    message: buildInquirySummaryText(form),
  });
  const mailtoHref = buildMailtoHref(siteConfig.contactEmail, form);
  const whatsappDirectHref = `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}`;
  const whatsappSummaryHref = buildWhatsAppHref(siteConfig.whatsappNumber, form);

  return (
    <section
      id="inquiry"
      className="relative overflow-x-clip border-y border-[#E6E4DD] bg-[#F3F2EC] py-20 sm:py-24 lg:py-28"
    >
      {/* Faint editorial dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-55"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Intro & 3 Crisp Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5"
          >
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
              09 / INQUIRY &amp; PARTNERSHIP DESK
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              Build the next standard{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                with us.
              </span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] sm:text-[15.5px] leading-[1.65] text-[#474B63]">
              Request 3-Month, 6-Month, or 1-Year format overviews, live
              orientations, campus MoUs, or industry mentor collaborations.
            </p>

            {/* 3 Crisp Contact Cards */}
            <div className="mt-8 space-y-3">
              {/* 1. Email Desk */}
              <div className="flex items-start gap-3.5 rounded-xl border border-[#E6E4DD] bg-white p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2541F2]/20 bg-[#EEF1FF] text-[#2541F2]">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#474B63]">
                    Email Desk
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <a
                      href={emailDeskGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-[14.5px] font-semibold text-[#0D1025] hover:text-[#2541F2] transition-colors break-all"
                    >
                      {siteConfig.contactEmail}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={`Copy ${siteConfig.contactEmail}`}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        emailCopied
                          ? 'border-[#00C27A]/40 bg-[#E5FBF2] text-[#047857]'
                          : 'border-[#2541F2]/25 bg-[#EEF1FF] text-[#2541F2] hover:bg-[#2541F2] hover:text-white'
                      }`}
                    >
                      {emailCopied ? (
                        <>
                          <span>Copied ✓</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. Phone & WhatsApp */}
              <div className="flex items-start gap-3.5 rounded-xl border border-[#E6E4DD] bg-white p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00C27A]/30 bg-[#E5FBF2] text-[#047857]">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#474B63]">
                    Phone &amp; WhatsApp
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={telHref}
                      className="text-[14.5px] font-semibold text-[#0D1025] hover:text-[#047857] transition-colors whitespace-nowrap"
                    >
                      {siteConfig.contactPhone}
                    </a>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#00C27A]/35 bg-[#E5FBF2] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#047857] hover:bg-[#047857] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 3. Web App Access */}
              <div className="flex items-start gap-3.5 rounded-xl border border-[#E6E4DD] bg-white p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0D1025]/15 bg-[#0D1025] text-white">
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#474B63]">
                    Web App Access
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-[13.5px] text-[#474B63]">
                      Already enrolled?
                    </span>
                    <a
                      href={siteConfig.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#2541F2] hover:text-[#1B32CC] transition-colors whitespace-nowrap"
                    >
                      <span>Launch {siteConfig.productName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 text-[13px] leading-[1.55] text-[#474B63]">
              Detailed curriculum blueprints, schedules, and institutional
              cohort options are shared directly upon inquiry.
            </p>
          </motion.div>

          {/* Right Column: Interactive Tabbed Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#E6E4DD] bg-white p-6 sm:p-8 shadow-sm">
              {/* Role Tab Switcher */}
              <div
                role="tablist"
                aria-label="Inquiry role"
                className="grid grid-cols-1 gap-1.5 rounded-2xl border border-[#E6E4DD] bg-[#FAF9F6] p-1.5 sm:grid-cols-3 sm:rounded-full"
              >
                {INQUIRY_ROLE_TABS.map((tab) => {
                  const isActive = form.role === tab.id;
                  const Icon = ROLE_ICONS[tab.id];
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, role: tab.id }));
                        setErrors({});
                        setSubmitError('');
                        if (view !== 'form') setView('form');
                      }}
                      className={`relative inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full px-3 py-2.5 text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]/40 ${
                        isActive
                          ? 'text-white'
                          : 'text-[#474B63] hover:text-[#0D1025]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="inquiry-role-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl sm:rounded-full bg-[#0D1025]"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {view === 'form' ? (
                  <motion.form
                    key={`form-${form.role}`}
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="mt-6 space-y-5"
                  >
                    {/* Common Identity Fields */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-full-name"
                          className="block text-sm font-medium text-[#0D1025]"
                        >
                          Full Name <span className="text-[#D93B14]">*</span>
                        </label>
                        <input
                          id="inquiry-full-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'err-full-name' : undefined
                          }
                          className={`mt-1.5 ${INPUT_CLASS}`}
                        />
                        {errors.fullName && (
                          <p
                            id="err-full-name"
                            role="alert"
                            className="mt-1 text-xs font-medium text-[#D93B14]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-[#0D1025]"
                        >
                          Email Address <span className="text-[#D93B14]">*</span>
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="you@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'err-email' : undefined
                          }
                          className={`mt-1.5 ${INPUT_CLASS}`}
                        />
                        {errors.email && (
                          <p
                            id="err-email"
                            role="alert"
                            className="mt-1 text-xs font-medium text-[#D93B14]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Phone / WhatsApp (Optional) */}
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-medium text-[#0D1025]"
                      >
                        Phone / WhatsApp{' '}
                        <span className="text-xs font-normal text-[#757991]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'err-phone' : undefined
                        }
                        className={`mt-1.5 ${INPUT_CLASS}`}
                      />
                      {errors.phone && (
                        <p
                          id="err-phone"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#D93B14]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Role-Specific Fields */}
                    {form.role === 'student' && (
                      <>
                        <div>
                          <label
                            htmlFor="inquiry-degree"
                            className="block text-sm font-medium text-[#0D1025]"
                          >
                            Current Degree / Background
                          </label>
                          <select
                            id="inquiry-degree"
                            value={form.degree}
                            onChange={(e) => updateField('degree', e.target.value)}
                            className={`mt-1.5 ${INPUT_CLASS}`}
                          >
                            {STUDENT_DEGREES.map((degree) => (
                              <option key={degree} value={degree}>
                                {degree}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <span className="block text-sm font-medium text-[#0D1025]">
                            Format of Interest
                          </span>
                          <div
                            role="group"
                            aria-label="Format of interest"
                            className="mt-2 flex flex-wrap gap-2"
                          >
                            {STUDENT_FORMAT_OPTIONS.map((option) => {
                              const selected = form.studentFormat === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    updateField('studentFormat', option)
                                  }
                                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]/30 ${
                                    selected
                                      ? 'border-[#2541F2] bg-[#2541F2] text-white shadow-[0_6px_14px_-6px_rgba(37,65,242,0.55)]'
                                      : 'border-[#CFCBC0] bg-[#FAF9F6] text-[#0D1025] hover:border-[#0D1025]/50'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}

                    {form.role === 'institution' && (
                      <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="inquiry-institution-name"
                              className="block text-sm font-medium text-[#0D1025]"
                            >
                              Institution / University Name{' '}
                              <span className="text-[#D93B14]">*</span>
                            </label>
                            <input
                              id="inquiry-institution-name"
                              type="text"
                              value={form.institutionName}
                              onChange={(e) =>
                                updateField('institutionName', e.target.value)
                              }
                              placeholder="University or College name"
                              aria-invalid={Boolean(errors.institutionName)}
                              aria-describedby={
                                errors.institutionName
                                  ? 'err-institution-name'
                                  : undefined
                              }
                              className={`mt-1.5 ${INPUT_CLASS}`}
                            />
                            {errors.institutionName && (
                              <p
                                id="err-institution-name"
                                role="alert"
                                className="mt-1 text-xs font-medium text-[#D93B14]"
                              >
                                {errors.institutionName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="inquiry-institution-role"
                              className="block text-sm font-medium text-[#0D1025]"
                            >
                              Role / Department
                            </label>
                            <input
                              id="inquiry-institution-role"
                              type="text"
                              value={form.institutionRole}
                              onChange={(e) =>
                                updateField('institutionRole', e.target.value)
                              }
                              placeholder="e.g., Dean, HOD, Placement Cell"
                              className={`mt-1.5 ${INPUT_CLASS}`}
                            />
                          </div>
                        </div>

                        <div>
                          <span className="block text-sm font-medium text-[#0D1025]">
                            Inquiry Focus
                          </span>
                          <div
                            role="group"
                            aria-label="Institutional inquiry focus"
                            className="mt-2 flex flex-wrap gap-2"
                          >
                            {INSTITUTION_FOCUS_OPTIONS.map((option) => {
                              const selected = form.institutionFocus === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    updateField('institutionFocus', option)
                                  }
                                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A]/40 ${
                                    selected
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : 'border-[#CFCBC0] bg-[#FAF9F6] text-[#0D1025] hover:border-[#0D1025]/50'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}

                    {form.role === 'industry' && (
                      <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="inquiry-org-name"
                              className="block text-sm font-medium text-[#0D1025]"
                            >
                              Organization Name{' '}
                              <span className="text-[#D93B14]">*</span>
                            </label>
                            <input
                              id="inquiry-org-name"
                              type="text"
                              value={form.organizationName}
                              onChange={(e) =>
                                updateField('organizationName', e.target.value)
                              }
                              placeholder="Company or consultancy name"
                              aria-invalid={Boolean(errors.organizationName)}
                              aria-describedby={
                                errors.organizationName
                                  ? 'err-org-name'
                                  : undefined
                              }
                              className={`mt-1.5 ${INPUT_CLASS}`}
                            />
                            {errors.organizationName && (
                              <p
                                id="err-org-name"
                                role="alert"
                                className="mt-1 text-xs font-medium text-[#D93B14]"
                              >
                                {errors.organizationName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="inquiry-industry-role"
                              className="block text-sm font-medium text-[#0D1025]"
                            >
                              Role / Domain
                            </label>
                            <input
                              id="inquiry-industry-role"
                              type="text"
                              value={form.industryRole}
                              onChange={(e) =>
                                updateField('industryRole', e.target.value)
                              }
                              placeholder="e.g., RA Lead, CMC, MedTech"
                              className={`mt-1.5 ${INPUT_CLASS}`}
                            />
                          </div>
                        </div>

                        <div>
                          <span className="block text-sm font-medium text-[#0D1025]">
                            Collaboration Mode
                          </span>
                          <div
                            role="group"
                            aria-label="Collaboration mode"
                            className="mt-2 flex flex-wrap gap-2"
                          >
                            {INDUSTRY_MODE_OPTIONS.map((option) => {
                              const selected = form.industryMode === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    updateField('industryMode', option)
                                  }
                                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429]/35 ${
                                    selected
                                      ? 'border-[#C23414] bg-[#C23414] text-white'
                                      : 'border-[#CFCBC0] bg-[#FAF9F6] text-[#0D1025] hover:border-[#0D1025]/50'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Common Message Field */}
                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-[#0D1025]"
                      >
                        Message / Goals{' '}
                        <span className="text-xs font-normal text-[#757991]">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Share preferred timelines, cohort size, or specific questions..."
                        className={`mt-1.5 resize-y ${INPUT_CLASS}`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2541F2] px-6 text-[14.5px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,65,242,0.55)] hover:bg-[#1B32CC] disabled:opacity-70 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
                    >
                      <span>
                        {submitting
                          ? 'Sending Inquiry...'
                          : siteConfig.inquiryEndpointUrl.trim()
                          ? 'Submit Inquiry'
                          : 'Prepare Ready-to-Send Inquiry'}
                      </span>
                      {siteConfig.inquiryEndpointUrl.trim() ? (
                        <Send className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      )}
                    </button>

                    <p className="text-center font-mono text-[10.5px] text-[#474B63]">
                      {siteConfig.inquiryEndpointUrl.trim()
                        ? 'Your message will be delivered directly to the RegTale desk.'
                        : 'Generates a pre-filled summary for Email, WhatsApp, or Clipboard—zero silent failures.'}
                    </p>
                  </motion.form>
                ) : view === 'sent' ? (
                  <motion.div
                    key="sent-state"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="mt-6 rounded-2xl border border-[#00C27A]/35 bg-[#E5FBF2]/70 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]" />
                      <div>
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#047857]">
                          Inquiry Submitted
                        </span>
                        <h3 className="mt-1 font-display text-[1.35rem] font-bold text-[#0D1025]">
                          Thank you, {form.fullName.trim()}.
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.6] text-[#474B63]">
                          Your details were received by the RegTale desk. We
                          will follow up at{' '}
                          <strong className="text-[#0D1025]">
                            {form.email.trim()}
                          </strong>
                          .
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setForm(INITIAL_INQUIRY_STATE);
                            setView('form');
                          }}
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#0D1025]/20 bg-white px-4 py-2 text-[13px] font-semibold text-[#0D1025] hover:border-[#0D1025] cursor-pointer transition-colors"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="summary-state"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="mt-6 space-y-5"
                  >
                    <div className="rounded-xl border border-[#2541F2]/25 bg-[#EEF1FF]/50 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#2541F2]">
                          Ready-to-Send Inquiry Summary
                        </span>
                        <button
                          type="button"
                          onClick={() => setView('form')}
                          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D1025] hover:text-[#2541F2] cursor-pointer transition-colors"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Edit details</span>
                        </button>
                      </div>
                      <h3 className="mt-1.5 font-display text-[1.25rem] font-bold text-[#0D1025]">
                        Send directly via your preferred channel
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.5] text-[#474B63]">
                        Nothing has been silently discarded—pick Email,
                        WhatsApp, or copy the formatted note below to reach the
                        RegTale desk immediately.
                      </p>
                      {submitError && (
                        <p
                          role="alert"
                          className="mt-2 text-xs font-semibold text-[#D93B14]"
                        >
                          {submitError}
                        </p>
                      )}
                    </div>

                    {/* Structured Preview */}
                    <div className="rounded-xl border border-[#CFCBC0] bg-[#FAF9F6] p-4 space-y-2 text-[13.5px]">
                      <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                        <span className="text-[#474B63]">Role</span>
                        <span className="font-semibold text-[#0D1025]">
                          {getRoleDisplayLabel(form.role)}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                        <span className="text-[#474B63]">Name</span>
                        <span className="font-semibold text-[#0D1025]">
                          {form.fullName.trim()}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                        <span className="text-[#474B63]">Email</span>
                        <span className="font-semibold text-[#0D1025] break-all">
                          {form.email.trim()}
                        </span>
                      </div>
                      {form.phone.trim() && (
                        <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                          <span className="text-[#474B63]">Phone</span>
                          <span className="font-semibold text-[#0D1025]">
                            {form.phone.trim()}
                          </span>
                        </div>
                      )}
                      {form.role === 'student' && (
                        <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                          <span className="text-[#474B63]">
                            Background / Format
                          </span>
                          <span className="font-semibold text-[#0D1025]">
                            {form.degree} · {form.studentFormat}
                          </span>
                        </div>
                      )}
                      {form.role === 'institution' && (
                        <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                          <span className="text-[#474B63]">
                            Institution / Focus
                          </span>
                          <span className="font-semibold text-[#0D1025]">
                            {form.institutionName.trim()} ·{' '}
                            {form.institutionFocus}
                          </span>
                        </div>
                      )}
                      {form.role === 'industry' && (
                        <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6E4DD] pb-2">
                          <span className="text-[#474B63]">
                            Organization / Mode
                          </span>
                          <span className="font-semibold text-[#0D1025]">
                            {form.organizationName.trim()} · {form.industryMode}
                          </span>
                        </div>
                      )}
                      {form.message.trim() && (
                        <div className="pt-1">
                          <span className="block text-[12px] text-[#474B63]">
                            Message / Goals
                          </span>
                          <p className="mt-1 text-[#0D1025] whitespace-pre-line">
                            {form.message.trim()}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* 3 Honest Action Buttons */}
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <a
                          href={gmailSummaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#2541F2] px-5 text-[13.5px] font-semibold text-white hover:bg-[#1B32CC] transition-colors whitespace-nowrap sm:col-span-2"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Open in Gmail</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </a>

                        <a
                          href={whatsappSummaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#047857] bg-[#E5FBF2] px-4 text-[13.5px] font-semibold text-[#047857] hover:bg-[#047857] hover:text-white transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CFCBC0] bg-white px-4 text-[13.5px] font-semibold text-[#0D1025] hover:border-[#0D1025] cursor-pointer transition-colors whitespace-nowrap"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-[#047857]" />
                              <span className="text-[#047857]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>Copy Summary</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-center text-[11.5px] text-[#474B63]/85">
                        Prefer desktop mail app?{' '}
                        <a
                          href={mailtoHref}
                          className="underline decoration-[#474B63]/40 underline-offset-2 hover:text-[#2541F2] hover:decoration-[#2541F2] transition-colors"
                        >
                          Use mailto
                        </a>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
