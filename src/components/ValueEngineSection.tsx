import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  GraduationCap,
  Handshake,
  MessageCircle,
} from 'lucide-react';
import { buildContactHref } from '../config/siteConfig';
import {
  STAKEHOLDER_TABS,
  type StakeholderId,
  type StakeholderPreviewRow,
} from '../data/ecosystemData';

const EASE = [0.22, 1, 0.36, 1] as const;

const TAB_ICONS = {
  students: GraduationCap,
  universities: Building2,
  industry: Handshake,
} as const;

function getPreviewBadgeStyle(state: StakeholderPreviewRow['state']): string {
  switch (state) {
    case 'done':
      return 'border-[#00C27A]/35 bg-[#00C27A]/15 text-[#4CE5A9]';
    case 'ready':
      return 'border-[#2541F2]/45 bg-[#2541F2]/25 text-[#9FB0FF]';
    case 'active':
      return 'border-[#FFB800]/35 bg-[#FFB800]/15 text-[#FFD154]';
  }
}

export function ValueEngineSection() {
  const [activeId, setActiveId] = useState<StakeholderId>('students');
  const activeTab =
    STAKEHOLDER_TABS.find((t) => t.id === activeId) ?? STAKEHOLDER_TABS[0];

  return (
    <section
      id="institutions"
      className="relative overflow-x-clip border-y border-[#E6E4DD] bg-[#F3F2EC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            {/* Darkened Signal Emerald for crisp WCAG AA+ contrast on light background */}
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#047857]">
              05 / WHO IT&apos;S BUILT FOR
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              Built for everyone who{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                moves
              </span>{' '}
              the regulatory system.
            </h2>
          </div>

          {/* Interactive Segmented Tabs with layoutId Pill */}
          <div
            role="tablist"
            aria-label="Stakeholder perspectives"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-2xl sm:rounded-full border border-[#E6E4DD] bg-white p-1.5 shadow-[0_4px_14px_-8px_rgba(13,16,37,0.12)] self-start lg:self-auto"
          >
            {STAKEHOLDER_TABS.map((tab) => {
              const isSelected = tab.id === activeId;
              const Icon = TAB_ICONS[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`stakeholder-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#474B63] hover:text-[#0D1025]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="value-engine-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0D1025]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10">{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active 2-Column Editorial Panel */}
        <div className="mt-8 rounded-[24px] border border-[#E6E4DD] bg-white p-6 sm:p-10 shadow-[0_18px_46px_-28px_rgba(13,16,37,0.18)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              id={`stakeholder-panel-${activeTab.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center"
            >
              {/* Left Column: Story, Outcomes, CTA */}
              <div className="lg:col-span-7">
                <span
                  className={`inline-block font-mono text-[11px] font-medium tracking-[0.08em] ${activeTab.eyebrowClass}`}
                >
                  {activeTab.eyebrow}
                </span>
                <h3 className="mt-3 font-display text-[1.55rem] sm:text-[1.95rem] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D1025] text-balance">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.65] text-[#474B63]">
                  {activeTab.pitch}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeTab.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-[14px] font-medium text-[#0D1025]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#00C27A]/35 bg-[#E5FBF2] text-[#047857]"
                      >
                        <Check className="h-3 w-3 stroke-[2.75]" />
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {activeTab.id === 'students' ? (
                    <motion.a
                      href={activeTab.ctaHref}
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2541F2] px-6 text-[14px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,65,242,0.55)] hover:bg-[#1B32CC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
                    >
                      <span>{activeTab.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </motion.a>
                  ) : (
                    (() => {
                      const isUni = activeTab.id === 'universities';
                      const subject = isUni
                        ? 'Institutional MoU Inquiry — RegTale OS'
                        : 'Industry Partnership Inquiry — RegTale OS';
                      const message = isUni
                        ? 'Hello RegTale Team,\n\nI would like to explore an institutional MoU and live orientation session for our students.\n\nInstitution / University:\nRole / Department:\n\nThank you!'
                        : 'Hello RegTale Team,\n\nI would like to explore collaborating as an industry partner (guest mentor desk, curriculum advisory, or talent visibility).\n\nOrganization:\nRole / Domain:\n\nThank you!';
                      return (
                        <>
                          <motion.a
                            href={buildContactHref({
                              channel: 'email',
                              subject,
                              message,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -1.5 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 26,
                            }}
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2541F2] px-6 text-[14px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,65,242,0.55)] hover:bg-[#1B32CC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
                          >
                            <span>{activeTab.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </motion.a>
                          <a
                            href={buildContactHref({
                              channel: 'whatsapp',
                              subject,
                              message,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#00C27A]/40 bg-[#E5FBF2] px-5 text-[13.5px] font-semibold text-[#047857] hover:bg-[#047857] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Chat on WhatsApp</span>
                          </a>
                        </>
                      );
                    })()
                  )}
                </div>
              </div>

              {/* Right Column: Tailored Midnight Electric Ink Preview Card */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#0D1025] p-6 text-white shadow-[0_24px_48px_-22px_rgba(13,16,37,0.45)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-12 h-44 w-44 rounded-full bg-[#2541F2]/25 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -left-8 h-40 w-40 rounded-full bg-[#00C27A]/15 blur-3xl"
                  />

                  <div className="relative z-10">
                    <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#4CE5A9]">
                      {activeTab.previewEyebrow}
                    </span>
                    <h4 className="mt-1 font-display text-[1.15rem] font-bold tracking-[-0.02em] text-white">
                      {activeTab.previewTitle}
                    </h4>

                    <div className="mt-5 space-y-2.5">
                      {activeTab.previewRows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                row.state === 'done'
                                  ? 'text-[#00C27A]'
                                  : row.state === 'ready'
                                  ? 'text-[#9FB0FF]'
                                  : 'text-[#FFD154]'
                              }`}
                            />
                            <span className="text-[13px] font-medium text-white/95 truncate">
                              {row.label}
                            </span>
                          </div>
                          <span
                            className={`font-mono text-[9.5px] font-medium tracking-[0.04em] px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap ${getPreviewBadgeStyle(
                              row.state
                            )}`}
                          >
                            {row.tag}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-white/[0.09] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-white/60">
                        {activeTab.previewFoot}
                      </span>
                      <span className="font-mono text-[10px] text-[#4CE5A9] shrink-0">
                        RegTale OS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
