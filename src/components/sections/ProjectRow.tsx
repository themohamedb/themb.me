import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Pill } from "@/components/ui/Pill";
import type { Project } from "@/types/content";

export function ProjectRow({ project }: { project: Project }) {
  const initial = project.title.charAt(0);

  return (
    <Link
      href={project.href}
      className="flex items-center gap-4 py-3 sm:gap-5 sm:rounded-lg sm:border sm:border-transparent sm:px-2 sm:hover:border-border sm:hover:bg-surface/40"
    >
      <span
        aria-hidden="true"
        className="flex size-12 shrink-0 items-center justify-center rounded-md border border-border-strong text-sm font-semibold text-ink"
      >
        {initial}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-xs text-white sm:text-sm">{project.title}</span>
        <span className="text-[10px] text-muted sm:text-xs">{project.description}</span>
      </span>
      <Pill>{project.tag}</Pill>
      <ArrowIcon className="text-muted" />
    </Link>
  );
}
