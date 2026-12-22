export type FormatId = '3-month' | '6-month' | '1-year';

export type FormatAccentKey = 'cobalt' | 'emerald' | 'coral';

export type PrincipleIconKey = 'cpu' | 'users' | 'shield' | 'globe';

export interface ProgramFormat {
  id: FormatId;
  durationCode: '03M' | '06M' | '12M';
  title: string;
  shortLabel: string;
  badge: string;
  accent: FormatAccentKey;
  tagline: string;
  idealFor: string;
  highlights: readonly [string, string, string];
  pace: string;
  formatType: string;
  depthLabel: string;
  trackScope: string;
  capstoneScope: string;
  ctaLabel: string;
  eventFormatKey: FormatId;
}

export interface ComparisonDimension {
  key: 'depthLabel' | 'trackScope' | 'capstoneScope' | 'pace' | 'formatType' | 'idealFor';
  label: string;
}

export interface JourneyStage {
  id: 'orient' | 'execute' | 'defend';
  step: '01' | '02' | '03';
  title: string;
  shortTitle: string;
  accent: FormatAccentKey;
  summary: string;
  outputTag: string;
  learnerAction: string;
  mentorGuidance: string;
  tangibleOutcome: string;
  workspaceBadge: string;
}

export interface OperatingPrinciple {
  id: string;
  index: string;
  icon: PrincipleIconKey;
  accent: 'cobalt' | 'emerald' | 'coral' | 'amber';
  title: string;
  description: string;
}

/**
 * Equal-weight cohort formats.
 * Future formats (e.g., Corporate / Custom Institutional) can be appended
 * as a single entry here without modifying FormatsSection JSX.
 */
export const programFormats: readonly ProgramFormat[] = [
  {
    id: '3-month',
    durationCode: '03M',
    title: '3-Month Foundation Format',
    shortLabel: '3-Month',
    badge: 'FOCUSED SPRINT',
    accent: 'cobalt',
    tagline: 'Core simulation fluency without overloading your calendar.',
    idealFor:
      'Students, fresh graduates & campus cohorts seeking focused hands-on RA exposure.',
    highlights: [
      'Live RegTale OS fundamentals',
      'Core dossier structuring & validation',
      'Mentor-reviewed foundation output',
    ],
    pace: 'Weekend / Flexible Live',
    formatType: 'Guided Cohort',
    depthLabel: 'Foundation Depth',
    trackScope: 'Core eCTD 3.2.2 & CTD structure concepts',
    capstoneScope: 'Single Sequence 0000 simulation output',
    ctaLabel: 'Request 3-Month Overview',
    eventFormatKey: '3-month',
  },
  {
    id: '6-month',
    durationCode: '06M',
    title: '6-Month Applied Format',
    shortLabel: '6-Month',
    badge: 'EXTENDED TRACK',
    accent: 'emerald',
    tagline:
      'Broader multi-region execution and deeper review iterations with industry mentors.',
    idealFor:
      'Graduates, pharma scholars & transitioning professionals building versatile RA portfolios.',
    highlights: [
      'Multi-format workflows (eCTD 3.2.2, CTD & ACTD)',
      'Iterative naming, leaf & metadata review cycles',
      'Expanded capstone & technical defense',
    ],
    pace: 'Weekend / Flexible Live',
    formatType: 'Guided Cohort',
    depthLabel: 'Applied Multi-Region Depth',
    trackScope: 'eCTD 3.2.2, CTD & ACTD regional concepts',
    capstoneScope: 'Multi-market simulated dossier portfolio',
    ctaLabel: 'Request 6-Month Overview',
    eventFormatKey: '6-month',
  },
  {
    id: '1-year',
    durationCode: '12M',
    title: '1-Year Comprehensive Format',
    shortLabel: '1-Year',
    badge: 'DEEP MASTERY',
    accent: 'coral',
    tagline:
      'End-to-end regulatory breadth spanning global pharma frameworks and emerging tracks.',
    idealFor:
      'Career builders, M.Pharm cohorts & institutional fellows targeting cross-domain RA fluency.',
    highlights: [
      'Cross-agency context (USFDA, EMA, CDSCO, TGA & ASEAN)',
      'Pharma dossier mastery plus Medical Devices overview',
      'Extended mentor reviews & interview defense prep',
    ],
    pace: 'Weekend / Flexible Live',
    formatType: 'Guided Fellowship Cohort',
    depthLabel: 'Comprehensive Cross-Domain Depth',
    trackScope: 'Pharma (eCTD 3.2.2 / CTD / ACTD) + MedTech overview',
    capstoneScope: 'Full cross-track portfolio & live defense',
    ctaLabel: 'Request 1-Year Overview',
    eventFormatKey: '1-year',
  },
] as const;

