import { siteConfig } from '../config/siteConfig';

export type DossierFormatId = 'ectd' | 'ctd' | 'actd';

export interface FormatTreeNode {
  id: string;
  path: string;
  label: string;
  tag: string;
  children?: { code: string; name: string; status: string }[];
}

export interface DossierFormatSpec {
  id: DossierFormatId;
  label: string;
  structureLabel: string;
  summary: string;
  nodes: FormatTreeNode[];
}

export const DOSSIER_FORMATS: DossierFormatSpec[] = [
  {
    id: 'ectd',
    label: 'eCTD 3.2.2',
    structureLabel: 'Electronic XML Backbone · ICH DTD 3.2',
    summary:
      'Nested digital folder hierarchy with lifecycle attributes, leaf titles, and cross-module hyperlinks for electronic submissions.',
    nodes: [
      {
        id: 'ectd-m1',
        path: 'm1/regional/',
        label: 'Admin & Labeling',
        tag: 'Regional',
      },
      {
        id: 'ectd-m2',
        path: 'm2/',
        label: 'QOS & Overviews',
        tag: 'Summaries',
      },
      {
        id: 'ectd-m3',
        path: 'm3/32-body-data/',
        label: 'Quality / CMC',
        tag: 'Expanded',
        children: [
          { code: '3.2.S', name: 'Drug Substance', status: 'LEAF OK' },
          { code: '3.2.P', name: 'Drug Product', status: 'LEAF OK' },
        ],
      },
      {
        id: 'ectd-m4',
        path: 'm4/',
        label: 'Non-Clinical',
        tag: 'STF Index',
      },
      {
        id: 'ectd-m5',
        path: 'm5/',
        label: 'Clinical',
        tag: 'Study Reports',
      },
    ],
  },
  {
    id: 'ctd',
    label: 'CTD',
    structureLabel: 'Modular 5-Part Compilation · ICH M4',
    summary:
      'Standardized five-module organization built for structured PDF and paper-based dossier compilation workflows across global authorities.',
    nodes: [
      {
        id: 'ctd-m1',
        path: 'Module 1',
        label: 'Administrative Information & Prescribing Info',
        tag: 'Region-Specific',
      },
      {
        id: 'ctd-m2',
        path: 'Module 2',
        label: 'Common Technical Document Summaries',
        tag: 'QOS · Overviews',
      },
      {
        id: 'ctd-m3',
        path: 'Module 3',
        label: 'Quality (Chemical, Pharmaceutical & Biological)',
        tag: '3.2.S / 3.2.P',
      },
      {
        id: 'ctd-m4',
        path: 'Module 4',
        label: 'Non-Clinical Study Reports',
        tag: 'Pharmacology · Tox',
      },
      {
        id: 'ctd-m5',
        path: 'Module 5',
        label: 'Clinical Study Reports',
        tag: 'Efficacy · Safety',
      },
    ],
  },
  {
    id: 'actd',
    label: 'ACTD',
    structureLabel: 'ASEAN 4-Part Harmonized Structure',
    summary:
      'Streamlined four-part dossier framework used across Southeast Asian markets, consolidating summaries directly alongside technical sections.',
    nodes: [
      {
        id: 'actd-p1',
        path: 'Part I',
        label: 'Admin & Product Info',
        tag: 'Table of Contents',
      },
      {
        id: 'actd-p2',
        path: 'Part II',
        label: 'Quality',
        tag: 'Overall Summary + Data',
      },
      {
        id: 'actd-p3',
        path: 'Part III',
        label: 'Non-Clinical',
        tag: 'Overview + Reports',
      },
      {
        id: 'actd-p4',
        path: 'Part IV',
        label: 'Clinical',
        tag: 'Overview + Study Index',
      },
    ],
  },
];

export interface ValidatorCheckItem {
  id: string;
  label: string;
  state: 'error' | 'warning' | 'pass';
}

export interface ValidatorModeSpec {
  id: 'flawed' | 'fixed';
  buttonLabel: string;
  fileName: string;
  score: number;
  statusLabel: string;
  note: string;
  checks: ValidatorCheckItem[];
}

