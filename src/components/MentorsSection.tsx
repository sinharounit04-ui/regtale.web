import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Globe2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  MENTOR_TRACKS,
  REVIEW_LOOP_STEPS,
  type AccentTone,
  type MentorTrack,
} from '../data/ecosystemData';

const EASE = [0.22, 1, 0.36, 1] as const;

const TRACK_ICONS = {
  'cmc-quality': FlaskConical,
  'global-submissions': Send,
  'agency-strategy': Globe2,
  'medtech-qms': Cpu,
} as const;

function getToneStyles(tone: AccentTone) {
  switch (tone) {
    case 'cobalt':
      return {
        topStrip: 'bg-[#2541F2]',
        iconBox: 'bg-[#EEF1FF] border-[#2541F2]/25 text-[#2541F2]',
        badge: 'bg-[#EEF1FF] text-[#2541F2] border-[#2541F2]/20',
      };
    case 'emerald':
      return {
        topStrip: 'bg-[#00C27A]',
        iconBox: 'bg-[#E5FBF2] border-[#00C27A]/30 text-[#047857]',
        badge: 'bg-[#E5FBF2] text-[#047857] border-[#00C27A]/30',
      };
    case 'coral':
      return {
        topStrip: 'bg-[#FF5429]',
        iconBox: 'bg-[#FFF0EC] border-[#FF5429]/25 text-[#CC3B17]',
        badge: 'bg-[#FFF0EC] text-[#CC3B17] border-[#FF5429]/25',
      };
    case 'amber':
      return {
        topStrip: 'bg-[#FFB800]',
        iconBox: 'bg-[#FFF8E1] border-[#FFB800]/40 text-[#9A6700]',
        badge: 'bg-[#FFF8E1] text-[#9A6700] border-[#FFB800]/35',
      };
  }
}

function MentorTrackCard({
  track,
  index,
}: {
  track: MentorTrack;
  index: number;
}) {
  const styles = getToneStyles(track.tone);
  const Icon =
    TRACK_ICONS[track.id as keyof typeof TRACK_ICONS] ?? FlaskConical;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: 0.06 * index, duration: 0.55, ease: EASE }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E6E4DD] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0D1025]/25 hover:shadow-[0_18px_36px_-22px_rgba(13,16,37,0.2)]"
    >
      {/* Subtle colored top accent strip */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] ${styles.topStrip}`}
      />

      <div>
        <div className="flex items-start justify-between gap-3">
          {/* Geometric Domain Emblem (or future real mentor photo if supplied) */}
          {track.photoUrl ? (
            <img
              src={track.photoUrl}
              alt={track.realName ?? track.title}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-xl border border-[#E6E4DD] object-cover"
            />
          ) : (
            <div
              className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${styles.iconBox}`}
            >
              <Icon className="h-5.5 w-5.5" />
            </div>
          )}

          <span
            className={`font-mono text-[10px] font-medium tracking-[0.03em] px-2.5 py-1 rounded-full border whitespace-nowrap ${styles.badge}`}
          >
            {track.badge}
          </span>
        </div>

        <h3 className="mt-5 font-display text-[1.16rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#0D1025]">
          {track.title}
        </h3>

        {track.realName && (
          <div className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-[#2541F2]">
            <span>{track.realName}</span>
            {track.linkedinUrl && (
              <a
                href={track.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${track.realName} LinkedIn profile`}
                className="inline-flex items-center hover:text-[#1B32CC]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}

        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#474B63]">
          {track.description}
        </p>
      </div>

      {/* Mini Mono Tags */}
      <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-4 border-t border-[#E6E4DD]/80">
        {track.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] font-medium text-[#474B63] bg-[#FAF9F6] border border-[#E6E4DD] rounded-md px-2 py-0.5 whitespace-nowrap"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function MentorsSection() {
  const [activeStepId, setActiveStepId] = useState<string>(
    REVIEW_LOOP_STEPS[0].id
  );
  const activeStep =
    REVIEW_LOOP_STEPS.find((s) => s.id === activeStepId) ?? REVIEW_LOOP_STEPS[0];

  return (
    <section
      id="mentors"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7"
          >
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#FF5429]">
              03 / INDUSTRY MENTORS
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              Learned from those who{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                actually file.
              </span>{' '}
              Not just slides.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
            className="lg:col-span-5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#474B63]"
          >
            Every live cohort and review desk is anchored by practicing
            Regulatory Affairs professionals guiding learners through real
            submission logic, naming flaws, and technical interviews.
          </motion.p>
        </div>

        {/* 4 Interactive Mentor Track Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MENTOR_TRACKS.map((track, idx) => (
            <MentorTrackCard key={track.id} track={track} index={idx} />
          ))}
        </div>

        {/* Interactive Midnight Ink "Inside a Mentor Review Session" Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
          className="relative mt-8 overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#0D1025] p-6 sm:p-8 text-white shadow-[0_24px_56px_-24px_rgba(13,16,37,0.45)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-48 w-72 rounded-full bg-[#2541F2]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-6 h-44 w-56 rounded-full bg-[#00C27A]/12 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-5 border-b border-white/[0.09]">
              <div>
                <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#4CE5A9]">
                  INSIDE A MENTOR REVIEW SESSION
                </span>
                <h3 className="mt-1 font-display text-[1.25rem] sm:text-[1.4rem] font-bold tracking-[-0.02em] text-white">
                  A structured 3-step live feedback loop
                </h3>
              </div>

              <span className="font-mono text-[10.5px] text-white/60 whitespace-nowrap">
                Select a step to preview
              </span>
            </div>

            {/* 3 Clickable Loop Steps */}
            <div
              role="tablist"
              aria-label="Mentor review session feedback loop"
              className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3"
            >
              {REVIEW_LOOP_STEPS.map((step) => {
                const isActive = step.id === activeStepId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepId(step.id)}
                    className={`relative rounded-xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A] ${
                      isActive
                        ? 'border-[#00C27A] bg-white/[0.08] shadow-[0_0_24px_-8px_rgba(0,194,122,0.55)]'
                        : 'border-white/[0.1] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-medium tracking-[0.06em] ${
                          isActive ? 'text-[#4CE5A9]' : 'text-white/55'
                        }`}
                      >
                        {step.step} · {step.title}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#00C27A]"
                        />
                      )}
                    </div>
                    <p
                      className={`mt-2 text-[13.5px] leading-[1.55] ${
                        isActive ? 'text-white/95' : 'text-white/70'
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Subtle Active Step Context Bar */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#060816] px-4 py-2.5"
              >
                <span className="font-mono text-[11px] text-[#4CE5A9]">
                  Active Desk · {activeStep.step} {activeStep.title}
                </span>
                <span className="font-mono text-[10.5px] text-white/65">
                  {activeStep.meta}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Honest Footnote Chip */}
        <div className="mt-6 flex justify-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-4 py-2 text-[12px] font-medium text-[#474B63]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#047857]" />
            <span>
              Active working professionals across Pharma &amp; MedTech RA ·
              Individual faculty rosters shared per cohort.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
