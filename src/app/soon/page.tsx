import type { Metadata } from "next";
import { Soon } from "@/site/components/Soon";

export const metadata: Metadata = {
  title: { absolute: "Mohamed Bashir" },
  description: "A new version of this site is almost ready.",
  robots: { index: false },
};

export default function Page() {
  return <Soon />;
}
