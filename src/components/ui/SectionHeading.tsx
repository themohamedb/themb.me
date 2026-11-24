import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  viewAllHref?: string;
};

export function SectionHeading({ title, viewAllHref }: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-xs font-bold text-white sm:text-sm">{title}</h2>
      {viewAllHref && (
        <Link href={viewAllHref} className="text-xs text-muted hover:text-ink sm:text-sm">
          view all
        </Link>
      )}
    </div>
  );
}
