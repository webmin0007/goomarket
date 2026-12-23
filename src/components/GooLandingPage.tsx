"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Phone } from "lucide-react";
import {
  FAQ_ACCORDION_ITEMS,
  MARKETS_LIST,
  SITE_CONFIG,
} from "@/config/site";
import {
  AndroidApkBadgeButton,
  WhatsAppBadgeButton,
  WhatsAppIcon,
} from "./ActionBadges";
import { ContactModal } from "./ContactModal";
import { GooMarketLogo } from "./GooMarketLogo";
import {
  BrokerageIcon,
  GlobalMarketsIcon,
  MarginIcon,
  MarketCheckIcon,
} from "./HeroIcons";
import { PrivacyModal } from "./PrivacyModal";

export function GooLandingPage() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ACCORDION_ITEMS[0].id);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactHeading, setContactHeading] = useState("Get in touch");
  const [contactInterest, setContactInterest] = useState<string | undefined>(undefined);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openModal = (heading = "Get in touch", interest?: string) => {
    setContactHeading(heading);
    setContactInterest(interest);
    setContactOpen(true);
  };

  return (
    <div id="top" className="min-h-screen w-full overflow-x-hidden bg-white text-black">
      {/* ================================================================
          0. HEADER — Absolute overlay on hero, NOT sticky, 2 right CTAs
         ================================================================ */}
      <header className="absolute inset-x-0 top-0 z-30 py-[44px] max-xl:py-[25px] max-[568px]:py-[20px]">
        <div className="goo-container flex items-center justify-between gap-3">
          <a
            href="#top"
            aria-label={`${SITE_CONFIG.domain} home`}
            className="shrink-0 transition-opacity hover:opacity-90"
          >
            <GooMarketLogo
              variant="dark"
              height={54}
              className="hidden sm:block"
            />
            <GooMarketLogo
              variant="dark"
              height={36}
              className="block sm:hidden"
            />
          </a>

          <div className="flex items-center gap-[8px] sm:gap-[10px]">
            <button
              type="button"
              onClick={() => openModal("Get in touch")}
              className="cursor-pointer rounded-[4px] border border-white bg-white px-[25px] py-[16px] text-[16px] font-semibold uppercase leading-none text-black transition-all duration-200 hover:bg-transparent hover:text-white max-[568px]:px-[10px] max-[568px]:py-[10px] max-[568px]:text-[12px]"
            >
              CONTACT US
            </button>
            <button
              type="button"
              onClick={() => openModal("Sign Up")}
              className="cursor-pointer rounded-[4px] border border-[#F7DC3F] bg-[#F7DC3F] px-[25px] py-[16px] text-[16px] font-semibold uppercase leading-none text-[#0A0A0A] transition-all duration-200 hover:border-white hover:bg-transparent hover:text-white max-[568px]:px-[10px] max-[568px]:py-[10px] max-[568px]:text-[12px]"
            >
              SIGNUP
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ================================================================
            1. HERO SECTION — Full-bleed black/yellow wireframe bull chart
           ================================================================ */}
        <section
          id="feature"
          className="relative flex min-h-[850px] items-end overflow-hidden bg-[#1A1402] bg-cover bg-left-top max-xl:min-h-[800px] max-lg:min-h-[720px] max-md:min-h-[650px] max-[568px]:min-h-0 max-[568px]:bg-[position:82%_14%] max-[568px]:pt-[155px]"
          style={{
            backgroundImage: "url('/images/hero-banner.jpg')",
            filter: "saturate(1.15) brightness(1.04)",
          }}
        >
          {/* Luminous yellow fade screen filter matching tradeangel8.com's tinted hero */}
          <div
            className="goo-yellow-hero-filter pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          <div className="goo-container relative z-10 text-center">
            {/* Centered Headline — exact match to tradeangel8.com */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-[40px]"
            >
              <h1 className="goo-banner-text-shadow text-[60px] font-normal leading-[1.2] text-white max-lg:text-[50px] max-md:text-[40px] max-[568px]:text-[30px]">
                <span className="block font-normal">Learn with us,</span>
                <b className="block font-semibold">All about Sharemarket.</b>
              </h1>
            </motion.div>

            {/* Centered Dual CTA Badge Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex flex-wrap items-center justify-center gap-[20px]"
            >
              <WhatsAppBadgeButton
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
              />
              <AndroidApkBadgeButton
                onClick={() => openModal("Download Android App")}
              />
            </motion.div>

            {/* Bottom 3-Icon Floating Strip (no boxes/cards, exact mover animation) */}
            <div className="pb-[60px] pt-[127px] max-xl:pt-[90px] max-md:pt-[70px] max-[568px]:pb-[45px] max-[568px]:pt-[60px]">
              <div className="mx-auto grid max-w-[780px] grid-cols-2 items-start justify-items-center gap-x-6 gap-y-8 sm:grid-cols-3">
                <div className="flex flex-col items-center text-center">
                  <BrokerageIcon className="animate-goo-mover mb-[15px] h-[60px] w-[60px] max-lg:h-[50px] max-lg:w-[50px]" />
                  <p className="text-[20px] font-medium leading-[1.4] text-white max-lg:text-[16px]">
                    Minimum
                    <span className="block">Brokerage</span>
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <MarginIcon
                    className="animate-goo-mover mb-[15px] h-[60px] w-[60px] max-lg:h-[50px] max-lg:w-[50px]"
                  />
                  <p className="text-[20px] font-medium leading-[1.4] text-white max-lg:text-[16px]">
                    Upto
                    <span className="block">500x Intraday</span>
                  </p>
                </div>

                <div className="col-span-2 flex flex-col items-center text-center sm:col-span-1">
                  <GlobalMarketsIcon className="animate-goo-mover mb-[15px] h-[60px] w-[60px] max-lg:h-[50px] max-lg:w-[50px]" />
                  <p className="text-[20px] font-medium leading-[1.4] text-white max-lg:text-[16px]">
                    Indian and
                    <span className="block">US Stock Markets</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            2. JOURNEY BANNER + 3. AVAILABLE MARKETS (#about)
           ================================================================ */}
        <section id="about" className="mt-[70px] bg-white max-xl:mt-0">
          {/* 2. Journey / Starting Amount Banner */}
          <div
            className="relative mx-auto mb-[90px] max-w-[1800px] overflow-hidden bg-[#2B2102] bg-cover bg-center max-xl:mb-[60px] max-[568px]:mb-[40px]"
            style={{ backgroundImage: "url('/images/journey-banner.jpg')" }}
          >
            {/* Luminous golden-yellow fade screen matching tradeangel8.com's amber banner */}
            <div
              className="goo-yellow-journey-filter pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
            <div className="relative z-10 py-[63px] pl-[235px] pr-[24px] max-[1460px]:pl-[120px] max-xl:pl-[65px] max-lg:pl-[35px] max-[568px]:px-[20px] max-[568px]:py-[45px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="goo-banner-text-shadow max-w-[780px]"
              >
                <h3 className="text-[44px] font-light leading-[1.05] text-white max-xl:text-[40px] max-lg:text-[30px] max-[568px]:text-[22px]">
                  Start Your
                  <span className="mb-[20px] block font-semibold">
                    Journey with
                  </span>
                </h3>
                <span
                  className="block leading-none text-white max-[1460px]:text-[100px] max-[1299px]:text-[90px] max-xl:text-[80px] max-lg:text-[65px] max-[568px]:text-[48px] text-[120px]"
                  style={{ fontFamily: "var(--font-russo-one), 'Russo One', sans-serif" }}
                >
                  ₹1000/-
                </span>
                <p className="mb-[26px] mt-[14px] text-[28px] leading-[1.2] text-white xl:whitespace-nowrap xl:text-[30px] max-xl:text-[24px] max-[568px]:text-[16px]">
                  With <b className="font-semibold">{SITE_CONFIG.domain}</b>{" "}
                  has never been easier…
                </p>
                <WhatsAppBadgeButton
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                />
              </motion.div>
            </div>
          </div>

          {/* 3. Available Markets Split Section */}
          <div className="goo-markets-watermark relative overflow-hidden pt-0">
            {/* Subtle bottom SVG candlestick watermark */}
            <svg
              viewBox="0 0 1440 240"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] w-full opacity-[0.06]"
              aria-hidden="true"
            >
              <g fill="#0A0A0A">
                {[40, 90, 140, 210, 265, 320, 410, 470, 540, 610, 690, 760, 830, 920, 990, 1070, 1140, 1220, 1290, 1360].map(
                  (x, idx) => {
                    const h = 40 + ((idx * 37) % 110);
                    return (
                      <g key={x}>
                        <rect x={x + 7} y={220 - h - 24} width="2" height={h + 40} />
                        <rect x={x} y={220 - h} width="16" height={Math.max(24, h * 0.6)} rx="1" />
                      </g>
                    );
                  }
                )}
              </g>
              <polyline
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="2.5"
                points="0,190 120,165 250,180 390,120 530,140 680,95 850,115 1020,65 1190,85 1350,45 1440,55"
              />
            </svg>

            <div className="goo-container relative">
              <div className="flex flex-col-reverse items-center gap-8 sm:flex-row sm:items-end sm:gap-6">
                {/* Left Column: Hand holding black smartphone w/ yellow chart & logo overlay */}
                <div className="flex w-full justify-center sm:w-1/2">
                  <div className="relative -mb-[10px] -mt-[48px] w-full max-w-[360px] sm:-mt-[72px] sm:max-w-[420px] lg:ml-[40px] lg:max-w-[460px]">
                    {/* Generated photo-cutout blended seamlessly over watermark */}
                    <img
                      src="/images/markets-phone.jpg"
                      alt="Goo market mobile trading screen"
                      className="block h-auto w-full mix-blend-multiply"
                    />
                    {/* Crisp vector logo overlaid inside the clean upper dark screen region */}
                    <div
                      className="pointer-events-none absolute left-[49.8%] top-[27.5%] flex w-[31%] -translate-x-1/2 justify-center"
                      aria-hidden="true"
                    >
                      <GooMarketLogo variant="dark" className="h-auto w-full" />
                    </div>
                  </div>
                </div>

                {/* Right Column: Available Markets Heading & 2-Col List */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="w-full pb-[30px] sm:w-1/2 sm:self-center sm:pb-[65px] sm:pl-6 lg:pl-10"
                >
                  <h3 className="text-[44px] font-extrabold leading-none text-black max-[1299px]:text-[35px] max-lg:text-[30px] max-[568px]:text-[24px]">
                    Available
                  </h3>
                  <span className="mb-[35px] block text-[76px] font-bold leading-[0.95] text-black max-[1299px]:text-[60px] max-lg:text-[45px] max-[568px]:mb-[24px] max-[568px]:text-[38px]">
                    Markets
                  </span>

                  <ul className="grid grid-cols-2 gap-x-4 gap-y-[26px] sm:gap-y-[32px]">
                    {MARKETS_LIST.map((market) => (
                      <li
                        key={market}
                        className="flex items-center gap-[10px] text-[36px] font-bold uppercase leading-none text-black max-xl:text-[28px] max-lg:text-[20px] max-[568px]:text-[17px]"
                      >
                        <MarketCheckIcon />
                        <span>{market}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            4. FAQ / FEATURE ACCORDION — Golden-yellow charging bull left,
               right-aligned 3 white accordion cards (no section heading)
           ================================================================ */}
        <section
          className="relative bg-[#261D03] bg-cover bg-left py-[100px] max-[1299px]:py-[80px] max-xl:py-[70px] max-lg:py-[60px] max-sm:bg-[position:28%_top] max-sm:bg-[length:auto_280px] max-sm:bg-no-repeat max-sm:pb-[40px] max-sm:pt-[220px]"
          style={{ backgroundImage: "url('/images/faq-bull-banner.jpg')" }}
        >
          {/* Luminous yellow fade screen behind accordion matching tradeangel8.com */}
          <div
            className="goo-yellow-faq-filter pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div className="goo-container relative z-10 flex justify-end">
            <div className="w-full sm:w-2/3 lg:w-1/2">
              {FAQ_ACCORDION_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="mb-[6px] overflow-hidden rounded-[6px] border border-black/12 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-[20px] text-left text-[20px] font-bold leading-snug text-black max-[568px]:p-[16px] max-[568px]:text-[16px]"
                    >
                      <span>{item.title}</span>
                      <span
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-colors ${
                          isOpen
                            ? "bg-[#0A0A0A] text-[#F7DC3F]"
                            : "border border-black/10 bg-white text-[#0A0A0A]"
                        }`}
                      >
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 stroke-[2.8]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 stroke-[2.8]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="px-[20px] pb-[20px] pt-0 text-[16px] font-normal leading-[1.35] text-black max-[568px]:px-[16px] max-[568px]:pb-[16px] max-[568px]:text-[14px]">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            5. OPEN LIVE & DEMO ACCOUNT BANNER — Full-bleed black/yellow globe
           ================================================================ */}
        <section
          className="relative bg-[#241B02] bg-cover bg-center py-[90px] max-xl:py-[70px] max-lg:py-[60px] max-[568px]:py-[40px]"
          style={{ backgroundImage: "url('/images/demo-banner.jpg')" }}
        >
          {/* Luminous yellow fade screen filter matching tradeangel8.com's cyan banner */}
          <div
            className="goo-yellow-demo-filter pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div className="goo-container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
            >
              <h5 className="goo-banner-text-shadow mb-[30px] text-[60px] uppercase leading-[1.05] text-white max-[1299px]:text-[50px] max-lg:text-[40px] max-[568px]:mb-[22px] max-[568px]:text-[28px]">
                <span className="block font-normal">
                  OPEN <b className="font-black">LIVE &amp;</b>
                </span>
                <span className="block font-normal">
                  <b className="font-black">DEMO</b> ACCOUNT
                </span>
              </h5>
              <button
                type="button"
                onClick={() => openModal("Open Live & Demo Account")}
                className="cursor-pointer rounded-[4px] border-2 border-white bg-black/20 px-[25px] py-[16px] text-[24px] font-semibold uppercase leading-none text-white backdrop-blur-[2px] transition-all duration-200 hover:bg-white hover:text-[#0A0A0A] max-lg:text-[20px] max-[568px]:px-[18px] max-[568px]:py-[13px] max-[568px]:text-[16px]"
              >
                OPEN ACCOUNT
              </button>
            </motion.div>
          </div>
        </section>

        {/* ================================================================
            6. PAYMENTS UPDATE SECTION — Pure white centered single column
           ================================================================ */}
        <section className="bg-white py-[80px] text-center max-lg:py-[60px] max-[568px]:py-[40px]">
          <div className="goo-container">
            <span className="mb-[10px] block text-[18px] font-semibold text-[#8F7000]">
              Payments Update
            </span>
            <h5 className="mb-[30px] text-[40px] font-bold leading-tight text-[#0A0A0A] max-md:text-[30px] max-[568px]:mb-[22px] max-[568px]:text-[22px]">
              <span className="underline decoration-[#F7DC3F] decoration-[5px] underline-offset-[6px]">
                24X7 Instant Deposit &amp; Withdrawal
              </span>
            </h5>
            <p className="mx-auto mb-[30px] max-w-[75%] text-[14px] font-normal leading-[1.7] text-black max-lg:max-w-[85%] max-md:max-w-[95%] max-[568px]:max-w-full">
              {SITE_CONFIG.domain} offers quick, easy, safe, and 24/7 deposit and
              withdrawal options to ensure that you always have access to your money.
              With a variety of payment options like UPI, NEFT, and RTGS, as well as
              our user-friendly interface and advanced security.
            </p>
            <div className="flex justify-center">
              <WhatsAppBadgeButton
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
              />
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          7. FOOTER — Light yellow-to-white vertical gradient, centered stack
         ================================================================ */}
      <footer
        className="py-[50px] text-center text-black max-[568px]:py-[30px]"
        style={{
          background: "linear-gradient(0deg, #FFFFFF 0%, #FFF2A6 100%)",
        }}
      >
        <div className="goo-container flex flex-col items-center">
          <a
            href="#top"
            aria-label={SITE_CONFIG.domain}
            className="mb-[16px] inline-block rounded-[10px] bg-[#231F20] px-5 py-2.5 shadow-sm transition-opacity hover:opacity-90"
          >
            <GooMarketLogo variant="dark" height={46} />
          </a>

          <ul className="mb-[12px] flex flex-wrap items-center justify-center gap-x-[18px] gap-y-2 text-[16px] font-medium text-black">
            <li>
              <a href="#top" className="transition-colors hover:text-[#B89600]">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="transition-colors hover:text-[#B89600]">
                About
              </a>
            </li>
            <li>
              <a href="#feature" className="transition-colors hover:text-[#B89600]">
                Feature
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="cursor-pointer transition-colors hover:text-[#B89600]"
              >
                Privacy Policy
              </button>
            </li>
          </ul>

          <p className="mb-[10px] text-[18px] font-semibold text-black max-[568px]:text-[15px]">
            {SITE_CONFIG.addressLabel}
          </p>

          <p className="text-[16px] font-normal text-black max-[568px]:text-[14px]">
            © {new Date().getFullYear()}{" "}
            <a
              href="#top"
              className="font-semibold underline decoration-[#0A0A0A]/25 underline-offset-2 hover:text-[#B89600]"
            >
              {SITE_CONFIG.domain}
            </a>
            . All Rights Reserved.
          </p>

          <p className="mt-3 max-w-2xl text-[11px] leading-relaxed text-black/65">
            Trading financial markets involves risk. This site is a branded UI
            landing page for {SITE_CONFIG.domain}; please verify terms, payment
            channels, and regulatory compliance before transacting.
          </p>
        </div>
      </footer>

      {/* ================================================================
          FLOATING CALL BUTTON (bottom-left, matching reference position)
         ================================================================ */}
      <button
        type="button"
        onClick={() => openModal("Request a Call Back")}
        aria-label="Contact Goo market by phone"
        className="fixed bottom-[20px] left-[12px] z-30 flex h-[54px] w-[54px] cursor-pointer items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#F7DC3F] text-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-105"
      >
        <Phone className="animate-goo-call h-[23px] w-[23px] fill-current" />
      </button>

      {/* ================================================================
          FLOATING WHATSAPP BUTTON (bottom-right, always visible on display)
         ================================================================ */}
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Goo market on WhatsApp"
        className="animate-goo-wa fixed bottom-[20px] right-[16px] z-30 flex h-[58px] w-[58px] cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#29A71A] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-[34px] w-[34px]" />
      </a>

      {/* Modals */}
      <ContactModal
        isOpen={contactOpen}
        heading={contactHeading}
        initialInterest={contactInterest}
        onClose={() => setContactOpen(false)}
      />
      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
