import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StaggeredHeading } from "@/components/ui/StaggeredHeading";
import { resourceSections } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources / Lab",
  description:
    "A living collection of useful tools, experiments, references, and practical systems.",
};

export default function ResourcesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-content px-6 pt-14 sm:px-10 sm:pt-16 lg:px-12 lg:pt-24">
        <Eyebrow>resources / lab</Eyebrow>
        <div className="mt-6">
          <StaggeredHeading
            as="h1"
            size="lg"
            lines={["A living space", "for tools,", "experiments,", "and references."]}
            accentLines={[2]}
          />
        </div>
        <p className="mt-7 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Some are finished, some are still being tested. The point is to document the
          work clearly and keep improving it.
        </p>
      </section>

      <section className="mx-auto max-w-content px-6 pt-12 sm:px-10 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {resourceSections.map((section) => (
            <div key={section.title}>
              <h2 className="text-sm font-bold text-white">{section.title}</h2>
              <div className="mt-4 flex flex-col gap-4">
                {section.items.map((item) => (
                  <div key={item.title}>
                    <p className="text-xs text-white sm:text-sm">{item.title}</p>
                    <p className="mt-1 text-[11px] text-muted sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h-16 sm:h-20 lg:h-24" />
    </PageShell>
  );
}
