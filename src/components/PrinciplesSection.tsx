import { motion } from 'framer-motion';
import { Cpu, Globe2, ShieldCheck, Users2 } from 'lucide-react';
import {
  operatingPrinciples,
  type PrincipleIconKey,
} from '../data/programsData';

const EASE = [0.22, 1, 0.36, 1] as const;

const PRINCIPLE_ICONS: Record<PrincipleIconKey, typeof Cpu> = {
  cpu: Cpu,
  users: Users2,
  shield: ShieldCheck,
  globe: Globe2,
};

const PRINCIPLE_STYLES = {
  cobalt: {
    iconBox: 'bg-[#EEF1FF] border-[#2541F2]/25 text-[#2541F2]',
    indexText: 'text-[#2541F2]',
  },
  emerald: {
    iconBox: 'bg-[#E5FBF2] border-[#00C27A]/35 text-[#047857]',
    indexText: 'text-[#047857]',
  },
  coral: {
    iconBox: 'bg-[#FFF0EC] border-[#FF5429]/30 text-[#C23414]',
    indexText: 'text-[#C23414]',
  },
  amber: {
    iconBox: 'bg-[#FFF8E1] border-[#FFB800]/40 text-[#9A6700]',
    indexText: 'text-[#9A6700]',
  },
} as const;

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#F3F2EC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#C23414]">
              08 / OPERATING PRINCIPLES
            </span>
            <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
              Built on rigor, clarity, and{' '}
              <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
                honest
              </span>{' '}
              standards.
            </h2>
          </div>

          <p className="lg:col-span-5 text-[15px] leading-[1.65] text-[#474B63]">
            Four commitments that govern how RegTale builds its simulation
            workspace, selects practicing mentors, and communicates outcomes.
          </p>
        </motion.div>

        {/* 2x2 Architectural Commitments Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {operatingPrinciples.map((principle, idx) => {
            const Icon = PRINCIPLE_ICONS[principle.icon];
            const styles = PRINCIPLE_STYLES[principle.accent];
            return (
              <motion.article
                key={principle.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: idx * 0.05, duration: 0.45, ease: EASE }}
                className="flex items-start gap-4 sm:gap-5 rounded-2xl border border-[#E6E4DD] bg-white p-6 sm:p-7 shadow-[0_10px_28px_-22px_rgba(13,16,37,0.16)]"
              >
                <div
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`font-mono text-[10.5px] font-semibold tracking-[0.08em] ${styles.indexText}`}
                  >
                    PRINCIPLE {principle.index}
                  </span>
                  <h3 className="mt-1 font-display text-[1.2rem] font-bold tracking-[-0.02em] text-[#0D1025]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#474B63]">
                    {principle.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
