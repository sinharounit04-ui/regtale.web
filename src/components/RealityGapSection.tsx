import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

type ComparisonTab = 'theory' | 'simulation';

const THEORY_ROWS = [
  'No real folder-tree context',
  'No live naming or validation checks',
  'Zero feedback on submission mistakes',
  'Nothing tangible to show recruiters',
] as const;

const SIMULATION_ROWS = [
  'Multi-format sequence building (eCTD / CTD / ACTD)',
  'Instant naming & metadata error detection',
  'Live walkthroughs by working RA mentors',
  'Structured, verifiable capstone output',
] as const;

function TheoryCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#DFDCD3] bg-[#F2F0EA] p-6 sm:p-8">
      <div>
        <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#FF5429]">
          PASSIVE LEARNING
        </span>
        <h3 className="mt-3 font-display text-[1.5rem] sm:text-[1.7rem] font-bold tracking-[-0.025em] text-[#0D1025]">
          Static slides &amp; recall
        </h3>
        <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#474B63]">
          Disconnected templates, textbook definitions, and exams that reward
          memorizing rules over executing workflows.
        </p>

        <ul className="mt-7 divide-y divide-[#DFDCD3]/90 border-t border-[#DFDCD3]/90">
          {THEORY_ROWS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 py-3.5 text-[14.5px] font-medium text-[#474B63]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0EC] border border-[#FF5429]/25 text-[#FF5429]"
              >
                <X className="h-3 w-3 stroke-[2.5]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 font-mono text-[11px] text-[#474B63]/80">
        Outcome · Knowledge without execution context
      </p>
    </div>
  );
}

function SimulationCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#2541F2] bg-white p-6 sm:p-8 ring-1 ring-[#2541F2]/25 shadow-[0_24px_54px_-22px_rgba(37,65,242,0.22)]">
      <div>
        <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
          EXECUTABLE CONFIDENCE
        </span>
        <h3 className="mt-3 font-display text-[1.5rem] sm:text-[1.7rem] font-bold tracking-[-0.025em] text-[#0D1025]">
          Live dossiers &amp; validation
        </h3>
        <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#474B63]">
          Build folder hierarchies, resolve real compliance flags, and
          understand the chain of evidence before stepping into industry.
        </p>

        <ul className="mt-7 divide-y divide-[#E6E4DD] border-t border-[#E6E4DD]">
          {SIMULATION_ROWS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 py-3.5 text-[14.5px] font-semibold text-[#0D1025]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5FBF2] border border-[#00C27A]/35 text-[#00A366]"
              >
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 font-mono text-[11px] font-medium text-[#009960]">
        Outcome · Showable sequence &amp; workflow fluency
      </p>
    </div>
  );
}

export function RealityGapSection() {
  const [mobileTab, setMobileTab] = useState<ComparisonTab>('simulation');

  return (
    <section
      id="reality-gap"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#FF5429]">
            01 / THE REALITY GAP
          </span>
          <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
            Theory explains the rules. Simulation{' '}
            <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
              builds the operator.
            </span>
          </h2>
        </motion.div>

        {/* Mobile View Toggle (hidden md+) */}
        <div className="mt-8 md:hidden">
          <div
            role="tablist"
            aria-label="Compare traditional theory and RegTale simulation"
            className="inline-flex w-full items-center rounded-full border border-[#E6E4DD] bg-[#F2F0EA] p-1"
          >
            {(
              [
                { id: 'theory', label: 'Traditional Theory' },
                { id: 'simulation', label: 'RegTale Simulation' },
              ] as const
            ).map((tab) => {
              const isActive = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMobileTab(tab.id)}
                  className={`relative flex-1 rounded-full py-2 px-3 text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] ${
                    isActive ? 'text-white' : 'text-[#474B63]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="reality-gap-mobile-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${
                        tab.id === 'simulation' ? 'bg-[#2541F2]' : 'bg-[#0D1025]'
                      }`}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileTab}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                {mobileTab === 'theory' ? <TheoryCard /> : <SimulationCard />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Side-by-Side Split with Centered Circular Arrow Bridge */}
        <div className="relative mt-10 hidden md:grid md:grid-cols-2 md:gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <TheoryCard />
          </motion.div>

          {/* Centered Circular Electric Cobalt Arrow Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.18, duration: 0.45, ease: EASE }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#FAF9F6] bg-[#2541F2] text-white shadow-[0_12px_26px_-8px_rgba(37,65,242,0.55)]"
          >
            <ArrowRight className="h-5 w-5" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
          >
            <SimulationCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
