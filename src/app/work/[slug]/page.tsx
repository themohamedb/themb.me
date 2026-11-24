import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCase, work } from "@/content/site/work";
import { CaseStudyView } from "@/site/components/Detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).slug);
  return c ? { title: c.title.en, description: c.summary.en } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((c) => c.slug === slug);
  const c = work[index];
  if (!c) notFound();
  const nextCase = work[(index + 1) % work.length] ?? c;
  return <CaseStudyView c={c} nextCase={nextCase} />;
}
