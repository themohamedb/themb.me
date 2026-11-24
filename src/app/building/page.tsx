import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StaggeredHeading } from "@/components/ui/StaggeredHeading";
import { Button } from "@/components/ui/Button";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "What I'm Building",
  description: "Products, labs, and community work currently in progress.",
};

export default function BuildingPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-content px-6 pt-14 sm:px-10 sm:pt-16 lg:px-12 lg:pt-24">
        <Eyebrow>what I&rsquo;m building</Eyebrow>
        <div className="mt-6">
          <StaggeredHeading
            as="h1"
            size="lg"
            lines={["Products, labs,", "and community", "work, in progress."]}
            accentLines={[1]}
          />
        </div>
        <p className="mt-7 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Products, experiments, and community efforts I&rsquo;m actively working on.
        </p>
        <div className="mt-7">
          <Button href="/workflows">see how I build</Button>
        </div>

        <div className="mt-10 flex flex-col gap-1 sm:mt-12 lg:grid lg:grid-cols-2 lg:gap-3">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <div className="h-16 sm:h-20 lg:h-24" />
    </PageShell>
  );
}
