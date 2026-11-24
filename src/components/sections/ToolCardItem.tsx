import type { ToolCard } from "@/types/content";

export function ToolCardItem({ tool }: { tool: ToolCard }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border p-5">
      <h3 className="text-sm font-semibold text-white">{tool.name}</h3>
      <p className="text-xs leading-relaxed text-muted">{tool.description}</p>
    </div>
  );
}
