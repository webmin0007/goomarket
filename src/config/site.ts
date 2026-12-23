/**
 * Central configuration for goomarket.org.
 * Replace placeholder links/contact details below with your live endpoints.
 */
export const SITE_CONFIG = {
  name: "Goo market",
  domain: "goomarket.org",
  tagline: "GROW WITH GOO",
  url: "https://goomarket.org",
  email: "support@goomarket.org",
  // Replace with your live WhatsApp link (e.g. https://wa.link/...)
  whatsappUrl: "https://wa.me/",
  // Replace with your live Android APK download link
  apkDownloadUrl: "#download-apk",
  // Replace with your live signup/platform URL
  signupUrl: "#open-account",
  // Replace with your live support phone number (tel: link)
  phoneDisplay: "",
  phoneHref: "tel:+0000000000",
  // Replace with your registered business address (left clean so no third-party address is copied)
  addressLabel: "Website: goomarket.org  •  Email: support@goomarket.org",
};

export const MARKETS_LIST = [
  "MCX",
  "FOREX",
  "F&O",
  "US STOCKS",
  "COMEX",
] as const;

export const ID_OPTIONS = [
  "MCX",
  "FOREX",
  "F&O",
  "Crypto",
  "US STOCKS",
  "COMEX",
] as const;

export const FAQ_ACCORDION_ITEMS = [
  {
    id: "item-1",
    title: "Minimum Brokerage",
    description:
      "Enjoy with the lowest brokerage fees in the industry, maximizing your profits with minimal costs.",
  },
  {
    id: "item-2",
    title: "24/7 Deposit and Withdrawal",
    description:
      "Seamlessly manage your funds with round-the-clock deposit and withdrawal options, ensuring you have access to your money whenever you need it.",
  },
  {
    id: "item-3",
    title: "Indian and US Stock Markets",
    description:
      "Indian and US stock markets, expanding your investment horizons and accessing a diverse range of securities.",
  },
] as const;
