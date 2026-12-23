import React from "react";

interface GooMarketLogoProps {
  variant?: "dark" | "light";
  markOnly?: boolean;
  className?: string;
  height?: number;
}

/**
 * Vector recreation of the attached Goo market logo:
 * - Upper white (or black on light variant) arc of the stylized "G"
 * - Lower yellow (#F7DC3F) curve joining flat into the inward crossbar
 * - Bold yellow "oo market" wordmark above a crisp yellow underline
 * - Spaced uppercase "GROW WITH GOO" tagline beneath
 */
export function GooMarketLogo({
  variant = "dark",
  markOnly = false,
  className = "",
  height,
}: GooMarketLogoProps) {
  const primaryContrast = variant === "dark" ? "#FFFFFF" : "#0A0A0A";
  const yellow = variant === "dark" ? "#F7DC3F" : "#D9B900";
  const markYellow = "#F7DC3F";

  if (markOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        fill="none"
        style={height ? { height, width: height } : undefined}
        className={className}
        role="img"
        aria-label="Goo market emblem"
      >
        <rect width="128" height="128" rx="28" fill="#231F20" />
        <path
          d="M96.9 45.0 A38 38 0 1 0 34.9 88.4"
          stroke="#FFFFFF"
          strokeWidth="13"
          strokeLinecap="butt"
        />
        <path
          d="M40.6 93.9 A38 38 0 0 0 101.8 68.0 L59 68.0"
          stroke={markYellow}
          strokeWidth="13"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 148"
      fill="none"
      style={height ? { height, width: "auto" } : undefined}
      className={className}
      role="img"
      aria-label="Goo market - Grow With Goo"
    >
      <g transform="translate(4, 2)">
        {/* Upper arc of G */}
        <path
          d="M98.4 41.0 A42 42 0 1 0 29.8 89.0"
          stroke={primaryContrast}
          strokeWidth="14"
          strokeLinecap="butt"
        />
        {/* Lower curve + inward crossbar of G */}
        <path
          d="M36.1 95.1 A42 42 0 0 0 103.8 66.0 L57 66.0"
          stroke={yellow}
          strokeWidth="14"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        {/* oo market wordmark */}
        <text
          x="114"
          y="97"
          fill={yellow}
          fontFamily="var(--font-poppins), 'Poppins', system-ui, sans-serif"
          fontSize="68"
          fontWeight="800"
          letterSpacing="-1.8"
        >
          oo market
        </text>
        {/* Crisp horizontal yellow rule */}
        <line x1="90" y1="106" x2="482" y2="106" stroke={yellow} strokeWidth="3.5" />
        {/* Tagline */}
        <text
          x="286"
          y="134"
          textAnchor="middle"
          fill={primaryContrast}
          fontFamily="var(--font-poppins), 'Poppins', system-ui, sans-serif"
          fontSize="21.5"
          fontWeight="600"
          letterSpacing="6.8"
        >
          GROW WITH GOO
        </text>
      </g>
    </svg>
  );
}
