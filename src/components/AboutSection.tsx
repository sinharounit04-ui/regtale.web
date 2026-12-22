import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Users2 } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    title: 'Active Industry Mentors',
    copy: 'Guided by working RA professionals, not outdated slides.',
    Icon: Users2,
    iconBg: 'bg-[#FFF0EC] border-[#FF5429]/25',
    iconColor: 'text-[#FF5429]',
  },
  {
    title: 'Multi-Format Simulator',
    copy: 'Practice workflows across eCTD, CTD, and ACTD structures.',
    Icon: Layers,
    iconBg: 'bg-[#EEF1FF] border-[#2541F2]/25',
    iconColor: 'text-[#2541F2]',
  },
  {
    title: 'Verifiable Proof-of-Work',
    copy: 'Graduate with structured dossier sequences you can actually show.',
    Icon: ShieldCheck,
    iconBg: 'bg-[#E5FBF2] border-[#00C27A]/30',
    iconColor: 'text-[#00A366]',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-60"
      />

      {/* Oversized subtle watermarked editorial anchor (~3% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden select-none"
      >
        <span className="font-display font-bold text-[clamp(6rem,18vw,16rem)] leading-none tracking-[-0.04em] text-[#0D1025]/[0.03] whitespace-nowrap">
          REGTALE
        </span>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 5 / 7 Editorial Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column (5-col) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5"
          >
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
              [ WHAT IS REGTALE ]
            </span>

            <h2 className="mt-4 font-display text-[2rem] sm:text-[2.45rem] lg:text-[2.65rem] font-bold leading-[1.09] tracking-[-0.03em] text-[#0D1025] text-balance">
              Built where academic theory ends and{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                real filing
              </span>{' '}
              begins.
            </h2>
          </motion.div>

          {/* Right Column (7-col) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
            className="lg:col-span-7 lg:pt-7 space-y-4 max-w-[65ch]"
          >
            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#474B63]">
              RegTale is a regulatory affairs mentorship and simulation platform
              designed to bridge classroom definitions and real submission desk
              work. It connects working industry professionals with a live,
              browser-based dossier workspace—so learners practice structuring,
              indexing, and reviewing regulatory sequences instead of only
              reading guidelines.
            </p>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#474B63]">
              Built first around global pharmaceutical dossier standards like{' '}
              <span className="font-mono text-[13.5px] font-medium text-[#0D1025]">
                eCTD 3.2.2
              </span>
              , CTD, and ACTD, the same simulation engine expands cleanly into
              adjacent life sciences tracks—including Medical Devices—as global
              regulatory expectations continue to converge.
            </p>
          </motion.div>
        </div>

        {/* 3-Pillar Horizontal Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {PILLARS.map(({ title, copy, Icon, iconBg, iconColor }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: 0.08 * idx, duration: 0.55, ease: EASE }}
              className="group rounded-2xl border border-[#E6E4DD] bg-white p-6 transition-all duration-200 hover:border-[#0D1025]/25 hover:shadow-[0_14px_30px_-18px_rgba(13,16,37,0.16)]"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${iconBg}`}
              >
                <Icon className={`h-5 w-5 ${iconColor}`} />
              </div>
              <h3 className="mt-4 font-display text-[17px] font-bold tracking-[-0.02em] text-[#0D1025]">
                {title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#474B63]">
                {copy}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Slim Highlighted Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ delay: 0.16, duration: 0.55, ease: EASE }}
          className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-2xl border border-[#2541F2]/20 bg-white px-5 py-4 shadow-[0_6px_22px_-16px_rgba(37,65,242,0.3)]"
        >
          <p className="font-display text-[15px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[#0D1025]">
            Theory helps you pass exams.{' '}
            <span className="font-editorial-italic text-[#2541F2] text-[1.15em]">
              Proof-of-work
            </span>{' '}
            helps you stand out in interviews.
          </p>
          <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#474B63] shrink-0 whitespace-nowrap">
            ICH &amp; Global Concepts Simulated
          </span>
        </motion.div>
      </div>
    </section>
  );
}
