import type { Metadata } from "next";
import { Soon } from "@/site/components/Soon";

export const metadata: Metadata = {
  title: { absolute: "themohamedb" },
  robots: { index: false },
};

export default function Page() {
  return <Soon />;
}
