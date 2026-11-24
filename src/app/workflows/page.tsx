import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StaggeredHeading } from "@/components/ui/StaggeredHeading";
import { WorkflowCardItem } from "@/components/sections/WorkflowCardItem";
import { ToolCardItem } from "@/components/sections/ToolCardItem";
import { workflowCards, toolCards } from "@/content/workflows";

export const metadata: Metadata = {
  title: "Workflows",
  description: "How tools are used as a real production system, from idea to shipped product.",
};

export default function WorkflowsPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-content px-6 pt-14 sm:px-10 sm:pt-16 lg:px-12 lg:pt-24">
        <Eyebrow>workflows</Eyebrow>
        <div className="mt-6">
          <StaggeredHeading
            as="h1"
            size="lg"
            lines={["Tools, used as", "a real", "production system."]}
            accentLines={[1]}
          />
        </div>
        <p className="mt-7 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          I use tools as a production system. Figma helps me think visually. Notion keeps
          ideas and projects structured. Claude helps me plan and reason. Perplexity
          helps me research. Cursor and Codex help me turn designs into working
          products. Canva helps me produce fast visual assets. The goal is not to use
          more tools. The goal is to move from idea to useful output with clarity and
          taste.
        </p>
      </section>

      <section className="mx-auto max-w-content px-6 pt-16 sm:px-10 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workflowCards.map((workflow) => (
            <WorkflowCardItem key={workflow.title} workflow={workflow} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 pt-20 sm:px-10 sm:pt-24 lg:px-12 lg:pt-32">
        <Eyebrow>tools</Eyebrow>
        <div className="mt-6 max-w-xl">
          <StaggeredHeading lines={["Think, design,", "and build."]} />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolCards.map((tool) => (
            <ToolCardItem key={tool.name} tool={tool} />
          ))}
        </div>
      </section>

      <div className="h-16 sm:h-20 lg:h-24" />
    </PageShell>
  );
}
