import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One } from "next/font/google";
import { Soon } from "@/site/components/Soon";

// Loaded only on this page, so the full site never pays for them.
const mark = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-mark" });

const title = "themb · Mohamed Bashir";
const description = "Mohamed Bashir designs and builds products, tools and creative work. Something new is coming to themb.me.";
const image = { url: "/og.jpg", width: 1200, height: 630, alt: "themb: Mohamed Bashir as a sticker, next to the themb wordmark" };

// This page is the front door while the site is being rebuilt, so it should be found and shared well.
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "themb", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport: Viewport = {
  themeColor: "#1d130b",
};

export default function Page() {
  return <Soon fonts={mark.variable} />;
}
