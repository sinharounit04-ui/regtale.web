import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';
import {
  buildContactHref,
  buildGmailComposeHref,
  siteConfig,
} from '../config/siteConfig';
import { LogoMark } from './RegTaleLogo';

const PLATFORM_LINKS = [
  { label: 'What Is RegTale', href: '#about' },
  { label: 'Platform Engine', href: '#platform' },
  { label: 'Theory vs Simulation', href: '#reality-gap' },
  { label: 'Operating Principles', href: '#principles' },
] as const;

const PROGRAM_LINKS = [
  { label: 'Industry Mentors', href: '#mentors' },
  { label: '3M / 6M / 1Y Formats', href: '#formats' },
  { label: 'Execution Journey', href: '#journey' },
  { label: 'Why RegTale', href: '#why-regtale' },
] as const;

const SOCIAL_ITEMS = [
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
] as const;

export function Footer() {
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = siteConfig.contactEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
  };

  const telHref = `tel:${siteConfig.contactPhone.replace(/[^\d+]/g, '')}`;
  const gmailHref = buildGmailComposeHref({
    subject: 'Inquiry — RegTale OS',
    message: '',
  });
  const activeSocials = SOCIAL_ITEMS.filter(
    ({ key }) => siteConfig.socialLinks[key].trim().length > 0
  );

  return (
    <footer className="w-full border-t border-white/10 bg-[#0D1025] text-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* 4-Column Top Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex h-9 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]"
              aria-label={`${siteConfig.brandName} Home`}
            >
              <LogoMark className="h-8 w-8 shrink-0" />
              <span className="font-display text-[1.22rem] font-bold tracking-[-0.03em] text-white leading-none">
                {siteConfig.brandName}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.02em] text-white/80">
                OS {siteConfig.versionBadge}
              </span>
            </a>

            <p className="mt-4 max-w-[36ch] text-[14px] leading-[1.6] text-white/70">
              India&apos;s browser-based regulatory simulation OS paired with
              working industry mentors.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[13px] font-semibold text-white hover:border-[#2541F2] hover:bg-[#2541F2] transition-colors whitespace-nowrap"
              >
                <span>Launch {siteConfig.productName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {activeSocials.length > 0 && (
                <div className="flex items-center gap-2">
                  {activeSocials.map(({ key, label, Icon }) => (
                    <a
                      key={key}
                      href={siteConfig.socialLinks[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/75 hover:border-white/40 hover:text-white transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/55">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/55">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {PROGRAM_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/55">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href="#institutions"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Universities &amp; Partners
                </a>
              </li>
              <li>
                <a
                  href="#inquiry"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Inquiry Desk
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors break-all"
                >
                  {siteConfig.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy ${siteConfig.contactEmail}`}
                  title={emailCopied ? 'Copied' : 'Copy email'}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer whitespace-nowrap ${
                    emailCopied
                      ? 'border-[#00C27A]/40 bg-[#00C27A]/15 text-[#4CE5A9]'
                      : 'border-white/15 bg-white/[0.06] text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-2.5 w-2.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </li>
              <li>
                <a
                  href={telHref}
                  className="text-white/80 hover:text-white transition-colors whitespace-nowrap"
                >
                  {siteConfig.contactPhone}
                </a>
              </li>
              <li>
                <a
                  href={buildContactHref({
                    channel: 'whatsapp',
                    subject: 'Inquiry — RegTale OS',
                    message:
                      'Hello RegTale Team, I would like to learn more about RegTale OS and upcoming cohorts.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#4CE5A9] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Transparency Row */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[12.5px] text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {siteConfig.brandName}. Regulatory execution, simulated.</p>
          <p className="max-w-[72ch] lg:text-right">
            Educational simulation environment covering ICH &amp; global
            regulatory concepts (eCTD 3.2.2 / ICH DTD 3.2). Not affiliated with
            any government agency.
          </p>
        </div>
      </div>
    </footer>
  );
}
