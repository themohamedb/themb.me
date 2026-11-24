import type { Metadata } from "next";
import { CraftIndex } from "@/site/components/Craft";
import { notesIntro } from "@/content/site/notes";

export const metadata: Metadata = { title: notesIntro.title, description: notesIntro.sub };

export default function Page() {
  return <CraftIndex />;
}