export const VALIDATOR_MODES: Record<'flawed' | 'fixed', ValidatorModeSpec> = {
  flawed: {
    id: 'flawed',
    buttonLabel: 'Test Flawed File',
    fileName: 'Final_Product_Specs_v2_FINAL.pdf',
    score: 42,
    statusLabel: 'Naming & Leaf Errors',
    note: 'Ambiguous versioning, uppercase tokens, and missing eCTD 3.2.2 node metadata trigger structural review flags.',
    checks: [
      { id: 'c1', label: 'Invalid naming convention', state: 'error' },
      { id: 'c2', label: 'Missing leaf title tag', state: 'error' },
      { id: 'c3', label: 'Sequence placement warning', state: 'warning' },
    ],
  },
  fixed: {
    id: 'fixed',
    buttonLabel: 'Fix & Validate',
    fileName: 'm3-2-p-5-1-specifications.pdf',
    score: 100,
    statusLabel: 'Simulation Checks Passed',
    note: 'Lowercase hyphenated node path, valid ICH DTD 3.2 leaf title, and simulated checksum metadata align with clean review habits.',
    checks: [
      { id: 'c1', label: 'ICH naming verified', state: 'pass' },
      { id: 'c2', label: 'True PDF structure', state: 'pass' },
      { id: 'c3', label: 'Leaf metadata & checksum simulated', state: 'pass' },
    ],
  },
};

export interface PipelineLogStep {
  id: string;
  text: string;
  status: string;
  isFinal?: boolean;
}

export const PIPELINE_LOG_STEPS: PipelineLogStep[] = [
  { id: 'scan', text: '> scanning folder hierarchy...', status: 'OK' },
  { id: 'dtd', text: '> validating ICH DTD 3.2 nodes...', status: 'OK' },
  { id: 'leaf', text: '> verifying leaf titles & checksums...', status: 'OK' },
  {
    id: 'zip',
    text: '> output generated: regtale_sequence_0000.zip',
    status: 'READY',
    isFinal: true,
  },
];

export type AgencyName = (typeof siteConfig.agencies)[number];

export interface JurisdictionSpec {
  agency: AgencyName;
  regionTag: string;
  formatBadge: string;
  moduleFocusTitle: string;
  moduleFocus: string;
  insightTag: string;
  structureHint: string;
}

export const JURISDICTIONS: JurisdictionSpec[] = [
  {
    agency: 'USFDA',
    regionTag: 'United States',
    formatBadge: 'eCTD 3.2.2',
    moduleFocusTitle: 'Regional Module 1 Focus',
    moduleFocus:
      'Structured US regional cover letters, administrative forms, and draft labeling leaf placement inside Sequence 0000.',
    insightTag: 'US Regional Module 1 Mapping',
    structureHint: 'm1/us/ · Modules 1–5',
  },
  {
    agency: 'EMA',
    regionTag: 'European Union',
    formatBadge: 'eCTD 3.2.2',
    moduleFocusTitle: 'Regional Module 1 Focus',
    moduleFocus:
      'EU application form indexing, SmPC/labeling language folders, and harmonized centralized or MRP submission logic.',
    insightTag: 'EU Centralized / MRP Overview',
    structureHint: 'm1/eu/ · Modules 1–5',
  },
  {
    agency: 'CDSCO',
    regionTag: 'India',
    formatBadge: 'CTD',
    moduleFocusTitle: 'Regional Dossier Focus',
    moduleFocus:
      'Domestic administrative dossier structuring and modular quality documentation mapped to practical national filing concepts.',
    insightTag: 'India Regulatory Submission Context',
    structureHint: 'Module 1 (India) · CTD Spine',
  },
  {
    agency: 'Health Canada',
    regionTag: 'Canada',
    formatBadge: 'eCTD 3.2.2',
    moduleFocusTitle: 'Regional Module 1 Focus',
    moduleFocus:
      'Canadian administrative folder hierarchy, bilingual labeling awareness, and consistent lifecycle leaf-title organization.',
    insightTag: 'Canada Regional M1 Structure',
    structureHint: 'm1/ca/ · Modules 1–5',
  },
  {
    agency: 'TGA',
    regionTag: 'Australia',
    formatBadge: 'eCTD 3.2.2',
    moduleFocusTitle: 'Regional Module 1 Focus',
    moduleFocus:
      'Australian administrative metadata, product information placement, and streamlined Module 1–5 sequence navigation.',
    insightTag: 'Australia eCTD Module 1 Context',
    structureHint: 'm1/au/ · Modules 1–5',
  },
  {
    agency: 'ASEAN (ACTD)',
    regionTag: 'Southeast Asia',
    formatBadge: 'ACTD',
    moduleFocusTitle: 'Regional Part I Focus',
    moduleFocus:
      'Four-part harmonized layout integrating administrative records, product information, and technical summaries under one roof.',
    insightTag: 'ASEAN Harmonized Part I–IV',
    structureHint: 'Part I–IV · Harmonized Format',
  },
];

export function getFormatById(id: DossierFormatId): DossierFormatSpec {
  return DOSSIER_FORMATS.find((f) => f.id === id) ?? DOSSIER_FORMATS[0];
}

export function getJurisdictionByAgency(agency: string): JurisdictionSpec {
  return (
    JURISDICTIONS.find((j) => j.agency === agency) ?? JURISDICTIONS[0]
  );
}
