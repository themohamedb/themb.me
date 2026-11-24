import type { Metadata } from "next";
import { AboutView } from "@/site/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mohamed Bashir is a product manager in Mogadishu, Somalia, working across product, design, and technology. He works at Nasiye.",
};

export default function Page() {
  return <AboutView />;
}
