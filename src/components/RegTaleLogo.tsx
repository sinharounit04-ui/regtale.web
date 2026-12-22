import { siteConfig } from '../config/siteConfig';

interface LogoMarkProps {
  className?: string;
}

/**
 * Official Regtale logo mark:
 * Smooth blue squircle (#5395D3) with crisp white outlined folded-corner document
 * and three horizontal lines. Renders as an inline SVG with zero white background box.
 */
export function LogoMark({ className = 'w-8 h-8' }: LogoMarkProps) {
  if (siteConfig.logoUrl) {
    return (
      <img
        src={siteConfig.logoUrl}
        alt={siteConfig.brandName}
        className={`${className} object-contain mix-blend-multiply`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Official Regtale rounded-square (squircle) backdrop */}
      <path
        d="M28 0H72C91 0 100 9 100 28V72C100 91 91 100 72 100H28C9 100 0 91 0 72V28C0 9 9 0 28 0Z"
        fill="#5395D3"
      />
      {/* White outlined folded-corner document */}
      <path
        d="M35 24H55.5L70 38.5V69.5C70 72.5376 67.5376 75 64.5 75H35C31.9624 75 29.5 72.5376 29.5 69.5V29.5C29.5 26.4624 31.9624 24 35 24Z"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Folded top-right corner crease */}
      <path
        d="M55 24V34.5C55 36.7091 56.7909 38.5 59 38.5H70"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Three horizontal document lines: short top bar, two full-width bars */}
      <line
        x1="39.5"
        y1="42.8"
        x2="44.8"
        y2="42.8"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <line
        x1="39.5"
        y1="52.4"
        x2="59.8"
        y2="52.4"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <line
        x1="39.5"
        y1="62.2"
        x2="59.8"
        y2="62.2"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const RegTaleLogo = LogoMark;
