import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  Layers,
  Users2,
} from 'lucide-react';
import { RegTaleOsPreview } from './RegTaleOsPreview';

const EASE = [0.22, 1, 0.36, 1] as const;

const PROOF_ITEMS = [
  { label: 'Working RA Mentors', Icon: Users2 },
  { label: 'eCTD · CTD · ACTD', Icon: Layers },
  { label: 'Live Browser Sandbox', Icon: Cpu },
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6]"
    >
      {/* Subtle architectural dot/blueprint grid texture (3-4% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid"
      />

      {/* Soft ambient light orbs (very low opacity 6-10%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#2541F2]/[0.075] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-[380px] w-[380px] rounded-full bg-[#00C27A]/[0.07] blur-[110px]"
      />

      {/* Top/Bottom editorial vignette so grid blends seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF9F6] to-transparent"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column: Editorial Story & CTAs */}
          <div className="lg:col-span-6">
            {/* Animated Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5429]/30 bg-white/95 px-3.5 py-1.5 shadow-[0_2px_10px_rgba(13,16,37,0.03)]"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C27A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00C27A]" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.06em] text-[#0D1025] whitespace-nowrap">
                INDIA&apos;S REGULATORY SIMULATION OS
              </span>
            </motion.div>

            {/* Monumental Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.65, ease: EASE }}
              className="mt-6 font-display text-[2.05rem] font-bold leading-[1.09] tracking-[-0.03em] text-[#0D1025] text-balance sm:text-[3.05rem] lg:text-[3.25rem] xl:text-[3.85rem]"
            >
              Stop teaching compliance on slides. Start{' '}
              <span className="relative inline-block font-editorial-italic text-[#2541F2] text-[1.12em] tracking-[-0.01em] px-0.5">
                simulating
                <svg
                  viewBox="0 0 240 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full h-[13px] overflow-visible"
                >
                  <motion.path
                    d="M3 15.5C52 5.5 148 3.5 237 11.5"
                    stroke="#2541F2"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{ delay: 0.55, duration: 0.85, ease: EASE }}
                  />
                  <motion.path
                    d="M42 20C98 14 176 12.5 224 16"
                    stroke="#FF5429"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.75 }}
                    transition={{ delay: 0.82, duration: 0.6, ease: EASE }}
                  />
                </svg>
              </span>{' '}
              execution.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.6, ease: EASE }}
              className="mt-6 max-w-[54ch] text-[15.5px] sm:text-[17px] leading-[1.65] text-[#474B63]"
            >
              RegTale pairs working industry expert mentors with a live
              browser-based dossier simulator—turning global regulatory
              frameworks into hands-on execution across eCTD, CTD, and ACTD.
            </motion.p>

            {/* CTA Pair */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.55, ease: EASE }}
              className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <motion.a
                href="#launch-os"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2541F2] px-6 text-[14.5px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(37,65,242,0.55)] hover:bg-[#1B32CC] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
              >
                <span>Explore Programs &amp; Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#ecosystem"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#D4D1C7] bg-white px-5.5 text-[14.5px] font-semibold text-[#0D1025] hover:border-[#0D1025] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
              >
                <span>Watch Engine</span>
                <ArrowDown className="w-4 h-4 text-[#474B63] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#0D1025]" />
              </motion.a>
            </motion.div>

            {/* 3 Honest Micro Proof Pills (zero fake metrics) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.55, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {PROOF_ITEMS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[#474B63]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#2541F2]" />
                  <span className="whitespace-nowrap">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive RegTale OS Live Window */}
          <div className="lg:col-span-6 lg:pl-2 xl:pl-4 py-2 lg:py-6">
            <RegTaleOsPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
