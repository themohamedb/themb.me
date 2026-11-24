import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StaggeredHeading } from "@/components/ui/StaggeredHeading";
import { NoteRow } from "@/components/sections/NoteRow";
import { notes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Notes & Ideas",
  description: "Notes on design, building, and working with modern tools.",
};

export default function NotesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-content px-6 pt-14 sm:px-10 sm:pt-16 lg:px-12 lg:pt-24">
        <Eyebrow>notes &amp; ideas</Eyebrow>
        <div className="mt-6">
          <StaggeredHeading
            as="h1"
            size="lg"
            lines={["Short notes on", "design, building,", "and working", "with modern tools."]}
            accentLines={[2]}
          />
        </div>

        <div className="mt-10 max-w-2xl sm:mt-12">
          {notes.map((note, index) => (
            <div key={note.slug} id={note.slug}>
              <NoteRow note={note} withBorder={index !== notes.length - 1} />
            </div>
          ))}
        </div>
      </section>

      <div className="h-16 sm:h-20 lg:h-24" />
    </PageShell>
  );
}
