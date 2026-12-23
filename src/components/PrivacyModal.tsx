"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-[8px] border border-black/10 bg-white p-6 text-black shadow-2xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="goo-privacy-title"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close privacy policy"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black transition-colors hover:bg-[#F7DC3F]"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 id="goo-privacy-title" className="text-2xl font-bold text-black">
              Privacy Policy
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
              <p>
                This page is a landing experience for{" "}
                <strong className="text-black">{SITE_CONFIG.domain}</strong>. Before
                launching live services, replace this summary with your complete legal
                Privacy Policy, Terms of Service, and applicable jurisdictional
                disclosures.
              </p>
              <p>
                In this front-end preview, contact form submissions stay strictly in
                your browser and are not transmitted to any third-party server.
              </p>
              <p>
                For privacy or support inquiries, contact{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-black underline decoration-[#F7DC3F] decoration-2"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-[4px] bg-[#0A0A0A] px-6 py-2.5 text-sm font-semibold text-[#F7DC3F] transition-colors hover:bg-[#F7DC3F] hover:text-[#0A0A0A]"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
