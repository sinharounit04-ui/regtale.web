export interface DomainItem {
  id: string;
  name: string;
  status: 'active' | 'expanding';
  subLabel: string;
  tone: 'emerald' | 'cobalt' | 'neutral';
  summary: string;
  frameworkRef: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: 'RegTale',
  productName: 'RegTale OS',
  versionBadge: 'v1.0',
  logoUrl: '', // Empty renders the crisp official inline SVG LogoMark (no white background box)
  appUrl: 'https://regtale.vercel.app', // Swap to custom subdomain later (e.g., https://os.regtale.in)
  contactEmail: 'officialregtale@gmail.com',
  contactPhone: '+91 76328 67070',
  inquiryEndpointUrl: '', // Optional Formspree / Web3Forms / Apps Script POST URL
  whatsappNumber: '917632867070', // Digits only for clean wa.me links
  defaultContactChannel: 'whatsapp' as 'email' | 'whatsapp',
  socialLinks: {
    linkedin: '',
    instagram: '',
    youtube: '',
  },
  navLinks: [
    { label: 'Platform', href: '#platform' },
    { label: 'Mentors', href: '#mentors' },
    { label: 'Formats', href: '#formats' },
    { label: 'Why RegTale', href: '#why-regtale' },
    { label: 'Institutions', href: '#institutions' },
  ] satisfies NavLinkItem[],
  agencies: [
    'USFDA',
    'EMA',
    'CDSCO',
    'Health Canada',
    'TGA',
    'ASEAN (ACTD)',
  ],
  tickerPillars: [
    'ICH DTD 3.2',
    'LIVE SOFTWARE LABS',
    'INDUSTRY MENTORS',
    'PROOF-OF-WORK',
  ],
  formats: [
    { code: 'eCTD 3.2.2', name: 'Electronic Common Technical Document' },
    { code: 'CTD', name: 'Common Technical Document (ICH M4)' },
    { code: 'ACTD', name: 'ASEAN Common Technical Dossier' },
  ],
  domains: [
    {
      id: 'pharma',
      name: 'Pharmaceutical Drugs',
      status: 'active',
      subLabel: 'LIVE',
      tone: 'emerald',
      summary:
        'Full M1–M5 eCTD 3.2.2 dossier simulation workspace with structured leaf-title checks, sequence management, and mentor-led review cycles.',
      frameworkRef: 'ICH DTD 3.2 / eCTD 3.2.2',
    },
    {
      id: 'medical-devices',
      name: 'Medical Devices',
      status: 'expanding',
      subLabel: 'MODULE READY',
      tone: 'cobalt',
      summary:
        'Device classification, technical documentation folder mapping, and global registration concept simulations structured for practical lab walkthroughs.',
      frameworkRef: 'STED / IMDRF Concepts',
    },
    {
      id: 'ivds',
      name: 'IVDs',
      status: 'expanding',
      subLabel: 'Expanding Track',
      tone: 'neutral',
      summary:
        'In-vitro diagnostic submission architecture and analytical performance documentation blueprints entering the RegTale simulation roadmap.',
      frameworkRef: 'Roadmap Track',
    },
    {
      id: 'biologics',
      name: 'Biologics',
      status: 'expanding',
      subLabel: 'Expanding Track',
      tone: 'neutral',
      summary:
        'Comparability and quality documentation structure tailored to complex biological dossier hierarchies within future sandbox modules.',
      frameworkRef: 'Roadmap Track',
    },
    {
      id: 'vaccines',
      name: 'Vaccines',
      status: 'expanding',
      subLabel: 'Expanding Track',
      tone: 'neutral',
      summary:
        'Lifecycle documentation and regional regulatory submission mapping designed as an upcoming specialized RegTale OS track.',
      frameworkRef: 'Roadmap Track',
    },
    {
      id: 'clinical-trials',
      name: 'Clinical Trials',
      status: 'expanding',
      subLabel: 'Expanding Track',
      tone: 'neutral',
      summary:
        'Trial master dossier structure, protocol amendment tracking concepts, and Module 5 study report organization in active development.',
      frameworkRef: 'Roadmap Track',
    },
    {
      id: 'cosmetics',
      name: 'Cosmetics',
      status: 'expanding',
      subLabel: 'Expanding Track',
      tone: 'neutral',
      summary:
        'Product information file (PIF) and safety dossier indexing concepts planned for broader life sciences expansion.',
      frameworkRef: 'Roadmap Track',
    },
  ] satisfies DomainItem[],
} as const;

export type ContactChannel = 'email' | 'whatsapp';

export interface ContactLinkOptions {
  subject?: string;
  message?: string;
  channel?: ContactChannel;
}

/**
 * Builds a Gmail Web Compose HTTPS URL that reliably opens in a new tab on
 * desktop browsers and embedded previews (no default mail client required).
 */
export function buildGmailComposeHref({
  subject = 'Inquiry — RegTale OS',
  message = '',
}: Omit<ContactLinkOptions, 'channel'> = {}): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.contactEmail
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

/**
 * Builds a standard mailto: fallback link for mobile or systems with a configured mail app.
 */
export function buildMailtoHref({
  subject = 'Inquiry — RegTale OS',
  message = '',
}: Omit<ContactLinkOptions, 'channel'> = {}): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(message);
  return `mailto:${siteConfig.contactEmail}?subject=${encodedSubject}${
    message ? `&body=${encodedBody}` : ''
  }`;
}

/**
 * Single source of truth for building pre-filled Gmail Compose or WhatsApp (wa.me) links.
 * Change `siteConfig.defaultContactChannel` above to switch site-wide defaults in one line.
 */
export function buildContactHref({
  subject = 'Inquiry — RegTale OS',
  message = '',
  channel = siteConfig.defaultContactChannel,
}: ContactLinkOptions = {}): string {
  if (channel === 'email') {
    return buildGmailComposeHref({ subject, message });
  }

  const cleanDigits = siteConfig.whatsappNumber.replace(/\D/g, '');
  const text = message
    ? subject
      ? `${subject}\n\n${message}`
      : message
    : subject;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
}
