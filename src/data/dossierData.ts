export type NodeStatus = 'VALIDATED' | 'PENDING' | 'OVERVIEW';

export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5';

export interface ChecklistRow {
  id: string;
  label: string;
  leafTitle: string;
  filePath: string;
  status: NodeStatus;
  ruleRef: string;
}

export interface DossierModule {
  id: ModuleId;
  code: string;
  shortLabel: string;
  title: string;
  folderPath: string;
  standardRef: string;
  description: string;
  baseStatus: NodeStatus;
  checks: ChecklistRow[];
}

export const INITIAL_DOSSIER_MODULES: DossierModule[] = [
  {
    id: 'm1',
    code: 'M1',
    shortLabel: 'Administrative',
    title: 'Administrative & Regional Info',
    folderPath: '0000/m1/us/',
    standardRef: 'ICH DTD 3.2 · Regional M1',
    description:
      'Covers regional cover letter structure, application form indexing, and labeling leaf placement simulated inside Sequence 0000.',
    baseStatus: 'PENDING',
    checks: [
      {
        id: 'm1-cover',
        label: 'Cover Letter XML Leaf',
        leafTitle: 'cover-letter',
        filePath: 'm1/us/12-cover-letters/cover.pdf',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 1.2',
      },
      {
        id: 'm1-form',
        label: 'Application Form Metadata',
        leafTitle: 'regional-app-form',
        filePath: 'm1/us/11-forms/app-form.pdf',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 1.1',
      },
      {
        id: 'm1-label',
        label: 'Draft Labeling Placement',
        leafTitle: 'annotated-draft-label',
        filePath: 'm1/us/114-labeling/draft-label.pdf',
        status: 'PENDING',
        ruleRef: 'eCTD 3.2.2 · Node 1.14.1',
      },
    ],
  },
  {
    id: 'm2',
    code: 'M2',
    shortLabel: 'Summaries',
    title: 'Common Technical Summaries',
    folderPath: '0000/m2/23-qos/',
    standardRef: 'ICH M4 · CTD Spine',
    description:
      'Links Quality Overall Summary, Non-Clinical, and Clinical overviews directly to underlying body data nodes with clean bookmark hierarchies.',
    baseStatus: 'OVERVIEW',
    checks: [
      {
        id: 'm2-qos',
        label: 'Quality Overall Summary',
        leafTitle: 'qos-introduction',
        filePath: 'm2/23-qos/qos-intro.pdf',
        status: 'VALIDATED',
        ruleRef: 'ICH DTD 3.2 · Node 2.3',
      },
      {
        id: 'm2-nonclin',
        label: 'Non-Clinical Overview',
        leafTitle: 'nonclinical-overview',
        filePath: 'm2/24-nonclin-over/overview.pdf',
        status: 'OVERVIEW',
        ruleRef: 'ICH DTD 3.2 · Node 2.4',
      },
      {
        id: 'm2-clin',
        label: 'Clinical Summary Links',
        leafTitle: 'clinical-summary-toc',
        filePath: 'm2/27-clin-sum/summary-toc.pdf',
        status: 'PENDING',
        ruleRef: 'ICH DTD 3.2 · Node 2.7',
      },
    ],
  },
  {
    id: 'm3',
    code: 'M3',
    shortLabel: 'Quality / CMC',
    title: 'Quality & CMC Body Data',
    folderPath: 'm3/32-body-data/',
    standardRef: 'eCTD 3.2.2 · ICH DTD 3.2',
    description:
      'Full structural walkthrough of Drug Substance (3.2.S) and Drug Product (3.2.P) folders with checksum and leaf-title consistency checks.',
    baseStatus: 'VALIDATED',
    checks: [
      {
        id: 'm3-toc',
        label: 'Module 3 Table of Contents',
        leafTitle: 'm3-toc-reference',
        filePath: 'm3/31-toc/m3-toc.pdf',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 3.1',
      },
      {
        id: 'm3-32s',
        label: 'Drug Substance Hierarchy',
        leafTitle: '32s-general-information',
        filePath: 'm3/32-body-data/32s-drug-sub/',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 3.2.S',
      },
      {
        id: 'm3-32p',
        label: 'Drug Product Stability Node',
        leafTitle: '32p8-stability-summary',
        filePath: 'm3/32-body-data/32p-drug-prod/',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 3.2.P',
      },
    ],
  },
  {
    id: 'm4',
    code: 'M4',
    shortLabel: 'Non-Clinical',
    title: 'Non-Clinical Study Reports',
    folderPath: 'm4/42-stud-rep/',
    standardRef: 'ICH DTD 3.2 · Module 4',
    description:
      'Organizes pharmacology, pharmacokinetics, and toxicology study report leaves under consistent Study Tagging File (STF) naming concepts.',
    baseStatus: 'PENDING',
    checks: [
      {
        id: 'm4-pharm',
        label: 'Pharmacology Report Index',
        leafTitle: 'primary-pharmacodynamics',
        filePath: 'm4/42-stud-rep/421-pharmacol/',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 4.2.1',
      },
      {
        id: 'm4-pk',
        label: 'PK Analytical Method Node',
        leafTitle: 'absorption-study-rep',
        filePath: 'm4/42-stud-rep/422-pk/',
        status: 'PENDING',
        ruleRef: 'eCTD 3.2.2 · Node 4.2.2',
      },
      {
        id: 'm4-tox',
        label: 'Toxicology STF Mapping',
        leafTitle: 'repeat-dose-summary',
        filePath: 'm4/42-stud-rep/423-tox/',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 4.2.3',
      },
    ],
  },
  {
    id: 'm5',
    code: 'M5',
    shortLabel: 'Clinical',
    title: 'Clinical Study Reports',
    folderPath: 'm5/53-clin-stud-rep/',
    standardRef: 'ICH DTD 3.2 · Module 5',
    description:
      'Structures tabular listings, biopharmaceutic studies, and efficacy/safety report directories with cross-module hyperlink verification.',
    baseStatus: 'OVERVIEW',
    checks: [
      {
        id: 'm5-tab',
        label: 'Tabular Study Listing',
        leafTitle: 'listing-of-clinical-studies',
        filePath: 'm5/52-tab-list/tabular-listing.pdf',
        status: 'VALIDATED',
        ruleRef: 'eCTD 3.2.2 · Node 5.2',
      },
      {
        id: 'm5-bio',
        label: 'Biopharmaceutic Node Check',
        leafTitle: 'bioavailability-study-ref',
        filePath: 'm5/53-clin-stud-rep/531-rep-biopharm-stud/',
        status: 'OVERVIEW',
        ruleRef: 'eCTD 3.2.2 · Node 5.3.1',
      },
      {
        id: 'm5-eff',
        label: 'Efficacy & Safety Bookmarks',
        leafTitle: 'csr-synopsis-links',
        filePath: 'm5/53-clin-stud-rep/535-rep-effic-safety-stud/',
        status: 'PENDING',
        ruleRef: 'eCTD 3.2.2 · Node 5.3.5',
      },
    ],
  },
];

