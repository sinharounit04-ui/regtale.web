import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Columns3,
  LayoutGrid,
  MessageCircle,
} from 'lucide-react';
import { buildContactHref } from '../config/siteConfig';
import {
  getComparisonRows,
  programFormats,
  type FormatAccentKey,
} from '../data/programsData';

const EASE = [0.22, 1, 0.36, 1] as const;

type ViewMode = 'cards' | 'compare';

const ACCENT_STYLES: Record<
  FormatAccentKey,
  {
    topBar: string;
    badge: string;
    check: string;
    code: string;
    button: string;
    tableHeaderBorder: string;
  }
> = {
  cobalt: {
    topBar: 'bg-[#2541F2]',
    badge: 'bg-[#EEF1FF] border-[#2541F2]/25 text-[#1B32CC]',
    check: 'bg-[#EEF1FF] border-[#2541F2]/25 text-[#2541F2]',
    code: 'text-[#2541F2]',
    button:
      'bg-[#0D1025] text-white hover:bg-[#2541F2] focus-visible:ring-[#2541F2]',
    tableHeaderBorder: 'border-t-[#2541F2]',
  },
  emerald: {
    topBar: 'bg-[#00C27A]',
    badge: 'bg-[#E5FBF2] border-[#00C27A]/35 text-[#047857]',
    check: 'bg-[#E5FBF2] border-[#00C27A]/35 text-[#047857]',
    code: 'text-[#047857]',
    button:
      'bg-[#0D1025] text-white hover:bg-[#047857] focus-visible:ring-[#00C27A]',
    tableHeaderBorder: 'border-t-[#00C27A]',
  },
  coral: {
    topBar: 'bg-[#FF5429]',
    badge: 'bg-[#FFF0EC] border-[#FF5429]/30 text-[#C23414]',
    check: 'bg-[#FFF0EC] border-[#FF5429]/30 text-[#C23414]',
    code: 'text-[#C23414]',
    button:
      'bg-[#0D1025] text-white hover:bg-[#C23414] focus-visible:ring-[#FF5429]',
    tableHeaderBorder: 'border-t-[#FF5429]',
  },
};

function getFormatContactLinks(formatTitle: string) {
  const subject = `${formatTitle} Overview — RegTale`;
  const message = `Hello RegTale Team,\n\nI would like to request the overview, schedule details, and upcoming cohort dates for the ${formatTitle}.\n\nName:\nCurrent Background:\n\nThank you!`;
  return {
    emailHref: buildContactHref({ channel: 'email', subject, message }),
    whatsappHref: buildContactHref({ channel: 'whatsapp', subject, message }),
  };
}

