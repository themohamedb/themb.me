import type { Metadata } from "next";
import { Soon } from "@/site/components/Soon";

export const metadata: Metadata = {
  title: { absolute: "Mohamed Bashir" },
  description: "I create and build. Creative content, and products, tools and solutions.",
  robots: { index: false },
};

export default function Page() {
  return <Soon />;
}
