import { useState, useRef, useMemo } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCode2,
  FolderOpen,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  calculateModuleProgress,
  cloneDossierModules,
  getModuleStatus,
  getNextPendingCheck,
  validateChecklistNode,
  type DossierModule,
  type ModuleId,
  type NodeStatus,
} from '../data/dossierData';

const EASE = [0.22, 1, 0.36, 1] as const;

function getStatusBadgeClasses(status: NodeStatus): string {
  switch (status) {
    case 'VALIDATED':
      return 'bg-[#00C27A]/15 text-[#4CE5A9] border-[#00C27A]/35';
    case 'PENDING':
      return 'bg-[#FFB800]/15 text-[#FFD154] border-[#FFB800]/35';
    case 'OVERVIEW':
      return 'bg-[#2541F2]/25 text-[#93A6FF] border-[#2541F2]/45';
  }
}

export function RegTaleOsPreview() {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const [modules, setModules] = useState<DossierModule[]>(() =>
    cloneDossierModules()
  );
  const [activeId, setActiveId] = useState<ModuleId>('m3');
  const [celebrationKey, setCelebrationKey] = useState(0);
  const [hasModified, setHasModified] = useState(false);

  // Subtle 3D tilt values (desktop fine-pointer only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeModule = useMemo(
    () => modules.find((m) => m.id === activeId) ?? modules[2],
    [modules, activeId]
  );

  const progress = calculateModuleProgress(activeModule);
  const nextPending = getNextPendingCheck(activeModule);

  const totalValidatedCount = useMemo(
    () =>
      modules.reduce(
        (sum, m) => sum + m.checks.filter((c) => c.status === 'VALIDATED').length,
        0
      ),
    [modules]
  );
  const totalChecksCount = useMemo(
    () => modules.reduce((sum, m) => sum + m.checks.length, 0),
    [modules]
  );

  const handleValidateNode = (checkId?: string) => {
    const targetId = checkId ?? nextPending?.id;
    if (!targetId) return;
    const targetCheck = activeModule.checks.find((c) => c.id === targetId);
    if (!targetCheck || targetCheck.status === 'VALIDATED') return;

    setModules((prev) => validateChecklistNode(prev, activeModule.id, targetId));
    setHasModified(true);
    setCelebrationKey((k) => k + 1);
  };

  const handleReset = () => {
    setModules(cloneDossierModules());
    setHasModified(false);
  };

  // Progress ring geometry
  const ringSize = 48;
  const strokeWidth = 4;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full [perspective:1200px]"
    >
      {/* Floating Desktop Satellite Badge 1 (Coral — Top Right) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.55, ease: EASE }}
        className="hidden lg:flex absolute -top-5 -right-4 z-20 items-center gap-2 rounded-full border border-[#FF5429]/30 bg-[#FFF0EC] px-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(255,84,41,0.3)]"
      >
        <UserCheck className="w-3.5 h-3.5 text-[#FF5429]" />
        <span className="font-mono text-[11px] font-medium text-[#0D1025] whitespace-nowrap">
          Mentor-Guided Review
        </span>
      </motion.div>

      {/* Floating Desktop Satellite Badge 2 (Emerald — Bottom Left) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.68, duration: 0.55, ease: EASE }}
        className="hidden lg:flex absolute -bottom-5 -left-5 z-20 items-center gap-2 rounded-full border border-[#00C27A]/35 bg-[#E5FBF2] px-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(0,194,122,0.3)]"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-[#00A366]" />
        <span className="font-mono text-[11px] font-medium text-[#0D1025] whitespace-nowrap">
          eCTD 3.2.2 Check Passed
        </span>
      </motion.div>

      {/* Main Midnight Ink Interactive Workspace Window */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
        className="relative overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#0D1025] text-white shadow-[0_32px_70px_-24px_rgba(13,16,37,0.48),0_0_0_1px_rgba(13,16,37,0.06)]"
      >
        {/* Subtle internal top glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-48 w-72 rounded-full bg-[#2541F2]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-4 h-44 w-56 rounded-full bg-[#00C27A]/12 blur-3xl"
        />

        {/* Window Chrome Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.09] bg-white/[0.03] px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            </div>
            <div className="h-3.5 w-[1px] bg-white/10 mx-1 hidden sm:block" aria-hidden="true" />
            <p className="font-mono text-[10.5px] sm:text-[11px] text-white/75 truncate">
              RegTale OS — Sequence 0000{' '}
              <span className="hidden sm:inline text-white/45">[Interactive Preview]</span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#00C27A]/35 bg-[#00C27A]/12 px-2.5 py-0.5 shrink-0">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C27A] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00C27A]" />
            </span>
            <span className="font-mono text-[9.5px] font-medium tracking-[0.04em] text-[#4CE5A9] whitespace-nowrap">
              LIVE SANDBOX
            </span>
          </div>
        </div>

        {/* Workspace Split Body */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 min-h-[372px]">
          {/* Left Pane: Dossier Explorer Tree */}
          <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-white/[0.08] bg-white/[0.015] p-3">
            <div className="flex items-center justify-between px-1.5 pb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/45">
                Dossier Explorer
              </span>
              <span className="font-mono text-[10px] tabular-nums text-white/50">
                {totalValidatedCount}/{totalChecksCount} checks
              </span>
            </div>

            <div
              role="tablist"
              aria-label="eCTD Dossier Modules"
              className="grid grid-cols-1 gap-1"
            >
              {modules.map((mod) => {
                const isSelected = mod.id === activeId;
                const status = getModuleStatus(mod);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`dossier-panel-${mod.id}`}
                    onClick={() => setActiveId(mod.id)}
                    className={`group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] ${
                      isSelected
                        ? 'bg-white/[0.1] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]'
                        : 'text-white/65 hover:bg-white/[0.05] hover:text-white/95'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'rotate-90 text-[#4CE5A9]'
                            : 'text-white/35 group-hover:text-white/60'
                        }`}
                      />
                      <span className="font-mono text-[11px] font-medium text-white shrink-0">
                        {mod.code}
                      </span>
                      <span className="text-[12px] font-medium truncate">
                        {mod.shortLabel}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-[9px] font-medium tracking-[0.04em] px-1.5 py-0.5 rounded border shrink-0 ${getStatusBadgeClasses(
                        status
                      )}`}
                    >
                      {status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explorer Metadata Footer */}
            <div className="mt-3 pt-2.5 border-t border-white/[0.07] px-1.5 flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/45">
                ICH DTD 3.2
              </span>
              {hasModified ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-white/65 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2541F2] rounded"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              ) : (
                <span className="font-mono text-[10px] text-white/40">
                  seq-0000
                </span>
              )}
            </div>
          </div>

          {/* Right Pane: Dynamic Module Inspector */}
          <div className="sm:col-span-7 flex flex-col justify-between p-3.5 sm:p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                id={`dossier-panel-${activeModule.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Path Header + Animated Circular Progress Ring */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.08]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#93A6FF]">
                        <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{activeModule.folderPath}</span>
                      </div>
                      <h3 className="mt-1 font-display text-[15px] font-semibold tracking-[-0.015em] text-white">
                        {activeModule.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] text-white/45">
                        {activeModule.standardRef}
                      </p>
                    </div>

                    {/* Animated Progress Ring */}
                    <div className="relative flex flex-col items-center shrink-0">
                      <div className="relative h-12 w-12">
                        <svg
                          viewBox={`0 0 ${ringSize} ${ringSize}`}
                          className="h-12 w-12 -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth={strokeWidth}
                            fill="none"
                          />
                          <motion.circle
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            stroke={progress === 100 ? '#00C27A' : progress >= 60 ? '#2541F2' : '#FFB800'}
                            strokeWidth={strokeWidth}
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray={circumference}
                            animate={{ strokeDashoffset: dashOffset }}
                            transition={{ duration: 0.45, ease: EASE }}
                          />
                        </svg>
                        <span
                          className={`absolute inset-0 flex items-center justify-center font-mono text-[10.5px] font-medium tabular-nums ${
                            progress === 100 ? 'text-[#4CE5A9]' : 'text-white'
                          }`}
                        >
                          {progress}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Checklist Status Summary */}
                  <div className="mt-2.5 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-white/55">
                      {progress === 100
                        ? '100% Structure Validated'
                        : `${progress}% Structure Validated`}
                    </span>
                    <span className="font-mono text-[10px] text-white/40">
                      Leaf-Title Check
                    </span>
                  </div>

                  {/* Checklist Rows */}
                  <div className="mt-2.5 space-y-2">
                    {activeModule.checks.map((check) => {
                      const isValidated = check.status === 'VALIDATED';
                      return (
                        <button
                          key={check.id}
                          type="button"
                          onClick={() => handleValidateNode(check.id)}
                          disabled={isValidated}
                          aria-label={
                            isValidated
                              ? `${check.label} validated`
                              : `Validate ${check.label}`
                          }
                          className={`flex w-full items-start justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                            isValidated
                              ? 'border-white/[0.07] bg-white/[0.03] cursor-default'
                              : 'border-[#FFB800]/25 bg-[#FFB800]/[0.05] hover:border-[#00C27A]/45 hover:bg-[#00C27A]/[0.06] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C27A]'
                          }`}
                        >
                          <div className="flex items-start gap-2 min-w-0">
                            {isValidated ? (
                              <CheckCircle2 className="mt-0.5 w-3.5 h-3.5 shrink-0 text-[#00C27A]" />
                            ) : check.status === 'PENDING' ? (
                              <Clock3 className="mt-0.5 w-3.5 h-3.5 shrink-0 text-[#FFB800]" />
                            ) : (
                              <FileCode2 className="mt-0.5 w-3.5 h-3.5 shrink-0 text-[#93A6FF]" />
                            )}
                            <div className="min-w-0">
                              <div className="text-[12px] font-medium text-white/95 truncate">
                                {check.label}
                              </div>
                              <div className="mt-0.5 font-mono text-[10px] text-white/45 truncate">
                                {check.filePath}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`font-mono text-[9px] font-medium px-1.5 py-0.5 rounded border shrink-0 mt-0.5 ${getStatusBadgeClasses(
                              check.status
                            )}`}
                          >
                            {check.status}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Footer inside Inspector */}
                <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-white/45 truncate">
                    {nextPending
                      ? `Next: ${nextPending.leafTitle}`
                      : 'Simulation check complete'}
                  </span>

                  <div className="relative shrink-0">
                    {/* Micro-celebration pulse ring */}
                    <AnimatePresence>
                      {celebrationKey > 0 && (
                        <motion.span
                          key={celebrationKey}
                          initial={{ scale: 0.9, opacity: 0.7 }}
                          animate={{ scale: 1.45, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.55, ease: EASE }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full border border-[#00C27A]"
                        />
                      )}
                    </AnimatePresence>

                    {nextPending ? (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleValidateNode()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#00C27A] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#0D1025] hover:bg-[#19D48E] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Validate Node</span>
                      </motion.button>
                    ) : (
                      <motion.div
                        key={`done-${activeModule.id}-${celebrationKey}`}
                        initial={{ scale: 0.92, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#00C27A]/40 bg-[#00C27A]/15 px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#4CE5A9] whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Node Validated</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
