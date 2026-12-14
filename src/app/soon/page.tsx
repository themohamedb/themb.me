import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Unbounded } from "next/font/google";
import { Soon } from "@/site/components/Soon";

// Loaded only on this page, so the full site never pays for them.
const mark = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-mark" });
const display = Unbounded({ subsets: ["latin"], weight: ["500"], variable: "--font-display" });

export const metadata: Metadata = {
  title: { absolute: "themb, coming soon" },
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#2a1c12",
};

export default function Page() {
  return <Soon fonts={`${mark.variable} ${display.variable}`} />;
}
