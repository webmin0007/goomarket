import React from "react";

/** Stacked coins with $ — matches reference brokerage.svg */
export function BrokerageIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="26" cy="18" rx="14" ry="5.5" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M12 18v8c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5v-8" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M12 26v8c0 3 6.3 5.5 14 5.5 2.4 0 4.6-.2 6.6-.6" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M12 34v8c0 3 6.3 5.5 14 5.5 1.8 0 3.5-.1 5.1-.4" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="46" cy="41" r="16" stroke="#F7DC3F" strokeWidth="2.7" />
      <path
        d="M46 31.5v19M50.5 36.2c0-2-2-3.2-4.5-3.2s-4.5 1.2-4.5 3.1c0 4.1 9 2.4 9 6.6 0 2-2 3.3-4.5 3.3s-4.6-1.3-4.6-3.4"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Three rising arrow bars with $ — matches reference margin.svg */
export function MarginIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 46V30l-4 4m4-4 4 4"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M59 46V26l-4 4m4-4 4 4"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 27V11l-5 5m5-5 5 5"
        stroke="#F7DC3F"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="9" y="49" width="11" height="12" rx="1.5" stroke="#FFFFFF" strokeWidth="2.4" />
      <rect x="30.5" y="43" width="11" height="18" rx="1.5" stroke="#F7DC3F" strokeWidth="2.4" />
      <rect x="52" y="38" width="11" height="23" rx="1.5" stroke="#FFFFFF" strokeWidth="2.4" />
      <circle cx="36" cy="34" r="7.5" stroke="#FFFFFF" strokeWidth="2.2" />
      <path
        d="M36 30v8M38.2 32.2c0-.9-1-1.5-2.2-1.5s-2.2.6-2.2 1.4c0 1.9 4.4 1.1 4.4 3 0 .9-1 1.5-2.2 1.5s-2.2-.6-2.2-1.6"
        stroke="#F7DC3F"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Wireframe globe — matches reference markets.svg */
export function GlobalMarketsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="24" stroke="#FFFFFF" strokeWidth="2.5" />
      <ellipse cx="36" cy="36" rx="11" ry="24" stroke="#F7DC3F" strokeWidth="2.4" />
      <path d="M12.5 36h47" stroke="#FFFFFF" strokeWidth="2.3" />
      <path d="M16 24h40" stroke="#FFFFFF" strokeWidth="2.1" />
      <path d="M16 48h40" stroke="#FFFFFF" strokeWidth="2.1" />
    </svg>
  );
}

/** Yellow circle checkmark icon — matches reference list-icon.svg in brand yellow */
export function MarketCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[22px] w-[22px] shrink-0 sm:h-[24px] sm:w-[24px]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#F7DC3F" />
      <path
        d="M7 12.4 10.4 15.8 17.2 8.8"
        stroke="#0A0A0A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
