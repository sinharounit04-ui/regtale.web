import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactHref,
  buildGmailComposeHref,
  buildMailtoHref as buildSiteMailtoHref,
} from '../config/siteConfig.ts';
import {
  INITIAL_INQUIRY_STATE,
  buildInquirySubject,
  buildInquirySummaryText,
  buildMailtoHref,
  buildWhatsAppHref,
  normalizeFormatChoice,
  validateInquiryForm,
} from './inquiryData.ts';

test('normalizeFormatChoice maps format keys cleanly', () => {
  assert.equal(normalizeFormatChoice('3-month'), '3-Month');
  assert.equal(normalizeFormatChoice('6-month'), '6-Month');
  assert.equal(normalizeFormatChoice('1-year'), '1-Year');
  assert.equal(normalizeFormatChoice('03m'), '3-Month');
  assert.equal(normalizeFormatChoice('unknown'), null);
});

test('validateInquiryForm catches missing required fields and invalid email/phone', () => {
  const emptyErrors = validateInquiryForm(INITIAL_INQUIRY_STATE);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);

  const badContact = validateInquiryForm({
    ...INITIAL_INQUIRY_STATE,
    fullName: 'Asha Verma',
    email: 'invalid-email',
    phone: '123',
  });
  assert.ok(badContact.email);
  assert.ok(badContact.phone);

  const instErrors = validateInquiryForm({
    ...INITIAL_INQUIRY_STATE,
    role: 'institution',
    fullName: 'Dr. Nair',
    email: 'dean@university.edu',
    institutionName: '',
  });
  assert.ok(instErrors.institutionName);

  const industryErrors = validateInquiryForm({
    ...INITIAL_INQUIRY_STATE,
    role: 'industry',
    fullName: 'Rohan Mehta',
    email: 'rohan@pharma.example',
    organizationName: '',
  });
  assert.ok(industryErrors.organizationName);
});

test('validateInquiryForm passes valid student, institution, and industry states', () => {
  assert.deepEqual(
    validateInquiryForm({
      ...INITIAL_INQUIRY_STATE,
      fullName: 'Priya Singh',
      email: 'priya@example.edu',
      phone: '+91 98765 43210',
      studentFormat: '6-Month',
    }),
    {}
  );

  assert.deepEqual(
    validateInquiryForm({
      ...INITIAL_INQUIRY_STATE,
      role: 'institution',
      fullName: 'Dr. Rao',
      email: 'rao@college.edu',
      institutionName: 'National Pharmacy College',
    }),
    {}
  );
});

test('summary, mailto, and WhatsApp helpers encode structured fields', () => {
  const state = {
    ...INITIAL_INQUIRY_STATE,
    fullName: 'Priya Singh',
    email: 'priya@example.edu',
    phone: '+91 98765 43210',
    degree: 'M.Pharm',
    studentFormat: '6-Month' as const,
    message: 'Interested in upcoming weekend cohort.',
  };

  assert.equal(
    buildInquirySubject(state),
    'RegTale Inquiry — Student / Aspirant (6-Month)'
  );
  const summary = buildInquirySummaryText(state);
  assert.ok(summary.includes('Priya Singh'));
  assert.ok(summary.includes('Preferred Format: 6-Month'));
  assert.ok(summary.includes('Interested in upcoming weekend cohort.'));

  const mailto = buildMailtoHref('officialregtale@gmail.com', state);
  assert.ok(mailto.startsWith('mailto:officialregtale@gmail.com?subject='));
  assert.ok(mailto.includes('6-Month'));

  const wa = buildWhatsAppHref('+91 76328 67070', state);
  assert.ok(wa.startsWith('https://wa.me/917632867070?text='));
});

test('siteConfig email helpers route to Gmail Web Compose with mailto fallback', () => {
  const gmailUrl = buildGmailComposeHref({
    subject: 'Institutional Inquiry — RegTale OS',
    message: 'Hello RegTale Team',
  });
  assert.ok(
    gmailUrl.startsWith(
      'https://mail.google.com/mail/?view=cm&fs=1&to=officialregtale%40gmail.com&su='
    )
  );
  assert.ok(gmailUrl.includes('&su=Institutional%20Inquiry'));
  assert.ok(gmailUrl.includes('&body=Hello%20RegTale%20Team'));

  assert.equal(
    buildContactHref({
      channel: 'email',
      subject: 'Institutional Inquiry — RegTale OS',
      message: 'Hello RegTale Team',
    }),
    gmailUrl
  );

  const fallbackMailto = buildSiteMailtoHref({
    subject: 'Institutional Inquiry — RegTale OS',
    message: 'Hello RegTale Team',
  });
  assert.ok(
    fallbackMailto.startsWith('mailto:officialregtale@gmail.com?subject=')
  );

  const waUrl = buildContactHref({
    channel: 'whatsapp',
    subject: 'Inquiry — RegTale OS',
    message: 'Hello',
  });
  assert.ok(waUrl.startsWith('https://wa.me/917632867070?text='));
});
