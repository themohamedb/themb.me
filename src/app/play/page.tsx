import type { Metadata } from "next";
import { PlayHub } from "@/site/play/Shell";

export const metadata: Metadata = { title: "Building" };

export default function Page() {
  return <PlayHub />;
}
