import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Unica_One } from "next/font/google";
import { Soon } from "@/site/components/Soon";

// Loaded only on this page, so the full site never pays for them.
const mark = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-mark" });
const display = Unica_One({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  title: { absolute: "themb, coming soon" },
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#8a6e5a",
};

export default function Page() {
  return <Soon fonts={`${mark.variable} ${display.variable}`} />;
}
