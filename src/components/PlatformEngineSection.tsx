import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Archive,
  ArrowRight,
  Check,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderOpen,
  Globe2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  DOSSIER_FORMATS,
  JURISDICTIONS,
  PIPELINE_LOG_STEPS,
  VALIDATOR_MODES,
  getFormatById,
  getJurisdictionByAgency,
  type DossierFormatId,
} from '../data/platformData';

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------- Card 01: Multi-Format Workspace -------------------- */
function FormatWorkspaceCard() {
  const [formatId, setFormatId] = useState<DossierFormatId>('ectd');
  const current = getFormatById(formatId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: EASE }}
      className="flex h-full flex-col justify-between rounded-[22px] border border-[#E6E4DD] bg-white p-6 sm:p-7 shadow-[0_10px_34px_-24px_rgba(13,16,37,0.16)] lg:col-span-7"
    >
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#2541F2]">
              01 / WORKSPACE
            </span>
            <h3 className="mt-1 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-[#0D1025]">
              Multi-Format Dossier Workspace
            </h3>
          </div>

          {/* Segmented Switcher Pill with layoutId */}
          <div
            role="tablist"
            aria-label="Select dossier format"
            className="inline-flex items-center rounded-full border border-[#E6E4DD] bg-[#FAF9F6] p-1 self-start sm:self-auto"
          >
            {DOSSIER_FORMATS.map((fmt) => {
              const isActive = fmt.id === formatId;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFormatId(fmt.id)}
                  className={`relative rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] ${
                    isActive ? 'text-white' : 'text-[#474B63] hover:text-[#0D1025]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="platform-format-pill"
                      transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#2541F2]"
                    />
                  )}
                  <span className="relative z-10">{fmt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Tree Canvas */}
        <div className="mt-5 rounded-2xl border border-[#E6E4DD] bg-[#FAF9F6] p-4 min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E4DD]">
                <span className="font-mono text-[11px] font-medium text-[#0D1025]">
                  {current.structureLabel}
                </span>
                <span className="font-mono text-[10px] text-[#474B63]">
                  {current.nodes.length} top-level nodes
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {current.nodes.map((node) => (
                  <div
                    key={node.id}
                    className={`rounded-xl border px-3 py-2.5 transition-colors ${
                      node.children
                        ? 'border-[#2541F2]/30 bg-white shadow-[0_6px_16px_-12px_rgba(37,65,242,0.22)]'
                        : 'border-[#E6E4DD]/90 bg-white/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <FolderOpen
                          className={`h-3.5 w-3.5 shrink-0 ${
                            node.children ? 'text-[#2541F2]' : 'text-[#474B63]'
                          }`}
                        />
                        <span className="font-mono text-[11.5px] font-medium text-[#0D1025] shrink-0">
                          {node.path}
                        </span>
                        <span className="text-[12.5px] text-[#474B63] truncate">
                          {node.label}
                        </span>
                      </div>
                      <span
                        className={`hidden sm:inline-flex font-mono text-[9.5px] font-medium px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap ${
                          node.children
                            ? 'bg-[#EEF1FF] text-[#2541F2]'
                            : 'bg-[#FAF9F6] text-[#474B63] border border-[#E6E4DD]'
                        }`}
                      >
                        {node.tag}
                      </span>
                    </div>

                    {/* Expanded Sub-Nodes (3.2.S & 3.2.P for eCTD 3.2.2) */}
                    {node.children && (
                      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 pl-5">
                        {node.children.map((child) => (
                          <div
                            key={child.code}
                            className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-1.5"
                          >
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="font-mono text-[10.5px] font-medium text-[#2541F2] shrink-0">
                                {child.code}
                              </span>
                              <span className="text-[11.5px] font-medium text-[#0D1025] truncate">
                                {child.name}
                              </span>
                            </div>
                            <span className="font-mono text-[9px] font-medium px-1.5 py-0.5 rounded bg-[#E5FBF2] text-[#008C58] shrink-0">
                              {child.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Caption Badge */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3 py-1 font-mono text-[10.5px] text-[#474B63]">
          One simulator • Three global submission structures
        </span>
        <span className="font-mono text-[10.5px] text-[#474B63]/80">
          {current.id === 'ectd' ? 'Active: eCTD 3.2.2' : `Active: ${current.label}`}
        </span>
      </div>
    </motion.div>
  );
}

/* -------------------- Card 02: Naming & Leaf Validator -------------------- */
function NamingValidatorCard() {
  const [mode, setMode] = useState<'flawed' | 'fixed'>('flawed');
  const current = VALIDATOR_MODES[mode];
  const isFixed = mode === 'fixed';

  // Progress ring math
  const size = 64;
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (current.score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: 0.08, duration: 0.55, ease: EASE }}
      className={`flex h-full flex-col justify-between rounded-[22px] border bg-white p-6 sm:p-7 transition-colors duration-300 lg:col-span-5 ${
        isFixed
          ? 'border-[#00C27A]/45 shadow-[0_14px_34px_-20px_rgba(0,194,122,0.28)]'
          : 'border-[#FF5429]/30 shadow-[0_14px_34px_-20px_rgba(255,84,41,0.22)]'
      }`}
    >
      <div>
        <div className="flex flex-col gap-3">
          <div>
            <span
              className={`font-mono text-[10.5px] font-medium tracking-[0.08em] transition-colors ${
                isFixed ? 'text-[#009960]' : 'text-[#FF5429]'
              }`}
            >
              02 / VALIDATOR
            </span>
            <h3 className="mt-1 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-[#0D1025]">
              Interactive Naming &amp; Leaf Validator
            </h3>
          </div>

          {/* Toggle Switch */}
          <div
            role="tablist"
            aria-label="Toggle validator file state"
            className="inline-flex w-full items-center rounded-full border border-[#E6E4DD] bg-[#FAF9F6] p-1"
          >
            {(['flawed', 'fixed'] as const).map((key) => {
              const spec = VALIDATOR_MODES[key];
              const isActive = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMode(key)}
                  className={`relative flex-1 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] ${
                    isActive
                      ? key === 'fixed'
                        ? 'text-[#0D1025]'
                        : 'text-white'
                      : 'text-[#474B63] hover:text-[#0D1025]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="validator-mode-pill"
                      transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${
                        key === 'fixed' ? 'bg-[#00C27A]' : 'bg-[#FF5429]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{spec.buttonLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* File Chip + Ring */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E6E4DD] bg-[#FAF9F6] p-4">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#474B63]">
              Active Leaf File
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.fileName}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE }}
                className={`mt-1.5 inline-flex max-w-full items-center rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium ${
                  isFixed
                    ? 'border-[#00C27A]/35 bg-[#E5FBF2] text-[#0D1025]'
                    : 'border-[#FF5429]/30 bg-[#FFF0EC] text-[#0D1025]'
                }`}
              >
                <span className="truncate">{current.fileName}</span>
              </motion.div>
            </AnimatePresence>
            <p
              className={`mt-2 font-mono text-[10.5px] font-medium ${
                isFixed ? 'text-[#008C58]' : 'text-[#CC3B17]'
              }`}
            >
              {current.statusLabel}
            </p>
          </div>

          {/* Animated SVG Progress Ring */}
          <div className="relative h-16 w-16 shrink-0">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="h-16 w-16 -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="#E6E4DD"
                strokeWidth={stroke}
                fill="none"
              />
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={isFixed ? '#00C27A' : '#FF5429'}
                strokeWidth={stroke}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.55, ease: EASE }}
              />
            </svg>
            <span
              className={`absolute inset-0 flex items-center justify-center font-mono text-[13px] font-semibold tabular-nums ${
                isFixed ? 'text-[#008C58]' : 'text-[#CC3B17]'
              }`}
            >
              {current.score}%
            </span>
          </div>
        </div>

        {/* Live Check Rows */}
        <AnimatePresence mode="wait">
          <motion.ul
            key={mode}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="mt-4 space-y-2"
          >
            {current.checks.map((check) => (
              <li
                key={check.id}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-[12.5px] font-medium ${
                  check.state === 'pass'
                    ? 'border-[#00C27A]/25 bg-[#E5FBF2]/65 text-[#0D1025]'
                    : check.state === 'warning'
                    ? 'border-[#FFB800]/35 bg-[#FFB800]/10 text-[#0D1025]'
                    : 'border-[#FF5429]/25 bg-[#FFF0EC]/75 text-[#0D1025]'
                }`}
              >
                {check.state === 'pass' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00A366]" />
                ) : check.state === 'warning' ? (
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#D49400]" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-[#FF5429]" />
                )}
                <span>{check.label}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      <p className="mt-4 text-[12.5px] leading-[1.55] text-[#474B63]">
        {current.note}
      </p>
    </motion.div>
  );
}

/* ---------------- Card 03: Publishing Pipeline (Dark Anchor) ---------------- */
function PublishingPipelineCard() {
  const shouldReduceMotion = useReducedMotion();
  const [buildState, setBuildState] = useState<'idle' | 'running' | 'done'>(
    'idle'
  );
  const [visibleSteps, setVisibleSteps] = useState<number>(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const startBuild = () => {
    clearTimers();
    if (shouldReduceMotion) {
      setVisibleSteps(PIPELINE_LOG_STEPS.length);
      setBuildState('done');
      return;
    }

    setBuildState('running');
    setVisibleSteps(1);

    // Total crisp ~1.8s sequence
    const delays = [480, 980, 1520, 1800];
    timersRef.current = [
      window.setTimeout(() => setVisibleSteps(2), delays[0]),
      window.setTimeout(() => setVisibleSteps(3), delays[1]),
      window.setTimeout(() => setVisibleSteps(4), delays[2]),
      window.setTimeout(() => setBuildState('done'), delays[3]),
    ];
  };

  const progressPct =
    buildState === 'idle'
      ? 0
      : Math.min(100, Math.round((visibleSteps / PIPELINE_LOG_STEPS.length) * 100));

  const pipelineNodes = [
    { label: 'Source PDFs', Icon: FileText, activeAt: 1 },
    { label: 'DTD Check', Icon: FileCheck2, activeAt: 2 },
    { label: 'ZIP Package', Icon: Archive, activeAt: 4 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: EASE }}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#0D1025] p-6 sm:p-7 text-white shadow-[0_24px_54px_-22px_rgba(13,16,37,0.5)] lg:col-span-5"
    >
      {/* Subtle dark-mode ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-12 h-48 w-48 rounded-full bg-[#2541F2]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-44 w-52 rounded-full bg-[#00C27A]/15 blur-3xl"
      />

      <div className="relative z-10">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#00C27A]">
          03 / PUBLISHING PIPELINE
        </span>
        <h3 className="mt-1 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-white">
          From loose PDFs to submission-ready ZIP
        </h3>

        {/* 3-Node Visual Pipeline */}
        <div className="relative mt-6 grid grid-cols-3 gap-2">
          {/* Connecting progress track behind icons */}
          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-5 h-[2px] rounded-full bg-white/12 overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#2541F2] to-[#00C27A]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </div>

          {pipelineNodes.map(({ label, Icon, activeAt }) => {
            const isLit = visibleSteps >= activeAt;
            return (
              <div
                key={label}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="rounded-xl bg-[#0D1025]">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isLit
                        ? activeAt === 4
                          ? 'border-[#00C27A] bg-[#00C27A]/20 text-[#4CE5A9] shadow-[0_0_20px_-4px_rgba(0,194,122,0.65)]'
                          : 'border-[#2541F2] bg-[#2541F2]/25 text-[#9FB0FF] shadow-[0_0_18px_-4px_rgba(37,65,242,0.7)]'
                        : 'border-white/15 bg-[#0D1025] text-white/50'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                </div>
                <span
                  className={`mt-2 font-mono text-[10px] font-medium transition-colors ${
                    isLit ? 'text-white' : 'text-white/55'
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Dark Terminal Output Box */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#060816] p-4 font-mono text-[11.5px] leading-[1.7] min-h-[152px] flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08]">
            <div className="flex items-center gap-1.5 text-white/55 text-[10px]">
              <Terminal className="h-3 w-3" />
              <span>regtale-build.log</span>
            </div>
            <span className="text-[10px] text-white/40 tabular-nums">
              {buildState === 'idle'
                ? 'standby'
                : buildState === 'running'
                ? `${progressPct}%`
                : 'complete'}
            </span>
          </div>

          <div className="space-y-1 flex-1" aria-live="polite">
            {visibleSteps === 0 ? (
              <p className="text-white/40">
                $ ready to simulate Sequence 0000 package build.
              </p>
            ) : (
              PIPELINE_LOG_STEPS.slice(0, visibleSteps).map((step) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="flex items-center justify-between gap-2"
                >
                  <span
                    className={
                      step.isFinal
                        ? 'text-[#00C27A] font-medium break-all sm:break-normal'
                        : 'text-white/80'
                    }
                  >
                    {step.text}
                  </span>
                  <span
                    className={`shrink-0 text-[9.5px] px-1.5 py-0.5 rounded ${
                      step.isFinal
                        ? 'bg-[#00C27A]/15 text-[#4CE5A9]'
                        : 'text-[#4CE5A9]/90'
                    }`}
                  >
                    {step.status}
                  </span>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Action Control */}
      <div className="relative z-10 mt-5 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] text-white/50">
          ICH DTD 3.2 · Sequence 0000
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={startBuild}
          disabled={buildState === 'running'}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            buildState === 'done'
              ? 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
              : buildState === 'running'
              ? 'bg-[#2541F2]/60 text-white/80 cursor-wait'
              : 'bg-[#00C27A] text-[#0D1025] hover:bg-[#19D48E]'
          }`}
        >
          {buildState === 'done' ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </>
          ) : buildState === 'running' ? (
            <>
              <Play className="h-3.5 w-3.5 animate-pulse" />
              <span>Building...</span>
            </>
          ) : (
            <>
              <span>Run Test Build</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ----------------- Card 04: Global Jurisdictions Switcher ----------------- */
function JurisdictionsCard() {
  const [selectedAgency, setSelectedAgency] = useState<string>(
    siteConfig.agencies[0]
  );
  const current = getJurisdictionByAgency(selectedAgency);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: 0.08, duration: 0.55, ease: EASE }}
      className="flex h-full flex-col justify-between rounded-[22px] border border-[#E6E4DD] bg-white p-6 sm:p-7 shadow-[0_10px_34px_-24px_rgba(13,16,37,0.16)] lg:col-span-7"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-[#2541F2]">
              04 / JURISDICTIONS
            </span>
            <h3 className="mt-1 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-[#0D1025]">
              One dossier foundation. Every major market.
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E4DD] bg-[#FAF9F6] text-[#2541F2] shrink-0"
          >
            <Globe2 className="h-5 w-5" />
          </span>
        </div>

        {/* All 6 Agencies Pill Selector */}
        <div
          role="tablist"
          aria-label="Global regulatory jurisdictions"
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {siteConfig.agencies.map((agency) => {
            const isSelected = agency === selectedAgency;
            return (
              <button
                key={agency}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`jurisdiction-panel-${agency.replace(/\W+/g, '-').toLowerCase()}`}
                onClick={() => setSelectedAgency(agency)}
                className={`relative rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'bg-[#0D1025] text-white shadow-[0_8px_20px_-10px_rgba(13,16,37,0.45)]'
                    : 'border border-[#E6E4DD] bg-[#FAF9F6] text-[#474B63] hover:border-[#0D1025]/40 hover:text-[#0D1025]'
                }`}
              >
                {agency}
              </button>
            );
          })}
        </div>

        {/* Smooth Transition Detail Panel */}
        <div className="mt-5 rounded-2xl border border-[#E6E4DD] bg-[#FAF9F6] p-5 min-h-[168px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.agency}
              id={`jurisdiction-panel-${current.agency.replace(/\W+/g, '-').toLowerCase()}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-[1.15rem] font-bold text-[#0D1025]">
                      {current.agency}
                    </span>
                    <span aria-hidden="true" className="text-[#D4D1C7]">
                      ·
                    </span>
                    <span className="font-mono text-[11px] text-[#474B63]">
                      {current.regionTag}
                    </span>
                  </div>

                  {/* Format Badge */}
                  <span
                    className={`font-mono text-[10.5px] font-medium px-2.5 py-1 rounded-full border whitespace-nowrap ${
                      current.formatBadge === 'ACTD'
                        ? 'border-[#FF5429]/30 bg-[#FFF0EC] text-[#CC3B17]'
                        : current.formatBadge === 'CTD'
                        ? 'border-[#00C27A]/35 bg-[#E5FBF2] text-[#008C58]'
                        : 'border-[#2541F2]/30 bg-[#EEF1FF] text-[#2541F2]'
                    }`}
                  >
                    {current.formatBadge}
                  </span>
                </div>

                <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#474B63]">
                  {current.moduleFocusTitle}
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#474B63]">
                  {current.moduleFocus}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6E4DD]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E6E4DD] px-3 py-1 font-mono text-[10.5px] font-medium text-[#0D1025]">
                  <Check className="h-3 w-3 text-[#00C27A]" />
                  <span>{current.insightTag}</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#474B63]">
                  {current.structureHint}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10.5px] text-[#474B63]/80">
        {JURISDICTIONS.length} global agency contexts mapped · Simulated concepts
        for educational labs
      </p>
    </motion.div>
  );
}

/* -------------------- Section Shell -------------------- */
export function PlatformEngineSection() {
  return (
    <section
      id="platform"
      className="relative overflow-x-clip border-b border-[#E6E4DD] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <span className="inline-block font-mono text-[11px] font-medium tracking-[0.08em] text-[#2541F2]">
            02 / PLATFORM ENGINE
          </span>
          <h2 className="mt-3 font-display text-[2rem] sm:text-[2.6rem] lg:text-[2.85rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1025] text-balance">
            A regulatory workspace with a{' '}
            <span className="font-editorial-italic text-[#2541F2] text-[1.12em]">
              pulse.
            </span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-[16px] sm:text-[17px] leading-[1.65] text-[#474B63]">
            Explore how RegTale OS simulates real dossier preparation—right
            inside the browser, without expensive enterprise licenses.
          </p>
        </motion.div>

        {/* Asymmetric 12-Column Interactive Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 items-stretch">
          <FormatWorkspaceCard />
          <NamingValidatorCard />
          <PublishingPipelineCard />
          <JurisdictionsCard />
        </div>
      </div>
    </section>
  );
}