export function FormatsSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const comparisonRows = getComparisonRows(programFormats);

  return (
    <section
      id="formats"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural dot texture matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-80"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Split Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-7">
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
              06 / PROGRAM FORMATS
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              Three structured formats. Built to fit your{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                depth &amp; pace.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[15px] sm:text-[15.5px] leading-[1.65] text-[#474B63]">
              Every RegTale format runs live inside RegTale OS with working
              industry mentors—choosing between them comes down to how deeply
              you want to build and explore.
            </p>
          </div>
        </motion.div>

        {/* Interactive View Switcher (layoutId spring pill) */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Program format view mode"
            className="inline-flex items-center gap-1 rounded-full border border-[#E6E4DD] bg-white p-1.5 shadow-[0_4px_14px_-8px_rgba(13,16,37,0.12)] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'cards'}
              aria-controls="formats-panel-cards"
              onClick={() => setViewMode('cards')}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]/40 ${
                viewMode === 'cards'
                  ? 'text-white'
                  : 'text-[#474B63] hover:text-[#0D1025]'
              }`}
            >
              {viewMode === 'cards' && (
                <motion.span
                  layoutId="formats-view-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#0D1025]"
                />
              )}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">All Formats</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'compare'}
              aria-controls="formats-panel-compare"
              onClick={() => setViewMode('compare')}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]/40 ${
                viewMode === 'compare'
                  ? 'text-white'
                  : 'text-[#474B63] hover:text-[#0D1025]'
              }`}
            >
              {viewMode === 'compare' && (
                <motion.span
                  layoutId="formats-view-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#0D1025]"
                />
              )}
              <Columns3 className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Compare Side-by-Side</span>
            </button>
          </div>

          <p className="font-mono text-[11px] tracking-[0.04em] text-[#474B63]">
            Flexible cohorts · Detailed schedule shared on request
          </p>
        </div>

        {/* View Panels */}
        <div className="mt-7">
          <AnimatePresence mode="wait">
            {viewMode === 'cards' ? (
              <motion.div
                key="cards"
                id="formats-panel-cards"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch"
              >
                {programFormats.map((format, idx) => {
                  const styles = ACCENT_STYLES[format.accent];
                  return (
                    <motion.article
                      key={format.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        delay: idx * 0.06,
                        duration: 0.45,
                        ease: EASE,
                      }}
                      whileHover={{ y: -4 }}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white p-6 sm:p-7 shadow-[0_14px_34px_-24px_rgba(13,16,37,0.18)] hover:border-[#0D1025]/25 hover:shadow-[0_22px_44px_-24px_rgba(13,16,37,0.22)] transition-[border-color,box-shadow] duration-300"
                    >
                      {/* Crisp 4px top accent bar */}
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-1 ${styles.topBar}`}
                      />

                      {/* Duration Code + Badge */}
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-mono text-[13px] font-semibold tracking-[0.06em] ${styles.code}`}
                        >
                          {format.durationCode}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.06em] whitespace-nowrap ${styles.badge}`}
                        >
                          {format.badge}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="mt-4 font-display text-[1.45rem] font-bold leading-[1.18] tracking-[-0.025em] text-[#0D1025]">
                        {format.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#474B63]">
                        {format.tagline}
                      </p>

                      {/* Best For Box */}
                      <div className="mt-5 rounded-xl border border-[#E6E4DD]/90 bg-[#FAF9F6] px-4 py-3">
                        <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#474B63]">
                          Best For
                        </span>
                        <p className="mt-1 text-[13px] leading-[1.5] text-[#0D1025]">
                          {format.idealFor}
                        </p>
                      </div>

                      {/* 3 Concise Bullets */}
                      <ul className="mt-5 space-y-2.5">
                        {format.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[13.5px] font-medium text-[#0D1025]"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${styles.check}`}
                            >
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Bottom Metadata & Pinned CTA */}
                      <div className="mt-auto pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DD] pt-4 pb-4 font-mono text-[10.5px] text-[#474B63]">
                          <span>Pace: {format.pace}</span>
                          <span className="text-[#0D1025] font-medium">
                            {format.formatType}
                          </span>
                        </div>

                        {(() => {
                          const { emailHref, whatsappHref } =
                            getFormatContactLinks(format.title);
                          return (
                            <div className="flex items-center gap-2">
                              <a
                                href={emailHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`group/btn inline-flex h-11 flex-1 min-w-0 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles.button}`}
                              >
                                <span className="truncate">{format.ctaLabel}</span>
                                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" />
                              </a>
                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Ask about ${format.title} on WhatsApp`}
                                title="Chat on WhatsApp"
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#00C27A]/40 bg-[#E5FBF2] text-[#047857] hover:bg-[#047857] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A]"
                              >
                                <MessageCircle className="h-4.5 w-4.5" />
                              </a>
                            </div>
                          );
                        })()}
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="compare"
                id="formats-panel-compare"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                {/* Desktop Comparison Table */}
                <div className="hidden md:block overflow-hidden rounded-[22px] border border-[#E6E4DD] bg-white shadow-[0_18px_42px_-26px_rgba(13,16,37,0.16)]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#E6E4DD]">
                          <th className="w-[22%] px-6 py-5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#474B63] bg-[#FAF9F6]/70">
                            Dimension
                          </th>
                          {programFormats.map((format) => {
                            const styles = ACCENT_STYLES[format.accent];
                            return (
                              <th
                                key={format.id}
                                className={`w-[26%] border-l border-t-4 border-l-[#E6E4DD] ${styles.tableHeaderBorder} px-6 py-5 align-top`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`font-mono text-[12px] font-semibold ${styles.code}`}
                                  >
                                    {format.durationCode}
                                  </span>
                                  <span
                                    className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.05em] ${styles.badge}`}
                                  >
                                    {format.badge}
                                  </span>
                                </div>
                                <div className="mt-2 font-display text-[1.08rem] font-bold text-[#0D1025]">
                                  {format.title}
                                </div>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonRows.map(({ dimension, values }, rowIdx) => (
                          <tr
                            key={dimension.key}
                            className={
                              rowIdx < comparisonRows.length - 1
                                ? 'border-b border-[#E6E4DD]'
                                : ''
                            }
                          >
                            <th
                              scope="row"
                              className="px-6 py-4 text-[13.5px] font-semibold text-[#0D1025] bg-[#FAF9F6]/50 align-top"
                            >
                              {dimension.label}
                            </th>
                            {values.map((cell) => (
                              <td
                                key={cell.formatId}
                                className="border-l border-[#E6E4DD] px-6 py-4 text-[13.5px] leading-[1.55] text-[#474B63] align-top"
                              >
                                {cell.value}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr className="border-t border-[#E6E4DD] bg-[#FAF9F6]/40">
                          <td className="px-6 py-4 font-mono text-[10.5px] text-[#474B63]">
                            Overview Pack
                          </td>
                          {programFormats.map((format) => {
                            const styles = ACCENT_STYLES[format.accent];
                            const { emailHref, whatsappHref } =
                              getFormatContactLinks(format.title);
                            return (
                              <td
                                key={format.id}
                                className="border-l border-[#E6E4DD] px-6 py-4"
                              >
                                <div className="flex items-center gap-2">
                                  <a
                                    href={emailHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group/btn inline-flex h-10 flex-1 min-w-0 items-center justify-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles.button}`}
                                  >
                                    <span className="truncate">{format.ctaLabel}</span>
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                                  </a>
                                  <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Ask about ${format.title} on WhatsApp`}
                                    title="Chat on WhatsApp"
                                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00C27A]/40 bg-[#E5FBF2] text-[#047857] hover:bg-[#047857] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A]"
                                  >
                                    <MessageCircle className="h-4 w-4" />
                                  </a>
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile Stacked Comparison Cards */}
                <div className="space-y-4 md:hidden">
                  {comparisonRows.map(({ dimension, values }) => (
                    <div
                      key={dimension.key}
                      className="rounded-2xl border border-[#E6E4DD] bg-white p-5"
                    >
                      <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#474B63]">
                        {dimension.label}
                      </h3>
                      <div className="mt-3 space-y-2.5">
                        {values.map((cell) => {
                          const format = programFormats.find(
                            (f) => f.id === cell.formatId
                          )!;
                          const styles = ACCENT_STYLES[format.accent];
                          return (
                            <div
                              key={cell.formatId}
                              className="rounded-xl border border-[#E6E4DD]/80 bg-[#FAF9F6] px-3.5 py-2.5"
                            >
                              <span
                                className={`font-mono text-[10px] font-semibold ${styles.code}`}
                              >
                                {format.durationCode} · {format.shortLabel}
                              </span>
                              <p className="mt-0.5 text-[13px] leading-[1.45] text-[#0D1025]">
                                {cell.value}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Honest Footnote */}
        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-[#E6E4DD] pt-5 text-[13px] text-[#474B63]">
          <p>
            Need a custom duration for a university department or pharmacy
            cohort? Mention it in your inquiry note below.
          </p>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#0D1025] shrink-0">
            eCTD 3.2.2 · ICH DTD 3.2
          </span>
        </div>
      </div>
    </section>
  );
}
