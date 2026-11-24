import type { Metadata } from "next";
import { TypePage } from "@/site/components/TypePage";

export const metadata: Metadata = {
  title: "Typing challenge",
  description: "Test your typing speed, see it second by second, and download a card of your run.",
};

export default function Page() {
  return <TypePage />;
}
