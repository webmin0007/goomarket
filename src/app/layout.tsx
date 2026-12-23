import type { Metadata } from "next";
import { Poppins, Russo_One } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const russoOne = Russo_One({
  subsets: ["latin"],
  variable: "--font-russo-one",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "goomarket.org — Goo market | Grow With Goo",
  description:
    "Learn with us, All about Sharemarket. Start your journey with goomarket.org across MCX, FOREX, F&O, US STOCKS, and COMEX.",
  metadataBase: new URL("https://goomarket.org"),
  openGraph: {
    title: "goomarket.org — Goo market | Grow With Goo",
    description:
      "Learn with us, All about Sharemarket. Minimum brokerage, 24/7 deposit & withdrawal, and Indian & US stock markets.",
    siteName: "Goo market",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${russoOne.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
