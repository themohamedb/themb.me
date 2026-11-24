import type { WorkflowCard } from "@/types/content";

export function WorkflowCardItem({ workflow }: { workflow: WorkflowCard }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-5">
      <h3 className="text-sm font-semibold text-white">{workflow.title}</h3>
      <p className="text-xs leading-relaxed text-muted">{workflow.description}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {workflow.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-pill border border-border bg-surface-alt px-2.5 py-1 text-[10px] text-muted"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}
