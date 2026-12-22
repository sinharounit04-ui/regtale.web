import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, type DomainItem } from '../config/siteConfig';

const EASE = [0.22, 1, 0.36, 1] as const;

const MARQUEE_ITEMS = [
  ...siteConfig.agencies.map((a) => a.toUpperCase()),
  ...siteConfig.tickerPillars,
];

function getDotColor(tone: DomainItem['tone']): string {
  switch (tone) {
    case 'emerald':
      return 'bg-[#00C27A]';
    case 'cobalt':
      return 'bg-[#2541F2]';
    default:
      return 'bg-[#9498AC]';
  }
}

export function EcosystemStrip() {
  const [selectedId, setSelectedId] = useState<string>(siteConfig.domains[0].id);
  const selectedDomain =
    siteConfig.domains.find((d) => d.id === selectedId) ?? siteConfig.domains[0];

  return (
    <section id="ecosystem" className="w-full overflow-x-clip">
      {/* Bold Midnight Ink Global Regulatory Marquee */}
      <div
        className="marquee-container relative w-full overflow-hidden border-y border-white/[0.08] bg-[#0D1025] py-4"
        aria-label="Global regulatory agencies and core simulation pillars"
      >
        {/* Subtle edge fades for editorial precision */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#0D1025] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#0D1025] to-transparent"
        />

        <div className="marquee-track flex items-center">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex items-center shrink-0"
            >
              {MARQUEE_ITEMS.map((item, idx) => {
                const isPillar = idx >= siteConfig.agencies.length;
                return (
                  <div
                    key={`${loopIndex}-${item}`}
                    className="flex items-center shrink-0"
                  >
                    <span
                      className={`font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.09em] whitespace-nowrap px-4 sm:px-6 transition-colors ${
                        isPillar ? 'text-white/95' : 'text-white/75'
                      }`}
                    >
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        isPillar ? 'bg-[#00C27A]' : 'bg-[#FF5429]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Life Sciences Domains Bar on Warm Ivory */}
      <div className="border-b border-[#E6E4DD] bg-[#FAF9F6] py-10 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#474B63]">
                Modular Simulation Roadmap
              </p>
              <h2 className="mt-1.5 font-display text-[1.4rem] sm:text-[1.65rem] font-bold tracking-[-0.025em] text-[#0D1025]">
                Life sciences domains powered by{' '}
                <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                  one unified engine.
                </span>
              </h2>
            </div>

            <p className="font-mono text-[11px] text-[#474B63] whitespace-nowrap">
              ICH &amp; Global Regulatory Concepts Simulated
            </p>
          </div>

          {/* Interactive Domain Pill Bar */}
          <div className="mt-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div
              role="tablist"
              aria-label="Life sciences regulatory domains"
              className="flex flex-wrap items-center gap-2"
            >
              {siteConfig.domains.map((domain) => {
                const isSelected = domain.id === selectedId;
                const isLive = domain.tone === 'emerald';
                const isReady = domain.tone === 'cobalt';
                const isExpanding = !isLive && !isReady;

                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`domain-detail-${domain.id}`}
                    title={isExpanding ? `${domain.name} — Expanding Track` : undefined}
                    onClick={() => setSelectedId(domain.id)}
                    className={`group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-left transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2 ${
                      isSelected
                        ? 'border border-[#0D1025] bg-[#0D1025] text-white shadow-[0_8px_20px_-10px_rgba(13,16,37,0.45)]'
                        : isLive
                        ? 'border border-[#00C27A]/45 bg-[#E5FBF2] text-[#0D1025] hover:border-[#00C27A]'
                        : isReady
                        ? 'border border-[#2541F2]/35 bg-white text-[#0D1025] hover:border-[#2541F2]'
                        : 'border border-[#E6E4DD] bg-white/85 text-[#0D1025] hover:border-[#0D1025]/40 hover:bg-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${getDotColor(domain.tone)}`}
                    />
                    <span className="text-[13px] font-semibold whitespace-nowrap">
                      {domain.name}
                    </span>
                    {!isExpanding && (
                      <span
                        className={`font-mono text-[9.5px] font-medium tracking-[0.03em] px-1.5 py-0.5 rounded-full whitespace-nowrap ${
                          isSelected
                            ? isLive
                              ? 'bg-[#00C27A]/20 text-[#4CE5A9]'
                              : 'bg-[#2541F2]/30 text-[#9FB0FF]'
                            : isLive
                            ? 'bg-white/85 text-[#008C58]'
                            : 'bg-[#2541F2]/10 text-[#2541F2]'
                        }`}
                      >
                        {domain.subLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#474B63] shrink-0 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#9498AC]"
              />
              <span>Expanding Track</span>
            </div>
          </div>

          {/* Crisp Interactive Domain Readout Card */}
          <div className="mt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDomain.id}
                id={`domain-detail-${selectedDomain.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="flex flex-col gap-3 rounded-2xl border border-[#E6E4DD] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-bold text-[#0D1025]">
                      {selectedDomain.name}
                    </span>
                    <span aria-hidden="true" className="text-[#D4D1C7]">
                      ·
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#2541F2]">
                      {selectedDomain.subLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#D4D1C7]">
                      ·
                    </span>
                    <span className="font-mono text-[11px] text-[#474B63]">
                      {selectedDomain.frameworkRef}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#474B63]">
                    {selectedDomain.summary}
                  </p>
                </div>

                <a
                  href="#platform"
                  className="inline-flex items-center gap-1 font-mono text-[11.5px] font-medium text-[#2541F2] hover:text-[#1B32CC] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] rounded"
                >
                  <span>Explore architecture</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
