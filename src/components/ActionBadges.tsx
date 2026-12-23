"use client";

import React from "react";

interface BadgeButtonProps {
  onClick?: () => void;
  href?: string;
  target?: string;
  className?: string;
}

/**
 * Cohesive Black, White & Yellow WhatsApp CTA badge matching the exact
 * dimensions (~210x70px) and layout of the reference's `w-btn.png`.
 */
export function WhatsAppBadgeButton({
  onClick,
  href,
  target,
  className = "",
}: BadgeButtonProps) {
  const inner = (
    <span
      className={`inline-flex h-[68px] min-w-[218px] items-center justify-center gap-3 rounded-[10px] border-2 border-[#0A0A0A]/10 bg-[#F7DC3F] px-5 text-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-200 hover:opacity-90 hover:shadow-[0_10px_28px_rgba(247,220,63,0.38)] sm:h-[70px] sm:min-w-[228px] ${className}`}
    >
      {/* Crisp WhatsApp glyph in black */}
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          fill="#0A0A0A"
          d="M16 3C8.82 3 3 8.7 3 15.73c0 2.52.75 4.86 2.04 6.84L3 29l6.68-1.97A13.15 13.15 0 0 0 16 28.46c7.18 0 13-5.7 13-12.73C29 8.7 23.18 3 16 3Z"
        />
        <path
          fill="#F7DC3F"
          d="M22.58 19.38c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.46-.89-.78-1.49-1.74-1.66-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1-1.04 2.45s1.07 2.84 1.22 3.04c.15.2 2.1 3.16 5.08 4.43.71.3 1.26.48 1.69.62.71.22 1.36.19 1.87.11.57-.08 1.76-.71 2.01-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.57-.35Z"
        />
      </svg>
      <span className="flex flex-col text-left leading-[1.08]">
        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A0A0A]/85">
          GET ID ON
        </span>
        <span className="text-[20px] font-extrabold uppercase tracking-[0.02em] text-[#0A0A0A]">
          WHATSAPP
        </span>
      </span>
    </span>
  );

  if (href && !onClick) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="cursor-pointer">
      {inner}
    </button>
  );
}

/**
 * Cohesive Black, White & Yellow Android APK CTA badge matching the exact
 * dimensions (~212x70px) and layout of the reference's `android.png`.
 */
export function AndroidApkBadgeButton({
  onClick,
  href,
  target,
  className = "",
}: BadgeButtonProps) {
  const inner = (
    <span
      className={`inline-flex h-[68px] min-w-[218px] items-center justify-center gap-3 rounded-[10px] border-2 border-white bg-[#0A0A0A] px-5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-[#F7DC3F] hover:opacity-90 sm:h-[70px] sm:min-w-[228px] ${className}`}
    >
      {/* Crisp Android icon in brand yellow */}
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M11.2 6.8 9.4 4.2M20.8 6.8l1.8-2.6"
          stroke="#F7DC3F"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M8.5 13.5a7.5 7.5 0 0 1 15 0v.5h-15v-.5Z"
          fill="#F7DC3F"
        />
        <circle cx="13" cy="10.8" r="1" fill="#0A0A0A" />
        <circle cx="19" cy="10.8" r="1" fill="#0A0A0A" />
        <rect x="8.5" y="15.4" width="15" height="9" rx="1.8" fill="#F7DC3F" />
        <rect x="4.5" y="15.4" width="2.8" height="7" rx="1.4" fill="#F7DC3F" />
        <rect x="24.7" y="15.4" width="2.8" height="7" rx="1.4" fill="#F7DC3F" />
        <rect x="11.6" y="24.8" width="2.8" height="4.2" rx="1.4" fill="#F7DC3F" />
        <rect x="17.6" y="24.8" width="2.8" height="4.2" rx="1.4" fill="#F7DC3F" />
      </svg>
      <span className="flex flex-col text-left leading-[1.06]">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/85">
          DOWNLOAD APK
        </span>
        <span className="text-[22px] font-bold lowercase tracking-[-0.02em] text-white">
          android
        </span>
      </span>
    </span>
  );

  if (href && !onClick) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="cursor-pointer">
      {inner}
    </button>
  );
}
