import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  PlaySquare,
  Presentation,
  Repeat2,
} from 'lucide-react';
import { journeyStages, type FormatAccentKey } from '../data/programsData';

const EASE = [0.22, 1, 0.36, 1] as const;

const STAGE_ICONS = {
  orient: Compass,
  execute: PlaySquare,
  defend: Presentation,
} as const;

const STAGE_ACCENTS: Record<
  FormatAccentKey,
  {
    pillBg: string;
    stepText: string;
    darkBadge: string;
    iconColor: string;
  }
> = {
  cobalt: {
    pillBg: 'bg-[#2541F2]',
    stepText: 'text-[#2541F2]',
    darkBadge: 'border-[#2541F2]/45 bg-[#2541F2]/25 text-[#A5B4FC]',
    iconColor: 'text-[#9FB0FF]',
  },
  emerald: {
    pillBg: 'bg-[#047857]',
    stepText: 'text-[#047857]',
    darkBadge: 'border-[#00C27A]/40 bg-[#00C27A]/15 text-[#4CE5A9]',
    iconColor: 'text-[#4CE5A9]',
  },
  coral: {
    pillBg: 'bg-[#C23414]',
    stepText: 'text-[#C23414]',
    darkBadge: 'border-[#FF5429]/45 bg-[#FF5429]/20 text-[#FFA28A]',
    iconColor: 'text-[#FFA28A]',
  },
};

export function JourneySection() {
  const [activeId, setActiveId] = useState<'orient' | 'execute' | 'defend'>(
    'orient'
  );
  const activeStage =
    journeyStages.find((stage) => stage.id === activeId) ?? journeyStages[0];
  const activeStyle = STAGE_ACCENTS[activeStage.accent];
  const ActiveIcon = STAGE_ICONS[activeStage.id];

  return (
    <section
      id="journey"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#047857]">
              07 / HOW COHORTS RUN
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              From blank workspace to{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                defended
              </span>{' '}
              dossier.
            </h2>
          </div>

          <p className="max-w-[44ch] text-[15px] leading-[1.65] text-[#474B63]">
            Across 3-Month, 6-Month, and 1-Year formats, every cohort moves
            through the same three-stage execution loop—scaling in breadth and
            review depth with duration.
          </p>
        </motion.div>

        {/* Interactive 3-Stage Selector Grid */}
        <div
          role="tablist"
          aria-label="Cohort execution stages"
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {journeyStages.map((stage) => {
            const isActive = stage.id === activeId;
            const style = STAGE_ACCENTS[stage.accent];
            const Icon = STAGE_ICONS[stage.id];
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`journey-panel-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={`relative text-left rounded-2xl border p-5 sm:p-6 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]/40 ${
                  isActive
                    ? 'border-[#0D1025] bg-[#FAF9F6] shadow-[0_14px_30px_-22px_rgba(13,16,37,0.28)]'
                    : 'border-[#E6E4DD] bg-white hover:border-[#0D1025]/30'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="journey-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-x-6 top-0 h-[3px] rounded-b-full ${style.pillBg}`}
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[12px] font-semibold tracking-[0.08em] ${style.stepText}`}
                  >
                    {stage.step} / {stage.title.toUpperCase()}
                  </span>
                  <Icon
                    className={`h-4.5 w-4.5 ${
                      isActive ? style.stepText : 'text-[#474B63]'
                    }`}
                  />
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#474B63]">
                  {stage.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* High-Contrast Midnight Electric Ink Stage Detail Panel */}
        <div className="mt-6 overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#0D1025] p-6 sm:p-8 lg:p-10 text-white shadow-[0_24px_54px_-28px_rgba(13,16,37,0.48)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              id={`journey-panel-${activeStage.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE }}
            >
              {/* Top Meta Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/[0.1] pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.06]">
                    <ActiveIcon className={`h-5 w-5 ${activeStyle.iconColor}`} />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.08em] text-white/60">
                      {activeStage.workspaceBadge}
                    </span>
                    <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-white">
                      {activeStage.step} · {activeStage.title}
                    </h3>
                  </div>
                </div>

                <span
                  className={`self-start sm:self-auto inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-medium tracking-[0.06em] whitespace-nowrap ${activeStyle.darkBadge}`}
                >
                  {activeStage.outputTag}
                </span>
              </div>

              {/* 3-Column Execution Breakdown */}
              <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-5">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#9FB0FF]">
                    Learner Action
                  </span>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-white/90">
                    {activeStage.learnerAction}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-5">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#4CE5A9]">
                    Mentor Guidance
                  </span>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-white/90">
                    {activeStage.mentorGuidance}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-5">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD154]" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#FFD154]">
                      Tangible Outcome
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-white/90">
                    {activeStage.tangibleOutcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08] font-mono text-[10.5px] text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <Repeat2 className="h-3.5 w-3.5 text-[#4CE5A9]" />
                  Consistent across 3-Month, 6-Month &amp; 1-Year formats
                </span>
                <span>Browser-based · eCTD 3.2.2 / CTD / ACTD</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
