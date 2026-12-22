export type AccentTone = 'cobalt' | 'emerald' | 'coral' | 'amber';

export interface MentorTrack {
  id: string;
  title: string;
  badge: string;
  tone: AccentTone;
  description: string;
  tags: string[];
  /** Optional real mentor profile fields for future drop-in without JSX changes */
  realName?: string;
  photoUrl?: string;
  linkedinUrl?: string;
}

export const MENTOR_TRACKS: MentorTrack[] = [
  {
    id: 'cmc-quality',
    title: 'CMC & Quality Dossiers',
    badge: 'Module 3',
    tone: 'cobalt',
    description:
      'Guides structural compilation, specifications logic, and stability documentation expectations.',
    tags: ['eCTD 3.2.2', 'Module 3'],
  },
  {
    id: 'global-submissions',
    title: 'Global Submissions & Publishing',
    badge: 'eCTD / ACTD',
    tone: 'emerald',
    description:
      'Walks through sequence architecture, leaf-title conventions, validation errors, and regional publishing.',
    tags: ['Sequence 0000', 'ICH DTD 3.2'],
  },
  {
    id: 'agency-strategy',
    title: 'Agency Strategy & Labeling',
    badge: 'Global Markets',
    tone: 'coral',
    description:
      'Covers USFDA, EMA, CDSCO, TGA, and ASEAN submission context plus regional administrative workflows.',
    tags: ['USFDA / EMA', 'CDSCO / ACTD'],
  },
  {
    id: 'medtech-qms',
    title: 'Medical Devices & QMS',
    badge: 'MedTech Track',
    tone: 'amber',
    description:
      'Introduces risk-based device pathways and global regulatory documentation expectations alongside pharma.',
    tags: ['MDR Pathways', 'MedTech RA'],
  },
];

export interface ReviewLoopStep {
  id: string;
  step: string;
  title: string;
  description: string;
  meta: string;
}

export const REVIEW_LOOP_STEPS: ReviewLoopStep[] = [
  {
    id: 'walkthrough',
    step: '01',
    title: 'Live Walkthrough',
    description:
      'Mentors build real nodes inside RegTale OS live on screen',
    meta: 'Browser-based · eCTD 3.2.2 / CTD / ACTD',
  },
  {
    id: 'diagnostics',
    step: '02',
    title: 'Error Diagnostics',
    description:
      'Common filing mistakes flagged & fixed together in real time',
    meta: 'Leaf titles · Naming · Sequence hygiene',
  },
  {
    id: 'defense',
    step: '03',
    title: 'Technical Defense',
    description:
      'Direct feedback on your compiled portfolio & RA interview readiness',
    meta: 'Capstone review · Industry context',
  },
];

export type CellMarker = 'check' | 'minus' | 'cross' | 'dash';

export interface ComparisonRow {
  id: string;
  criterion: string;
  selfStudy: { marker: CellMarker; text: string };
  traditional: { marker: CellMarker; text: string };
  regtale: { marker: 'check'; text: string };
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'workspace',
    criterion: 'Hands-On Software Workspace',
    selfStudy: { marker: 'cross', text: 'None' },
    traditional: { marker: 'minus', text: 'Rare screenshots' },
    regtale: { marker: 'check', text: 'Live browser sandbox (RegTale OS)' },
  },
  {
    id: 'formats',
    criterion: 'Global Format Coverage',
    selfStudy: { marker: 'minus', text: 'Scattered PDFs' },
    traditional: { marker: 'minus', text: 'Mostly theory overview' },
    regtale: { marker: 'check', text: 'eCTD 3.2.2, CTD & ACTD workflows' },
  },
  {
    id: 'feedback',
    criterion: 'Live Error & Naming Feedback',
    selfStudy: { marker: 'cross', text: 'Zero feedback' },
    traditional: { marker: 'cross', text: 'Generic grading' },
    regtale: { marker: 'check', text: 'Real-time flag detection & review' },
  },
  {
    id: 'mentors',
    criterion: 'Mentor Background',
    selfStudy: { marker: 'cross', text: 'Self-guided only' },
    traditional: { marker: 'minus', text: 'Slide-heavy instruction' },
    regtale: { marker: 'check', text: 'Practicing industry RA professionals' },
  },
  {
    id: 'proof',
    criterion: 'Interview Proof-of-Work',
    selfStudy: { marker: 'cross', text: 'Nothing tangible' },
    traditional: { marker: 'minus', text: 'Attendance certificate only' },
    regtale: {
      marker: 'check',
      text: 'Compiled sequence & verifiable portfolio',
    },
  },
  {
    id: 'claims',
    criterion: 'Career Claims',
    selfStudy: { marker: 'dash', text: 'Not applicable' },
    traditional: { marker: 'minus', text: 'Often over-promised' },
    regtale: { marker: 'check', text: 'Honest skill & mentor referral focus' },
  },
];

