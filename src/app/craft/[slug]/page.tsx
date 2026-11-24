import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNote, notes } from "@/content/site/notes";
import { NoteView } from "@/site/components/Craft";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.filter((n) => n.status !== "planned").map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  return note ? { title: `${note.title} · Craft Note ${note.n}`, description: note.rule } : {};
}

export default async function Page({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();
  return <NoteView note={note} />;
}