export const comparisonDimensions: readonly ComparisonDimension[] = [
  { key: 'depthLabel', label: 'Focus Depth' },
  { key: 'trackScope', label: 'Format & Track Scope' },
  { key: 'capstoneScope', label: 'Capstone Output' },
  { key: 'pace', label: 'Schedule Pace' },
  { key: 'formatType', label: 'Cohort Style' },
  { key: 'idealFor', label: 'Best Suited For' },
] as const;

export const journeyStages: readonly JourneyStage[] = [
  {
    id: 'orient',
    step: '01',
    title: 'Orient',
    shortTitle: 'Orient',
    accent: 'cobalt',
    summary:
      'Align on global dossier architecture, agency context, and browser-based RegTale OS setup with your mentor cohort.',
    outputTag: 'WORKSPACE READY',
    learnerAction:
      'Explore module hierarchies, format conventions, and ICH DTD 3.2 logic directly inside your personal browser workspace.',
    mentorGuidance:
      'Live kickoff walkthrough illustrating how practicing RA teams organize submissions across regional authorities.',
    tangibleOutcome:
      'Configured RegTale OS workspace with clear milestones aligned to your chosen format.',
    workspaceBadge: 'Stage 01 · Setup & Architecture',
  },
  {
    id: 'execute',
    step: '02',
    title: 'Execute',
    shortTitle: 'Execute',
    accent: 'emerald',
    summary:
      'Build folder trees, refine leaf titles, resolve naming flags, and iterate on simulated submissions with direct feedback.',
    outputTag: 'REVIEWED SEQUENCES',
    learnerAction:
      'Compile mock dossier nodes, test flawed files against structural checks, and resolve validation warnings hands-on.',
    mentorGuidance:
      'Live screen-share diagnostics explaining why naming, metadata, or sequence placement errors trigger review flags.',
    tangibleOutcome:
      'Clean, validated Sequence 0000 practice builds logged with structured mentor review notes.',
    workspaceBadge: 'Stage 02 · Live Simulation Lab',
  },
  {
    id: 'defend',
    step: '03',
    title: 'Defend',
    shortTitle: 'Defend',
    accent: 'coral',
    summary:
      'Present your compiled dossier architecture, articulate regulatory rationale, and strengthen technical interview fluency.',
    outputTag: 'PROOF-OF-WORK',
    learnerAction:
      'Walk through your simulated dossier structure and explain filing logic in a mentor-led mock review desk.',
    mentorGuidance:
      'Candid technical feedback on structural clarity, rationale, and how to communicate your work to hiring teams.',
    tangibleOutcome:
      'Shareable capstone portfolio demonstrating verified execution rather than passive attendance.',
    workspaceBadge: 'Stage 03 · Review & Portfolio Defense',
  },
] as const;

export const operatingPrinciples: readonly OperatingPrinciple[] = [
  {
    id: 'simulation-first',
    index: '01',
    icon: 'cpu',
    accent: 'cobalt',
    title: 'Simulation Before Slides',
    description:
      'Every format centers on live execution inside RegTale OS so dossier structures and checks are practiced directly—never only memorized.',
  },
  {
    id: 'practitioner-led',
    index: '02',
    icon: 'users',
    accent: 'emerald',
    title: 'Working Practitioners Only',
    description:
      'Cohorts and review desks are guided by active Regulatory Affairs professionals who work with global submission workflows.',
  },
  {
    id: 'honest-claims',
    index: '03',
    icon: 'shield',
    accent: 'coral',
    title: 'Honest Career Boundaries',
    description:
      'Zero exaggerated compliance badges or guaranteed placement promises—only real skill building, candid review, and honest mentor referrals.',
  },
  {
    id: 'browser-based',
    index: '04',
    icon: 'globe',
    accent: 'amber',
    title: 'Browser-Based & Flexible',
    description:
      'No costly enterprise licenses or local installs required—built to run cleanly on modern laptops alongside academic or work schedules.',
  },
] as const;

/**
 * Pure helper to retrieve a program format by its ID.
 */
export function getProgramFormatById(id: FormatId): ProgramFormat {
  return programFormats.find((item) => item.id === id) ?? programFormats[0];
}

/**
 * Pure helper returning comparison rows ready for rendering or testing.
 */
export function getComparisonRows(
  formats: readonly ProgramFormat[] = programFormats
): Array<{
  dimension: ComparisonDimension;
  values: Array<{ formatId: FormatId; value: string }>;
}> {
  return comparisonDimensions.map((dimension) => ({
    dimension,
    values: formats.map((format) => ({
      formatId: format.id,
      value: format[dimension.key],
    })),
  }));
}
