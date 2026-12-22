export type InquiryRole = 'student' | 'institution' | 'industry';

export type StudentFormatChoice = 'Not sure yet' | '3-Month' | '6-Month' | '1-Year';

export type InstitutionFocus = 'Campus MoU' | 'Live Orientation' | 'Cohort Pilot';

export type IndustryMode =
  | 'Guest Mentor Desk'
  | 'Curriculum Advisory'
  | 'Talent Visibility'
  | 'Custom Track Pilot';

export interface InquiryFormState {
  role: InquiryRole;
  fullName: string;
  email: string;
  phone: string;
  // Student fields
  degree: string;
  studentFormat: StudentFormatChoice;
  // Institution fields
  institutionName: string;
  institutionRole: string;
  institutionFocus: InstitutionFocus;
  // Industry fields
  organizationName: string;
  industryRole: string;
  industryMode: IndustryMode;
  // Shared
  message: string;
}

export type InquiryErrors = Partial<
  Record<'fullName' | 'email' | 'phone' | 'institutionName' | 'organizationName', string>
>;

export interface PreselectInquiryPayload {
  tab?: InquiryRole;
  format?: '3-month' | '6-month' | '1-year' | StudentFormatChoice;
  focus?: InstitutionFocus;
  mode?: IndustryMode;
  note?: string;
}

export const INQUIRY_ROLE_TABS: ReadonlyArray<{
  id: InquiryRole;
  label: string;
}> = [
  { id: 'student', label: 'Student / Aspirant' },
  { id: 'institution', label: 'Institution / Dean' },
  { id: 'industry', label: 'Industry Partner' },
];

export const STUDENT_DEGREES = [
  'B.Pharm',
  'M.Pharm',
  'Pharm.D',
  'PhD / Research',
  'Life Sciences / Working Pro',
] as const;

export const STUDENT_FORMAT_OPTIONS: readonly StudentFormatChoice[] = [
  'Not sure yet',
  '3-Month',
  '6-Month',
  '1-Year',
];

export const INSTITUTION_FOCUS_OPTIONS: readonly InstitutionFocus[] = [
  'Campus MoU',
  'Live Orientation',
  'Cohort Pilot',
];

export const INDUSTRY_MODE_OPTIONS: readonly IndustryMode[] = [
  'Guest Mentor Desk',
  'Curriculum Advisory',
  'Talent Visibility',
  'Custom Track Pilot',
];

export const INITIAL_INQUIRY_STATE: InquiryFormState = {
  role: 'student',
  fullName: '',
  email: '',
  phone: '',
  degree: 'B.Pharm',
  studentFormat: 'Not sure yet',
  institutionName: '',
  institutionRole: '',
  institutionFocus: 'Campus MoU',
  organizationName: '',
  industryRole: '',
  industryMode: 'Guest Mentor Desk',
  message: '',
};

/**
 * Normalizes event payload format keys ('3-month' -> '3-Month', etc.).
 */
export function normalizeFormatChoice(
  raw?: string
): StudentFormatChoice | null {
  switch ((raw ?? '').trim().toLowerCase()) {
    case '3-month':
    case '3m':
    case '03m':
      return '3-Month';
    case '6-month':
    case '6m':
    case '06m':
      return '6-Month';
    case '1-year':
    case '12m':
    case '1y':
      return '1-Year';
    case 'not sure yet':
      return 'Not sure yet';
    default:
      return null;
  }
}

export function getRoleDisplayLabel(role: InquiryRole): string {
  switch (role) {
    case 'student':
      return 'Student / Aspirant';
    case 'institution':
      return 'Institution / Dean';
    case 'industry':
      return 'Industry Partner';
  }
}

/**
 * Pure validation helper returning inline error strings per field.
 */
export function validateInquiryForm(state: InquiryFormState): InquiryErrors {
  const errors: InquiryErrors = {};

  if (state.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = state.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = state.phone.trim();
  if (phone) {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
    }
  }

  if (state.role === 'institution' && state.institutionName.trim().length < 2) {
    errors.institutionName = 'Please enter your institution or university name.';
  }

  if (state.role === 'industry' && state.organizationName.trim().length < 2) {
    errors.organizationName = 'Please enter your organization name.';
  }

  return errors;
}

/**
 * Builds structured subject & plain-text summary used by mailto:, WhatsApp, and Copy Summary.
 */
export function buildInquirySubject(state: InquiryFormState): string {
  const roleLabel = getRoleDisplayLabel(state.role);
  if (state.role === 'student') {
    return `RegTale Inquiry — ${roleLabel} (${state.studentFormat})`;
  }
  if (state.role === 'institution') {
    return `RegTale Institutional Inquiry — ${state.institutionName.trim()} (${state.institutionFocus})`;
  }
  return `RegTale Partnership Inquiry — ${state.organizationName.trim()} (${state.industryMode})`;
}

export function buildInquirySummaryText(state: InquiryFormState): string {
  const lines: string[] = [
    `Hello RegTale Team,`,
    ``,
    `Inquiry Type: ${getRoleDisplayLabel(state.role)}`,
    `Full Name: ${state.fullName.trim()}`,
    `Email: ${state.email.trim()}`,
  ];

  if (state.phone.trim()) {
    lines.push(`Phone / WhatsApp: ${state.phone.trim()}`);
  }

  if (state.role === 'student') {
    lines.push(`Background: ${state.degree}`);
    lines.push(`Preferred Format: ${state.studentFormat}`);
  } else if (state.role === 'institution') {
    lines.push(`Institution: ${state.institutionName.trim()}`);
    if (state.institutionRole.trim()) {
      lines.push(`Role / Department: ${state.institutionRole.trim()}`);
    }
    lines.push(`Inquiry Focus: ${state.institutionFocus}`);
  } else {
    lines.push(`Organization: ${state.organizationName.trim()}`);
    if (state.industryRole.trim()) {
      lines.push(`Role / Domain: ${state.industryRole.trim()}`);
    }
    lines.push(`Collaboration Mode: ${state.industryMode}`);
  }

  if (state.message.trim()) {
    lines.push('', `Message / Goals:`, state.message.trim());
  }

  lines.push('', `Sent via RegTale website inquiry desk.`);
  return lines.join('\n');
}

export function buildMailtoHref(
  contactEmail: string,
  state: InquiryFormState
): string {
  const subject = encodeURIComponent(buildInquirySubject(state));
  const body = encodeURIComponent(buildInquirySummaryText(state));
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(
  whatsappNumber: string,
  state: InquiryFormState
): string {
  const cleanDigits = whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(buildInquirySummaryText(state));
  return `https://wa.me/${cleanDigits}?text=${text}`;
}