export function cloneDossierModules(
  source: DossierModule[] = INITIAL_DOSSIER_MODULES
): DossierModule[] {
  return source.map((mod) => ({
    ...mod,
    checks: mod.checks.map((check) => ({ ...check })),
  }));
}

export function calculateModuleProgress(mod: DossierModule): number {
  if (mod.checks.length === 0) return 0;
  const validatedCount = mod.checks.filter((c) => c.status === 'VALIDATED').length;
  return Math.round((validatedCount / mod.checks.length) * 100);
}

export function getModuleStatus(mod: DossierModule): NodeStatus {
  const progress = calculateModuleProgress(mod);
  if (progress === 100) return 'VALIDATED';
  if (mod.checks.some((c) => c.status === 'PENDING')) return 'PENDING';
  return 'OVERVIEW';
}

export function validateChecklistNode(
  modules: DossierModule[],
  moduleId: ModuleId,
  checkId: string
): DossierModule[] {
  return modules.map((mod) => {
    if (mod.id !== moduleId) return mod;
    return {
      ...mod,
      checks: mod.checks.map((check) =>
        check.id === checkId ? { ...check, status: 'VALIDATED' } : check
      ),
    };
  });
}

export function getNextPendingCheck(mod: DossierModule): ChecklistRow | null {
  return (
    mod.checks.find((check) => check.status === 'PENDING') ??
    mod.checks.find((check) => check.status === 'OVERVIEW') ??
    null
  );
}

export function countPendingChecks(modules: DossierModule[]): number {
  return modules.reduce(
    (sum, mod) => sum + mod.checks.filter((c) => c.status !== 'VALIDATED').length,
    0
  );
}
