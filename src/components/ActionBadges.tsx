"use client";

import React from "react";

interface BadgeButtonProps {
  onClick?: () => void;
  href?: string;
  target?: string;
  className?: string;
}

/** Crisp WhatsApp speech-bubble glyph */
export function WhatsAppIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="#FFFFFF"
        d="M16 3C8.82 3 3 8.7 3 15.73c0 2.52.75 4.86 2.04 6.84L3 29l6.68-1.97A13.15 13.15 0 0 0 16 28.46c7.18 0 13-5.7 13-12.73C29 8.7 23.18 3 16 3Z"
      />
      <path
        fill="#29A71A"
        d="M16 5.6c-5.72 0-10.37 4.55-10.37 10.13 0 2.13.68 4.18 1.97 5.88l.31.4-1.17 3.47 3.63-1.07.39.24A10.5 10.5 0 0 0 16 25.86c5.72 0 10.37-4.55 10.37-10.13S21.72 5.6 16 5.6Z"
      />
      <path
        fill="#FFFFFF"
        d="M21.95 19.04c-.26-.13-1.56-.76-1.8-.85-.24-.09-.42-.13-.59.13-.18.26-.68.85-.84 1.03-.15.17-.31.2-.57.06-.26-.13-1.11-.41-2.12-1.3-.78-.69-1.31-1.54-1.47-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.4-.45.13-.15.17-.26.26-.43.09-.18.04-.33-.02-.46-.07-.13-.59-1.42-.81-1.95-.21-.5-.43-.44-.59-.44h-.51c-.17 0-.46.06-.7.33-.24.26-.92.9-.92 2.17s.94 2.52 1.08 2.7c.13.17 1.86 2.8 4.5 3.92.63.27 1.12.43 1.5.55.63.2 1.21.17 1.66.1.5-.07 1.56-.63 1.78-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.18-.5-.31Z"
      />
    </svg>
  );
}

/**
 * Recognizable WhatsApp badge matching tradeangel8.com's `GET ID ON WHATSAPP` button:
 * green rounded card (#29A71A) with white WhatsApp icon & white stacked label.
 */
export function WhatsAppBadgeButton({
  onClick,
  href,
  target,
  className = "",
}: BadgeButtonProps) {
  const inner = (
    <span
      className={`inline-flex h-[68px] min-w-[222px] items-center justify-center gap-3 rounded-[10px] border border-white/25 bg-[#29A71A] px-5 text-white shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#229215] hover:shadow-[0_12px_32px_rgba(41,167,26,0.4)] sm:h-[70px] sm:min-w-[234px] ${className}`}
    >
      <WhatsAppIcon className="h-9 w-9 shrink-0" />
      <span className="flex flex-col text-left leading-[1.08]">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/95">
          GET ID ON
        </span>
        <span className="text-[20px] font-extrabold uppercase tracking-[0.02em] text-white">
          WHATSAPP
        </span>
      </span>
    </span>
  );

  if (href && !onClick) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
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
 * Black/white/yellow Android APK badge matching tradeangel8.com's `DOWNLOAD APK android`.
 */
export function AndroidApkBadgeButton({
  onClick,
  href,
  target,
  className = "",
}: BadgeButtonProps) {
  const inner = (
    <span
      className={`inline-flex h-[68px] min-w-[222px] items-center justify-center gap-3 rounded-[10px] border-2 border-white bg-[#0A0A0A] px-5 text-white shadow-[0_10px_28px_rgba(0,0,0,0.38)] transition-all duration-200 hover:border-[#F7DC3F] hover:opacity-95 sm:h-[70px] sm:min-w-[234px] ${className}`}
    >
      {/* Android icon in brand yellow matching black/white/yellow theme */}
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
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/90">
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
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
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
