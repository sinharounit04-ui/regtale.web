import { motion } from 'framer-motion';
import {
  Check,
  Laptop,
  Layers,
  Minus,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  FUTURE_PROOF_ITEMS,
  type CellMarker,
} from '../data/ecosystemData';

const EASE = [0.22, 1, 0.36, 1] as const;

const FUTURE_ICONS = [ShieldCheck, Laptop, Layers] as const;

function MarkerIcon({ marker, highlight }: { marker: CellMarker; highlight?: boolean }) {
  if (marker === 'check') {
    return (
      <span
        aria-hidden="true"
        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          highlight
            ? 'border-[#00C27A]/40 bg-[#E5FBF2] text-[#047857]'
            : 'border-[#00C27A]/30 bg-[#E5FBF2] text-[#047857]'
        }`}
      >
        <Check className="h-3 w-3 stroke-[2.75]" />
      </span>
    );
  }
  if (marker === 'cross') {
    return (
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#FF5429]/25 bg-[#FFF0EC] text-[#CC3B17]"
      >
        <X className="h-3 w-3 stroke-[2.5]" />
      </span>
    );
  }
  if (marker === 'minus') {
    return (
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D4D1C7] bg-white text-[#474B63]"
      >
        <Minus className="h-3 w-3 stroke-[2.5]" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[12px] text-[#474B63]"
    >
      —
    </span>
  );
}

export function WhyRegTaleSection() {
  return (
    <section
      id="why-regtale"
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
          <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
            04 / WHY REGTALE
          </span>
          <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
            Why serious teams choose{' '}
            <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
              execution
            </span>{' '}
            over passive courses.
          </h2>
        </motion.div>

        {/* Desktop 4-Column Comparison Matrix (hidden md:block) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
          className="mt-10 hidden md:block overflow-hidden rounded-[22px] border border-[#E6E4DD] bg-white shadow-[0_14px_38px_-26px_rgba(13,16,37,0.16)]"
        >
          <table className="w-full border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[24%] border-b border-[#E6E4DD] px-6 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#474B63]"
                >
                  Criterion
                </th>
                <th
                  scope="col"
                  className="w-[21%] border-b border-[#E6E4DD] bg-[#F4F2EC] px-5 py-5 font-display text-[14.5px] font-bold text-[#0D1025]"
                >
                  Self-Study PDFs
                </th>
                <th
                  scope="col"
                  className="w-[23%] border-b border-[#E6E4DD] bg-[#FAF9F6] px-5 py-5 font-display text-[14.5px] font-bold text-[#0D1025]"
                >
                  Traditional Lecture Courses
                </th>
                <th
                  scope="col"
                  className="w-[32%] rounded-tr-[21px] border-l-2 border-r-2 border-t-2 border-b border-t-[#2541F2] border-l-[#2541F2] border-r-[#2541F2] border-b-[#D5DCFF] bg-[#F0F3FF] px-6 py-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15.5px] font-bold text-[#0D1025]">
                      RegTale OS + Mentors
                    </span>
                    <span className="font-mono text-[9.5px] font-medium tracking-[0.06em] rounded-full border border-[#FF5429]/30 bg-[#FFF0EC] px-2.5 py-0.5 text-[#CC3B17] whitespace-nowrap">
                      RECOMMENDED
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, idx) => {
                const isLast = idx === COMPARISON_ROWS.length - 1;
                const rowBorder = isLast ? '' : 'border-b border-[#E6E4DD]';
                return (
                  <tr
                    key={row.id}
                    className="group transition-colors hover:bg-[#FAF9F6]/60"
                  >
                    <th
                      scope="row"
                      className={`${rowBorder} px-6 py-4.5 font-display text-[14px] font-semibold text-[#0D1025]`}
                    >
                      {row.criterion}
                    </th>
                    <td
                      className={`${rowBorder} bg-[#F4F2EC]/75 px-5 py-4.5 text-[13.5px] text-[#474B63]`}
                    >
                      <div className="flex items-start gap-2">
                        <MarkerIcon marker={row.selfStudy.marker} />
                        <span>{row.selfStudy.text}</span>
                      </div>
                    </td>
                    <td
                      className={`${rowBorder} bg-[#FAF9F6]/70 px-5 py-4.5 text-[13.5px] text-[#474B63]`}
                    >
                      <div className="flex items-start gap-2">
                        <MarkerIcon marker={row.traditional.marker} />
                        <span>{row.traditional.text}</span>
                      </div>
                    </td>
                    <td
                      className={`border-l-2 border-r-2 border-l-[#2541F2] border-r-[#2541F2] bg-[#F8FAFF] px-6 py-4.5 text-[14px] font-semibold text-[#0D1025] ${
                        isLast
                          ? 'rounded-br-[21px] border-b-2 border-b-[#2541F2]'
                          : 'border-b border-b-[#E3E8FF]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <MarkerIcon marker={row.regtale.marker} highlight />
                        <span>{row.regtale.text}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Stacked Cards (md:hidden — zero squished table text on 360px!) */}
        <div className="mt-8 space-y-3.5 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.id}
              className="overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white"
            >
              <div className="border-b border-[#E6E4DD] bg-[#FAF9F6] px-4 py-3">
                <h3 className="font-display text-[15px] font-bold text-[#0D1025]">
                  {row.criterion}
                </h3>
              </div>
              <div className="divide-y divide-[#E6E4DD]">
                <div className="flex items-start justify-between gap-3 bg-[#F4F2EC]/60 px-4 py-2.5 text-[13px]">
                  <span className="font-mono text-[10.5px] text-[#474B63] shrink-0 pt-0.5">
                    Self-Study
                  </span>
                  <div className="flex items-start gap-1.5 text-right text-[#474B63]">
                    <MarkerIcon marker={row.selfStudy.marker} />
                    <span>{row.selfStudy.text}</span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-2.5 text-[13px]">
                  <span className="font-mono text-[10.5px] text-[#474B63] shrink-0 pt-0.5">
                    Lecture Courses
                  </span>
                  <div className="flex items-start gap-1.5 text-right text-[#474B63]">
                    <MarkerIcon marker={row.traditional.marker} />
                    <span>{row.traditional.text}</span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3 bg-[#F0F3FF] px-4 py-3 text-[13.5px] border-t border-[#2541F2]/25">
                  <span className="font-mono text-[10.5px] font-medium text-[#2541F2] shrink-0 pt-0.5">
                    RegTale OS
                  </span>
                  <div className="flex items-start gap-1.5 text-right font-semibold text-[#0D1025]">
                    <MarkerIcon marker={row.regtale.marker} highlight />
                    <span>{row.regtale.text}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Card Slim Horizontal Highlight Bar — What Makes Us Future-Proof */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FUTURE_PROOF_ITEMS.map((item, idx) => {
            const Icon = FUTURE_ICONS[idx] ?? ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: 0.06 * idx, duration: 0.45, ease: EASE }}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E6E4DD] bg-white px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#2541F2]/20 bg-[#EEF1FF] text-[#2541F2]"
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-[14.5px] font-bold text-[#0D1025]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-[1.5] text-[#474B63]">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
