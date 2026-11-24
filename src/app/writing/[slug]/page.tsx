import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, writing } from "@/content/site/writing";
import { PostView } from "@/site/components/Detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return writing.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.body[0] } : {};
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
