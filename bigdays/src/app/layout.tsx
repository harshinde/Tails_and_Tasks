import type { Metadata, Viewport } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bigdays — Little pages. Big days.",
    template: "%s · Bigdays",
  },
  description:
    "Printables for school, festivals, weddings, and the monthly hisaab. A4 pages, made for home printers and the xerox shop. Packs with a child’s name, in English or Hindi.",
  applicationName: "Bigdays",
};

export const viewport: Viewport = {
  themeColor: "#FFF6EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body className={baloo.className}>{children}</body>
    </html>
  );
}
