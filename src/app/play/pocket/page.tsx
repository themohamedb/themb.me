import type { Metadata } from "next";
import { PocketTool } from "@/site/play/Pocket";

export const metadata: Metadata = { title: "Pocket" };

export default function Page() {
  return <PocketTool />;
}
