"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { ID_OPTIONS, SITE_CONFIG } from "@/config/site";
import { WhatsAppIcon } from "./ActionBadges";

interface ContactModalProps {
  isOpen: boolean;
  heading?: string;
  initialInterest?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  heading = "Get in touch",
  initialInterest,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [interest, setInterest] = useState<string>(ID_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    if (initialInterest && (ID_OPTIONS as readonly string[]).includes(initialInterest)) {
      setInterest(initialInterest);
    }
  }, [isOpen, initialInterest]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            className="relative w-full max-w-[460px] rounded-[8px] border border-black/10 bg-white px-[20px] py-[25px] text-black shadow-2xl sm:px-[28px] sm:py-[30px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="goo-contact-heading"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-black transition-colors hover:bg-[#F7DC3F]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7DC3F] text-[#0A0A0A]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="goo-contact-heading"
                  className="text-[26px] font-bold text-black"
                >
                  Request Submitted
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Thank you{name ? `, ${name}` : ""}. Your inquiry for{" "}
                  <span className="font-semibold text-black">{interest}</span> on{" "}
                  <span className="font-semibold text-black">{SITE_CONFIG.domain}</span>{" "}
                  was captured in preview mode (connect your form backend/API to send
                  live leads).
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-[4px] bg-[#0A0A0A] px-8 py-3 text-[15px] font-semibold text-[#F7DC3F] transition-colors hover:bg-[#F7DC3F] hover:text-[#0A0A0A]"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3
                  id="goo-contact-heading"
                  className="text-[30px] font-semibold leading-tight text-black"
                >
                  {heading}
                </h3>
                <p className="mt-1 text-[13px] text-neutral-600">
                  Fill out the form below for {SITE_CONFIG.domain}
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="goo-cf-name"
                      className="mb-1 block text-[13px] font-semibold text-black"
                    >
                      Your Name
                    </label>
                    <input
                      id="goo-cf-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-[4px] border border-black/20 px-3.5 py-2.5 text-[14px] text-black outline-none transition-colors focus:border-[#0A0A0A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="goo-cf-email"
                      className="mb-1 block text-[13px] font-semibold text-black"
                    >
                      Email ID
                    </label>
                    <input
                      id="goo-cf-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email ID"
                      className="w-full rounded-[4px] border border-black/20 px-3.5 py-2.5 text-[14px] text-black outline-none transition-colors focus:border-[#0A0A0A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="goo-cf-mobile"
                      className="mb-1 block text-[13px] font-semibold text-black"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="goo-cf-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number"
                      className="w-full rounded-[4px] border border-black/20 px-3.5 py-2.5 text-[14px] text-black outline-none transition-colors focus:border-[#0A0A0A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="goo-cf-id"
                      className="mb-1 block text-[13px] font-semibold text-black"
                    >
                      Which ID you want?
                    </label>
                    <select
                      id="goo-cf-id"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-[4px] border border-black/20 bg-white px-3.5 py-2.5 text-[14px] text-black outline-none transition-colors focus:border-[#0A0A0A]"
                    >
                      {ID_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-[4px] bg-[#F7DC3F] px-[35px] py-[15px] text-[17px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#F7DC3F]"
                  >
                    Submit
                  </button>

                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#29A71A] px-[24px] py-[13px] text-[15px] font-bold text-white transition-colors hover:bg-[#229215]"
                  >
                    <WhatsAppIcon className="h-6 w-6" />
                    Get ID on WhatsApp
                  </a>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
