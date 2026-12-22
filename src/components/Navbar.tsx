import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buildGmailComposeHref, siteConfig } from '../config/siteConfig';
import { LogoMark } from './RegTaleLogo';

const INSTITUTIONAL_INQUIRY_HREF = buildGmailComposeHref({
  subject: 'Institutional Inquiry — RegTale OS',
  message:
    'Hello RegTale Team,\n\nI would like to discuss a campus MoU and live orientation session for our institution.\n\nName:\nInstitution / University:\nRole / Department:\n\nThank you!',
});

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E6E4DD]/90 shadow-[0_1px_18px_rgba(13,16,37,0.05)]'
          : 'bg-[#FAF9F6]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Lockup */}
        <a
          href="#top"
          className="flex h-9 items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2 rounded-lg"
          aria-label={`${siteConfig.brandName} Home`}
        >
          <LogoMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-[1.18rem] font-bold tracking-[-0.03em] text-[#0D1025] leading-none whitespace-nowrap">
            {siteConfig.brandName}
          </span>
          <span className="hidden sm:inline-flex items-center font-mono text-[10px] font-medium tracking-[0.02em] px-2 py-0.5 rounded-full bg-white border border-[#E6E4DD] text-[#474B63] whitespace-nowrap">
            OS {siteConfig.versionBadge}
          </span>
        </a>

        {/* Center: Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13.5px] font-medium text-[#474B63] hover:text-[#0D1025] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] rounded"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#2541F2] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Right: Desktop / Tablet Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={INSTITUTIONAL_INQUIRY_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#D4D1C7] bg-white/80 px-4 py-2 text-[13px] font-semibold text-[#0D1025] hover:border-[#0D1025] hover:bg-white transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
          >
            Institutional Inquiry
          </a>
          <a
            href={siteConfig.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2541F2] px-4.5 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,65,242,0.55)] hover:bg-[#1B32CC] hover:-translate-y-[1px] active:translate-y-0 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2] focus-visible:ring-offset-2"
          >
            <span>Launch {siteConfig.productName}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E6E4DD] bg-white text-[#0D1025] hover:border-[#0D1025]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2541F2]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden border-t border-[#E6E4DD] bg-[#FAF9F6] md:hidden"
          >
            <div className="px-4 pt-3 pb-5 space-y-4">
              <div className="flex items-center justify-between px-2 pb-3 border-b border-[#E6E4DD]/80">
                <div className="flex h-9 items-center gap-2.5">
                  <LogoMark className="w-7 h-7 shrink-0" />
                  <span className="font-display text-[1rem] font-bold tracking-[-0.03em] text-[#0D1025] leading-none">
                    {siteConfig.brandName}
                  </span>
                </div>
                <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-white border border-[#E6E4DD] text-[#0D1025]">
                  OS {siteConfig.versionBadge}
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {siteConfig.navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.22, ease: EASE }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#0D1025] hover:bg-white active:bg-[#E6E4DD]/40 transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-[#474B63]/60">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <a
                  href={INSTITUTIONAL_INQUIRY_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    window.setTimeout(() => setMobileOpen(false), 120);
                  }}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#D4D1C7] bg-white px-4 text-[14px] font-semibold text-[#0D1025] active:scale-[0.99] transition-all"
                >
                  Institutional Inquiry
                </a>
                <a
                  href={siteConfig.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    window.setTimeout(() => setMobileOpen(false), 120);
                  }}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#2541F2] px-4 text-[14px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,65,242,0.5)] active:scale-[0.99] transition-all"
                >
                  <span>Launch {siteConfig.productName}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
