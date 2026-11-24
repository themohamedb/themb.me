import type { WorkCard } from "@/types/content";

export function WorkCardItem({ work }: { work: WorkCard }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border p-5">
      <h3 className="text-sm font-semibold text-white">{work.title}</h3>
      <p className="text-xs leading-relaxed text-muted">{work.description}</p>
    </div>
  );
}
