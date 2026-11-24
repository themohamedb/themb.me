import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { Note } from "@/types/content";

export function NoteRow({ note, withBorder = true }: { note: Note; withBorder?: boolean }) {
  return (
    <Link
      href={`/notes#${note.slug}`}
      className={`flex items-center justify-between gap-6 py-4 ${
        withBorder ? "border-b border-border" : ""
      }`}
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-xs text-white sm:text-sm">{note.title}</p>
        <p className="text-[10px] text-muted sm:text-xs">{note.excerpt}</p>
      </div>
      <ArrowIcon className="text-muted" />
    </Link>
  );
}