export const FUTURE_PROOF_ITEMS = [
  {
    id: 'no-licenses',
    title: 'No Expensive Software Licenses Needed',
    subtitle: 'Eliminates enterprise desktop licensing barriers.',
  },
  {
    id: 'browser-based',
    title: 'Always Browser-Based',
    subtitle: 'Runs smoothly from any modern laptop without installation.',
  },
  {
    id: 'modular',
    title: 'Modular Across Life Sciences',
    subtitle: 'Built to scale from Pharma into Medical Devices and beyond.',
  },
] as const;

export type StakeholderId = 'students' | 'universities' | 'industry';

export interface StakeholderPreviewRow {
  label: string;
  tag: string;
  state: 'done' | 'ready' | 'active';
}

export interface StakeholderTabSpec {
  id: StakeholderId;
  tabLabel: string;
  eyebrow: string;
  eyebrowClass: string;
  headline: string;
  pitch: string;
  outcomes: string[];
  ctaLabel: string;
  ctaHref: string;
  previewEyebrow: string;
  previewTitle: string;
  previewFoot: string;
  previewRows: StakeholderPreviewRow[];
}

export const STAKEHOLDER_TABS: StakeholderTabSpec[] = [
  {
    id: 'students',
    tabLabel: 'Students & Aspirants',
    eyebrow: 'LEARNERS & EARLY-CAREER RA',
    eyebrowClass: 'text-[#2541F2]',
    headline:
      'Graduate with the confidence to execute, not just define a term.',
    pitch:
      'Move past passive lecture slides into guided, browser-based dossier simulations reviewed by working Regulatory Affairs professionals.',
    outcomes: [
      'Hands-on RegTale OS labs',
      'Live weekend cohorts led by working RA mentors',
      'Multi-format fluency (eCTD / CTD / ACTD)',
      'Verifiable Capstone Portfolio link',
    ],
    ctaLabel: 'Explore Formats & Demo',
    ctaHref: '#formats',
    previewEyebrow: 'LEARNER OUTCOME SNAPSHOT',
    previewTitle: 'Submission Portfolio Readiness',
    previewFoot: 'Sequence 0000 · Simulated Capstone Artifact',
    previewRows: [
      { label: 'Sequence Structure', tag: 'VERIFIED', state: 'done' },
      { label: 'Naming & Leaf Check', tag: 'VERIFIED', state: 'done' },
      { label: 'Mentor Review Notes', tag: 'LOGGED', state: 'done' },
      { label: 'Portfolio Link Ready', tag: 'SHAREABLE', state: 'ready' },
    ],
  },
  {
    id: 'universities',
    tabLabel: 'Universities & Deans',
    eyebrow: 'ACADEMIC INSTITUTIONS',
    eyebrowClass: 'text-[#047857]',
    headline:
      'Bridge campus curricula with modern regulatory execution—without lab CAPEX.',
    pitch:
      'Equip life sciences and pharmacy departments with a turnkey simulation environment that runs in every student browser with zero IT overhead.',
    outcomes: [
      'Turnkey browser-based simulator (zero hardware install)',
      'Plug-and-play MoU & student orientation sessions',
      'Faculty coordination & exam-clash rescheduling',
      'Industry-aligned practical exposure for B.Pharm / M.Pharm / Pharm.D / PhD cohorts',
    ],
    ctaLabel: 'Request Institutional MoU',
    ctaHref: '#inquiry',
    previewEyebrow: 'CAMPUS INTEGRATION CHECKLIST',
    previewTitle: 'Zero-Friction Academic Rollout',
    previewFoot: 'Designed for multi-semester department cohorts',
    previewRows: [
      { label: 'Zero Infra Setup', tag: 'BROWSER', state: 'done' },
      { label: 'Institutional MoU Ready', tag: 'TURNKEY', state: 'ready' },
      { label: 'Live Orientation Workshop', tag: 'INCLUDED', state: 'active' },
      { label: 'Multi-Cohort Scalability', tag: 'FLEXIBLE', state: 'active' },
    ],
  },
  {
    id: 'industry',
    tabLabel: 'Industry Partners',
    eyebrow: 'PHARMA & MEDTECH TEAMS',
    eyebrowClass: 'text-[#CC3B17]',
    headline: 'Partner with talent that already speaks submission workflows.',
    pitch:
      'Shape practical regulatory readiness by contributing technical review perspectives, guest mentorship, and structured curriculum guidance.',
    outcomes: [
      'Mentor guest sessions & technical review desks',
      'Curriculum advisory across evolving global guidelines',
      'Early visibility into portfolio-verified learners',
      'Custom corporate/team simulation tracks (roadmap)',
    ],
    ctaLabel: 'Partner With RegTale',
    ctaHref: '#inquiry',
    previewEyebrow: 'PARTNERSHIP MODES',
    previewTitle: 'Collaborative Ecosystem Tracks',
    previewFoot: 'Flexible engagement · Pharma & MedTech RA',
    previewRows: [
      { label: 'Guest Mentor Desk', tag: 'OPEN', state: 'done' },
      { label: 'Curriculum Advisory', tag: 'ACTIVE', state: 'done' },
      { label: 'Talent Visibility', tag: 'PORTFOLIO', state: 'ready' },
      { label: 'Custom Track Pilot', tag: 'ROADMAP', state: 'active' },
    ],
  },
];
